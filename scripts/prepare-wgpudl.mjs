import { cpSync, readFileSync, rmSync, writeFileSync } from 'node:fs'

const source = 'vendor/wgpudl'
const output = 'public/assets/wgpudl'
const page = 'examples/playground.html'
const html = readFileSync(`${source}/${page}`, 'utf8')

// Serve the standalone editor at /wgpudl. Its modules, WASM, example
// sources and robot model keep the relative paths used in the repo.
rmSync(output, { recursive: true, force: true })
for (const path of ['dist', 'examples', 'docs', 'assets/icon.svg']) {
  cpSync(`${source}/${path}`, `${output}/${path}`, { recursive: true })
}
// The standalone document bypasses the Next layout. Share the same links.
const navigation = JSON.parse(readFileSync('src/util/navigation.json', 'utf8'))
const links = navigation.map(({ href, text }) => `<a href="${href}">${text}</a>`).join('')
const nav = `<nav aria-label="Site">${links}</nav>`
const head = `<meta charset="utf-8">
<base href="/assets/wgpudl/examples/">
<style>
  nav { display: flex; justify-content: space-between; margin-bottom: 1.5rem }
  nav a { color: var(--gray); padding: .5rem 0 }
  nav a:hover { color: var(--ink) }
  @media(max-width: 850px) { nav { margin-bottom: .5rem } }
  @media(max-width: 639px) { nav { justify-content: start; gap: .75rem } }
</style>`
writeFileSync(`${output}/${page}`, html
  .replace('<meta charset="utf-8">', head)
  .replace('<header>', nav + '\n<header>'))
