import { cpSync, readFileSync, rmSync, writeFileSync } from 'node:fs'

const source = 'vendor/wgpudl'
const output = 'public/assets/wgpudl'
const page = 'examples/playground.html'
const html = readFileSync(`${source}/${page}`, 'utf8')

// Serve the standalone editor at /wgpudl. Its modules, WASM, example
// sources and robot model keep the relative paths used in the repo.
rmSync(output, { recursive: true, force: true })
for (const path of ['dist', 'examples', 'assets/icon.svg']) {
  cpSync(`${source}/${path}`, `${output}/${path}`, { recursive: true })
}
writeFileSync(`${output}/${page}`, html.replace('<meta charset="utf-8">',
  '<meta charset="utf-8">\n<base href="/assets/wgpudl/examples/">'))
