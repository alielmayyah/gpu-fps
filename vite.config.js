import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// `npm run build` inlines all JS and CSS into dist/index.html so the page opens
// with a double-click (file://). The FPS numbers stay in public/data.js, copied
// to dist/data.js, so they can be edited or swapped without rebuilding.
export default defineConfig({
  base: './',
  plugins: [tailwindcss(), viteSingleFile()],
  css: {
    preprocessorOptions: {
      scss: { api: 'modern-compiler' },
    },
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
})
