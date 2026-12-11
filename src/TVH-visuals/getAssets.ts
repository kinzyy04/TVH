import { VISUAL_FOLDERS, UNSUPPORTED_FILES } from 'virtual:tvh-folders';
import { STUDIO_DEFINITIONS, TITLE_OVERRIDES, type StudioId } from './studios';
import { getServiceInfo, normalizeCategoryKey, type ServiceInfo } from './serviceInfo';

export interface MediaAsset {
  url: string;
  type: 'image' | 'video';
}

export interface CategoryConfig {
  number: string;
  title: string;
  folder: string;
  assets: MediaAsset[];
  serviceInfo?: ServiceInfo;
}

export interface StudioConfig {
  id: StudioId;
  title: string;
  tagline: string;
  folder: string;
  categories: CategoryConfig[];
}

const VIDEO_EXTENSIONS = new Set(['mp4', 'webm']);
const IMAGE_EXTENSIONS = new Set(['jpg', 'jpeg', 'png', 'webp', 'avif', 'gif']);

if (import.meta.env.DEV) {
  for (const filePath of UNSUPPORTED_FILES) {
    console.warn(`Skipped unsupported file type: ${filePath} (convert to JPG/PNG)`);
  }
}

// Literal glob pattern required by Vite so assets inside `<project root>/visual-assets/`
// are discovered automatically at build/dev time without code edits.
const discoveredAssets = import.meta.glob<string>(
  '/visual-assets/*/*/*.{jpg,jpeg,png,webp,avif,gif,mp4,webm,JPG,JPEG,PNG,WEBP,AVIF,GIF,MP4,WEBM}',
  {
    eager: true,
    query: '?url',
    import: 'default',
  }
);

interface RawEntry {
  filename: string;
  url: string;
  type: 'image' | 'video';
}

function parseLeadingNumber(filename: string): { baseName: string; num: number | null } {
  const lastDot = filename.lastIndexOf('.');
  const baseName = lastDot > 0 ? filename.slice(0, lastDot) : filename;
  const match = baseName.match(/^(\d+)/);
  return {
    baseName,
    num: match ? Number.parseInt(match[1], 10) : null,
  };
}

function compareMediaFiles(a: RawEntry, b: RawEntry): number {
  const pa = parseLeadingNumber(a.filename);
  const pb = parseLeadingNumber(b.filename);

  if (pa.num !== null && pb.num !== null) {
    if (pa.num !== pb.num) {
      return pa.num - pb.num;
    }
    const baseCmp = pa.baseName.localeCompare(pb.baseName, undefined, {
      numeric: true,
      sensitivity: 'base',
    });
    if (baseCmp !== 0) return baseCmp;
    return a.filename.localeCompare(b.filename, undefined, {
      numeric: true,
      sensitivity: 'base',
    });
  }

  if (pa.num !== null) return -1;
  if (pb.num !== null) return 1;

  const baseCmp = pa.baseName.localeCompare(pb.baseName, undefined, {
    numeric: true,
    sensitivity: 'base',
  });
  if (baseCmp !== 0) return baseCmp;
  return a.filename.localeCompare(b.filename, undefined, {
    numeric: true,
    sensitivity: 'base',
  });
}

function formatCategoryTitle(folderName: string): string {
  const normalized = normalizeCategoryKey(folderName);
  const override = TITLE_OVERRIDES[folderName] ?? TITLE_OVERRIDES[normalized];
  if (override) return override;

  if (normalized === 'many-more') {
    return 'Many More';
  }

  const stripped = folderName.replace(/^\d+[-_]+/, '');
  const source = stripped.length > 0 ? stripped : folderName;
  return source
    .replace(/[-_]+/g, ' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}

function sortCategoryFolders(folders: string[], categoryOrder: string[] = []): string[] {
  const orderMap = new Map(categoryOrder.map((key, idx) => [normalizeCategoryKey(key), idx]));
  const prioritized: string[] = [];
  const regular: string[] = [];
  const manyMore: string[] = [];

  for (const folder of folders) {
    const normalized = normalizeCategoryKey(folder);
    if (normalized === 'many-more') {
      manyMore.push(folder);
    } else if (orderMap.has(normalized)) {
      prioritized.push(folder);
    } else {
      regular.push(folder);
    }
  }

  prioritized.sort(
    (a, b) =>
      (orderMap.get(normalizeCategoryKey(a)) ?? 0) -
      (orderMap.get(normalizeCategoryKey(b)) ?? 0)
  );
  regular.sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));
  return [...prioritized, ...regular, ...manyMore];
}

const grouped = new Map<string, RawEntry[]>();
const ROOT_PREFIX = '/visual-assets/';

for (const [filePath, url] of Object.entries(discoveredAssets)) {
  if (!filePath.startsWith(ROOT_PREFIX)) continue;

  const relative = filePath.slice(ROOT_PREFIX.length);
  const parts = relative.split('/');
  if (parts.length !== 3) continue;

  const [studioFolder, categoryFolder, filename] = parts;
  if (!studioFolder || !categoryFolder || !filename) continue;
  if (studioFolder.startsWith('.') || categoryFolder.startsWith('.') || filename.startsWith('.')) {
    continue;
  }

  const ext = filename.split('.').pop()?.toLowerCase() ?? '';
  let type: 'image' | 'video' | null = null;
  if (IMAGE_EXTENSIONS.has(ext)) {
    type = 'image';
  } else if (VIDEO_EXTENSIONS.has(ext)) {
    type = 'video';
  }
  if (!type) continue;

  const key = `${studioFolder}/${categoryFolder}`;
  const list = grouped.get(key) ?? [];
  list.push({ filename, url, type });
  grouped.set(key, list);
}

const assetsByCategory = new Map<string, MediaAsset[]>();
for (const [key, entries] of grouped.entries()) {
  entries.sort(compareMediaFiles);
  assetsByCategory.set(
    key,
    entries.map(({ url, type }) => ({ url, type }))
  );
}

export const STUDIOS: StudioConfig[] = STUDIO_DEFINITIONS.map((studio) => {
  const discoveredFolders = VISUAL_FOLDERS[studio.folder] ?? [];
  const sortedFolders = sortCategoryFolders(discoveredFolders, studio.categoryOrder);

  if (
    studio.id === 'management-studio' &&
    !sortedFolders.some((folder) => normalizeCategoryKey(folder) === 'brainstorming-ideas')
  ) {
    sortedFolders.push('brainstorming-ideas');
  }

  const categories: CategoryConfig[] = sortedFolders.map((folder, index) => {
    const serviceInfo =
      studio.id === 'management-studio' ? getServiceInfo(folder) : undefined;
    return {
      number: String(index + 1).padStart(2, '0'),
      title: formatCategoryTitle(folder),
      folder,
      assets: serviceInfo ? [] : assetsByCategory.get(`${studio.folder}/${folder}`) ?? [],
      ...(serviceInfo ? { serviceInfo } : {}),
    };
  });

  return {
    id: studio.id,
    title: studio.title,
    tagline: studio.tagline,
    folder: studio.folder,
    categories,
  };
});
