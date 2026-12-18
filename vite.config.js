import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * GitHub Pages base path — edit this when your hosting URL changes.
 *
 * How it is resolved:
 * 1. If VITE_BASE_PATH is set, that value is used.
 *    GitHub Actions sets this automatically (see .github/workflows/deploy.yml).
 * 2. Otherwise the site is built for the domain root '/'.
 *
 * Typical values:
 *   '/'                  →  https://infiviosolutions.com/
 *                           or https://USERNAME.github.io/
 *   '/YOUR-REPOSITORY/'  →  https://USERNAME.github.io/YOUR-REPOSITORY/
 *
 * Local override example:
 *   $env:VITE_BASE_PATH="/YOUR-REPOSITORY/"; npm run build
 */
function resolveBase() {
  const raw = process.env.VITE_BASE_PATH
  if (!raw || raw.trim() === '' || raw.trim() === '/') return '/'
  const value = raw.trim()
  return value.endsWith('/') ? value : `${value}/`
}

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: resolveBase(),
  build: {
    assetsInlineLimit: 4096,
    cssCodeSplit: true,
    sourcemap: false,
  },
})
