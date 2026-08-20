import { mkdir } from 'node:fs/promises'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

import { build } from 'esbuild'

// Bundle the Media Hub MCP stdio server into one self-contained ESM file so
// the published DSH bundle does not depend on the private workspace packages
// or on a sibling monorepo checkout. Same technique as
// scripts/build-sidecar.mjs, but kept as ESM with the node shebang.
const packageRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const repositoryRoot = resolve(packageRoot, '..', '..')
const outputDirectory = join(packageRoot, 'dist')

await mkdir(outputDirectory, { recursive: true })
await build({
  entryPoints: [join(repositoryRoot, 'packages', 'mcp-server', 'src', 'main.ts')],
  outfile: join(outputDirectory, 'mcp-entry.mjs'),
  bundle: true,
  platform: 'node',
  target: 'node22',
  format: 'esm',
  sourcemap: false,
  minify: false,
  packages: 'bundle',
  define: {
    'process.env.NODE_ENV': JSON.stringify('production'),
  },
})
process.stdout.write(`DSH bundle MCP entry ready: ${join(outputDirectory, 'mcp-entry.mjs')}\n`)
