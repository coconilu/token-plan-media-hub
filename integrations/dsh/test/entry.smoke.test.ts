import { Client } from '@modelcontextprotocol/sdk/client/index.js'
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js'
import { fileURLToPath } from 'node:url'
import { beforeAll, describe, expect, test } from 'vitest'

// Build the bundle entry first so this smoke never depends on a stale dist.
beforeAll(async () => {
  await import('../scripts/build-entry.mjs')
}, 60_000)

describe('bundled MCP entry (stdio smoke)', () => {
  test(
    'exposes exactly the 10 stable Media Hub tools without a gateway',
    async () => {
      const entry = fileURLToPath(
        new URL('../dist/mcp-entry.mjs', import.meta.url),
      )
      const transport = new StdioClientTransport({
        command: process.execPath,
        args: [entry],
        stderr: 'pipe',
      })
      const client = new Client({ name: 'dsh-bundle-smoke', version: '0.0.0' })
      try {
        await client.connect(transport)
        const { tools } = await client.listTools()
        expect(tools.map((tool) => tool.name).sort()).toEqual(
          [
            'list_models',
            'probe_capability',
            'generate_text',
            'generate_image',
            'generate_video',
            'synthesize_speech',
            'clone_voice',
            'synthesize_with_cloned_voice',
            'get_job',
            'list_artifacts',
          ].sort(),
        )
      } finally {
        await client.close()
      }
    },
    30_000,
  )
})
