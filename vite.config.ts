import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { visualFoldersPlugin } from './src/TVH-visuals/vite-plugin-visual-folders';

export default defineConfig({
  plugins: [react(), tailwindcss(), visualFoldersPlugin()],
});
