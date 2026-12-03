import fs from 'node:fs';
import path from 'node:path';
import type { Plugin, ViteDevServer } from 'vite';

const VIRTUAL_MODULE_ID = 'virtual:tvh-folders';
const RESOLVED_VIRTUAL_MODULE_ID = `\0${VIRTUAL_MODULE_ID}`;

const SUPPORTED_EXTENSIONS = new Set([
  'jpg',
  'jpeg',
  'png',
  'webp',
  'avif',
  'gif',
  'mp4',
  'webm',
]);

interface ScanResult {
  folders: Record<string, string[]>;
  unsupportedFiles: string[];
}

function scanVisualAssets(rootDir: string): ScanResult {
  const visualAssetsDir = path.resolve(rootDir, 'visual-assets');
  const folders: Record<string, string[]> = {};
  const unsupportedFiles: string[] = [];

  if (!fs.existsSync(visualAssetsDir)) {
    return { folders, unsupportedFiles };
  }

  const studioEntries = fs.readdirSync(visualAssetsDir, { withFileTypes: true });
  for (const studioEntry of studioEntries) {
    if (!studioEntry.isDirectory() || studioEntry.name.startsWith('.')) {
      continue;
    }

    const studioPath = path.join(visualAssetsDir, studioEntry.name);
    const categoryEntries = fs.readdirSync(studioPath, { withFileTypes: true });
    const categories: string[] = [];

    for (const categoryEntry of categoryEntries) {
      if (!categoryEntry.isDirectory() || categoryEntry.name.startsWith('.')) {
        continue;
      }

      categories.push(categoryEntry.name);

      const categoryPath = path.join(studioPath, categoryEntry.name);
      const files = fs.readdirSync(categoryPath, { withFileTypes: true });
      for (const file of files) {
        if (!file.isFile() || file.name.startsWith('.')) {
          continue;
        }
        const ext = file.name.split('.').pop()?.toLowerCase() ?? '';
        if (!SUPPORTED_EXTENSIONS.has(ext)) {
          unsupportedFiles.push(
            `visual-assets/${studioEntry.name}/${categoryEntry.name}/${file.name}`
          );
        }
      }
    }

    folders[studioEntry.name] = categories;
  }

  return { folders, unsupportedFiles };
}

export function visualFoldersPlugin(): Plugin {
  let rootDir = '';

  const invalidateAndReload = (server: ViteDevServer, changedPath: string) => {
    const visualAssetsDir = path.resolve(rootDir, 'visual-assets');
    if (
      changedPath !== visualAssetsDir &&
      !changedPath.startsWith(visualAssetsDir + path.sep)
    ) {
      return;
    }

    const mod = server.moduleGraph.getModuleById(RESOLVED_VIRTUAL_MODULE_ID);
    if (mod) {
      server.moduleGraph.invalidateModule(mod);
    }
    server.ws.send({ type: 'full-reload' });
  };

  return {
    name: 'tvh-visual-folders',

    configResolved(config) {
      rootDir = config.root;
    },

    resolveId(id) {
      if (id === VIRTUAL_MODULE_ID) {
        return RESOLVED_VIRTUAL_MODULE_ID;
      }
      return undefined;
    },

    load(id) {
      if (id !== RESOLVED_VIRTUAL_MODULE_ID) {
        return undefined;
      }

      const { folders, unsupportedFiles } = scanVisualAssets(rootDir);
      return [
        `export const VISUAL_FOLDERS = ${JSON.stringify(folders)};`,
        `export const UNSUPPORTED_FILES = ${JSON.stringify(unsupportedFiles)};`,
      ].join('\n');
    },

    configureServer(server) {
      const visualAssetsDir = path.resolve(rootDir, 'visual-assets');
      server.watcher.add(visualAssetsDir);

      server.watcher.on('addDir', (p) => invalidateAndReload(server, p));
      server.watcher.on('unlinkDir', (p) => invalidateAndReload(server, p));
      server.watcher.on('add', (p) => invalidateAndReload(server, p));
      server.watcher.on('unlink', (p) => invalidateAndReload(server, p));
    },
  };
}
