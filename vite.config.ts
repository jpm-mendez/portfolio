import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { readFileSync } from 'node:fs'
import { loadingMarkup } from './src/boot/loadingMarkup'
import { contact } from './src/content/portfolio'

const base = process.env.VITE_BASE ?? '/'

export default defineConfig({
  base,
  plugins: [
    react(),
    {
      name: 'portfolio-boot-shell',
      transformIndexHtml: {
        order: 'pre',
        handler(html) {
          return html
            .replace(
              '/* PORTFOLIO_BOOT_CSS */',
              readFileSync(
                new URL('./src/boot/loading.css', import.meta.url),
                'utf8',
              ),
            )
            .replace('<!-- PORTFOLIO_BOOT_SHELL -->', loadingMarkup(contact))
        },
      },
    },
    {
      name: 'portfolio-css-base',
      transform(code, id) {
        if (base !== '/' && id.endsWith('.css')) {
          return code
            .replaceAll("url('/assets/", `url('${base}assets/`)
            .replaceAll('url("/assets/', `url("${base}assets/`)
        }
        return null
      },
    },
  ],
  optimizeDeps: {
    entries: ['index.html'],
  },
  build: {
    target: 'es2022',
    sourcemap: false,
    chunkSizeWarningLimit: 1200,
  },
})
