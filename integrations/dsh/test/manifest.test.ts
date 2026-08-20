import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { describe, expect, test } from 'vitest'

const packageRoot = fileURLToPath(new URL('..', import.meta.url))
const manifest = JSON.parse(
  readFileSync(new URL('../package.json', import.meta.url), 'utf8'),
)

describe('DSH bundle manifest', () => {
  test('locks the published package identity', () => {
    expect(manifest.name).toBe('@token-plan-media-hub/dsh')
    expect(manifest.version).toBe('0.1.0')
    expect(manifest.private).not.toBe(true)
    expect(manifest.type).toBe('module')
    expect(manifest.main).toBe('index.js')
  })

  test('declares dsh.bundle with an existing patch file', () => {
    expect(manifest.dsh?.bundle?.patch).toBe('./cordis.patch.yml')
    expect(existsSync(`${packageRoot}cordis.patch.yml`)).toBe(true)
  })

  test('ships a self-contained MCP entry in the published files', () => {
    expect(manifest.files).toContain('dist/mcp-entry.mjs')
    expect(manifest.files).toContain('cordis.patch.yml')
    expect(manifest.files).toContain('index.js')
  })

  test('pins the tested dsh-mcp-client version exactly', () => {
    expect(manifest.dependencies['@deepseek-ai/dsh-mcp-client']).toBe(
      '0.1.0-rc.6',
    )
  })

  test('patch inserts this bundle by package name, never a local path', () => {
    const patch = readFileSync(
      new URL('../cordis.patch.yml', import.meta.url),
      'utf8',
    )
    expect(patch).toContain("name: '@token-plan-media-hub/dsh'")
    expect(patch).not.toMatch(/\.\.\//)
    expect(patch).not.toMatch(/[A-Za-z]:\\/)
  })
})
