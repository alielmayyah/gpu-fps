import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'
import { pricesApi } from './tools/prices-server.mjs'

// `npm run build` inlines all JS and CSS into dist/index.html so the page opens
// with a double-click (file://). The FPS numbers stay in public/data.js, copied
// to dist/data.js, so they can be edited or swapped without rebuilding.
// `npm run dev` and `npm run preview` also serve /api/prices for the Buy tab
// (see tools/prices-server.mjs); the built file falls back to search links only.
// The data files in public/ are loaded by classic <script> tags, which browsers
// happily cache. Serve them uncached so edits to them show up on the next reload.
const DATA_FILES = /^\/(data|checkfps|card-images)\.js(\?|$)/
const noStoreData = () => {
  const mw = (req, res, next) => { if (DATA_FILES.test(req.url || '')) res.setHeader('Cache-Control', 'no-store'); next() }
  return { name: 'no-store-data', configureServer: s => { s.middlewares.use(mw) }, configurePreviewServer: s => { s.middlewares.use(mw) } }
}

export default defineConfig(({ mode }) => ({
  base: './',
  plugins: [react(), tailwindcss(), viteSingleFile(), noStoreData(), pricesApi({ ...process.env, ...loadEnv(mode, process.cwd(), 'EBAY_') })],
  css: {
    preprocessorOptions: {
      scss: { api: 'modern-compiler' },
    },
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
}))
