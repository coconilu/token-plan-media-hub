import { describe, expect, test } from 'vitest'

import { decide, name } from '../index.js'

const PREFIX = 'mcp__token_plan_media__'

describe('plugin identity', () => {
  test('exports the cordis plugin name', () => {
    expect(name).toBe('token-plan-media-hub')
  })
})

describe('tool policy tiers', () => {
  test('local reads are allowed without approval', () => {
    expect(decide(`${PREFIX}list_models`, {})).toEqual({ kind: 'allow' })
    expect(decide(`${PREFIX}list_artifacts`, { limit: 20 })).toEqual({
      kind: 'allow',
    })
  })

  test('get_job is allowed for local reads but asks before external refresh', () => {
    expect(decide(`${PREFIX}get_job`, { job_id: 'j1', refresh: false })).toEqual(
      { kind: 'allow' },
    )
    expect(decide(`${PREFIX}get_job`, { job_id: 'j1' })).toEqual({
      kind: 'allow',
    })
    const refreshing = decide(`${PREFIX}get_job`, { job_id: 'j1', refresh: true })
    expect(refreshing?.kind).toBe('ask')
  })

  test.each([
    'probe_capability',
    'generate_image',
    'generate_video',
    'generate_text',
    'synthesize_speech',
  ])('billing-capable tool %s requires approval', (tool) => {
    expect(decide(`${PREFIX}${tool}`, {})?.kind).toBe('ask')
  })

  test.each(['clone_voice', 'synthesize_with_cloned_voice'])(
    'biometric tool %s requires explicit approval',
    (tool) => {
      const decision = decide(`${PREFIX}${tool}`, {})
      expect(decision?.kind).toBe('ask')
      expect(decision?.reason).toContain('声音')
    },
  )

  test('unknown tools of this server fail safe with an ask', () => {
    expect(decide(`${PREFIX}some_future_tool`, {})?.kind).toBe('ask')
  })

  test('tools from other servers pass through untouched', () => {
    expect(decide('mcp__other__generate_image', {})).toBeNull()
    expect(decide('bash', { command: 'ls' })).toBeNull()
    expect(decide(undefined, {})).toBeNull()
  })
})
