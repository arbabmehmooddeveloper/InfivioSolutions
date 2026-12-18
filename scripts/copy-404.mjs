import { copyFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'

const dist = resolve('dist')
const indexFile = resolve(dist, 'index.html')
const notFoundFile = resolve(dist, '404.html')

if (!existsSync(indexFile)) {
  console.error('dist/index.html was not found. Run vite build first.')
  process.exit(1)
}

// GitHub Pages serves 404.html for unknown paths. Copying the SPA shell
// lets React Router show the custom 404 page and refresh product URLs.
copyFileSync(indexFile, notFoundFile)
console.log('Copied dist/index.html to dist/404.html for GitHub Pages SPA routing.')
