declare module 'virtual:tvh-folders' {
  export const VISUAL_FOLDERS: Record<string, string[]>;
  export const UNSUPPORTED_FILES: string[];
}

declare module 'node:fs' {
  export interface Dirent {
    name: string;
    isDirectory(): boolean;
    isFile(): boolean;
  }

  export function existsSync(path: string): boolean;
  export function readdirSync(
    path: string,
    options: { withFileTypes: true }
  ): Dirent[];
}

declare module 'node:path' {
  export const sep: string;
  export function resolve(...paths: string[]): string;
  export function join(...paths: string[]): string;
}
