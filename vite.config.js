import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base './' keeps every path relative, so the built site works on GitHub Pages
// under any repository name (https://<user>.github.io/<repo>/) without changes.
export default defineConfig({
  base: './',
  plugins: [react()],
});
