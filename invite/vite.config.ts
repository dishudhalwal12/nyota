import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// base './' so the built invite can be served from any sub-path
// (e.g. /invite/dist/index.html on the Nyota marketing site).
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
});
