// GitHub Pages has no SPA rewrites: emit a real HTML file per route so deep
// links return 200. Keep this list in sync with the routes in src/App.tsx.
import { copyFileSync, mkdirSync } from 'node:fs'

const routes = ['sl/autoline-privacy-policy', 'sl/sparrow-privacy-policy']

for (const route of routes) {
  mkdirSync(`dist/${route}`, { recursive: true })
  copyFileSync('dist/index.html', `dist/${route}/index.html`)
}
copyFileSync('dist/index.html', 'dist/404.html')
