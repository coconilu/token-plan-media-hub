import { existsSync } from 'node:fs'
import { describe, expect, test, vi } from 'vitest'

import { apply } from '../index.js'

describe('apply()', () => {
  test('mounts the MCP bridge with a self-contained entry and installs the policy gate', () => {
    const ctx = { plugin: vi.fn(), on: vi.fn() }
    apply(ctx)

    expect(ctx.plugin).toHaveBeenCalledTimes(1)
    const [plugin, config] = ctx.plugin.mock.calls[0]
    expect(plugin.apply).toBeTypeOf('function')
    expect(config).toMatchObject({
      serverName: 'token_plan_media',
      transport: 'stdio',
      command: process.execPath,
      failOnStartupError: false,
    })
    expect(config.args).toHaveLength(1)
    expect(config.args[0]).toMatch(/dist[/\\]mcp-entry\.mjs$/)
    expect(existsSync(config.args[0])).toBe(true)

    expect(ctx.on).toHaveBeenCalledWith('tools/pre-execute', expect.any(Function))
  })

  test('the pre-execute gate maps decisions and never logs arguments', async () => {
    const ctx = { plugin: vi.fn(), on: vi.fn() }
    apply(ctx)
    const gate = ctx.on.mock.calls[0][1]
    const next = vi.fn(async () => ({ kind: 'allow' }))

    expect(await gate({ name: 'mcp__token_plan_media__list_models', arguments: {} }, next)).toEqual({ kind: 'allow' })
    expect(next).toHaveBeenCalledTimes(1)

    const ask = await gate(
      { name: 'mcp__token_plan_media__clone_voice', arguments: { reference_audio: 'data:audio/wav;base64,AAAA' } },
      next,
    )
    expect(ask.kind).toBe('ask')
    // The reason must not echo back any argument content.
    expect(ask.reason).not.toContain('data:audio')
    expect(next).toHaveBeenCalledTimes(1)

    expect(await gate({ name: 'mcp__other__tool', arguments: {} }, next)).toEqual({ kind: 'allow' })
    expect(next).toHaveBeenCalledTimes(2)
  })
})
