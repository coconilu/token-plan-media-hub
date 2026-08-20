import { fileURLToPath } from 'node:url'

import * as McpClient from '@deepseek-ai/dsh-mcp-client'

export const name = 'token-plan-media-hub'

const SERVER_NAME = 'token_plan_media'
const TOOL_PREFIX = `mcp__${SERVER_NAME}__`

// The four policy tiers from the bundle's README. DSH's MCP bridge does not
// map MCP tool annotations to approval policy, so the policy lives here as a
// `tools/pre-execute` decision instead of relying on readOnlyHint and friends.
const LOCAL_READ_TOOLS = new Set(['list_models', 'list_artifacts'])
const BILLING_TOOLS = new Set([
  'probe_capability',
  'generate_image',
  'generate_video',
  'generate_text',
  'synthesize_speech',
])
const BIOMETRIC_TOOLS = new Set(['clone_voice', 'synthesize_with_cloned_voice'])

const REFRESH_REASON =
  'get_job(refresh=true) 会向外部 Provider 发起状态刷新请求。'
const BILLING_REASON =
  '该工具会向外部模型 Provider 发起调用，可能产生计费；请确认模型与凭据路由后再允许。'
const BIOMETRIC_REASON =
  '该工具涉及声音复刻/克隆音色（生物特征）。除本次审批外，Media Hub 仍要求 consent=true，且不会记录声音样本、音色 ID 或临时媒体地址。'
const UNKNOWN_REASON =
  '未知 Media Hub 工具：默认按外部调用处理，要求明确审批。'

/**
 * Pure policy decision for one tool call.
 *
 * @param {string} toolName public DSH tool name (e.g. `mcp__token_plan_media__generate_image`)
 * @param {unknown} args parsed tool arguments
 * @returns {null | { kind: 'allow' } | { kind: 'ask', reason: string }}
 *   `null` when the tool does not belong to this server (caller passes through).
 */
export function decide(toolName, args) {
  if (typeof toolName !== 'string' || !toolName.startsWith(TOOL_PREFIX)) {
    return null
  }
  const rawName = toolName.slice(TOOL_PREFIX.length)
  if (LOCAL_READ_TOOLS.has(rawName)) {
    return { kind: 'allow' }
  }
  if (rawName === 'get_job') {
    const refresh =
      typeof args === 'object' && args !== null && args.refresh === true
    return refresh ? { kind: 'ask', reason: REFRESH_REASON } : { kind: 'allow' }
  }
  if (BIOMETRIC_TOOLS.has(rawName)) {
    return { kind: 'ask', reason: BIOMETRIC_REASON }
  }
  if (BILLING_TOOLS.has(rawName)) {
    return { kind: 'ask', reason: BILLING_REASON }
  }
  return { kind: 'ask', reason: UNKNOWN_REASON }
}

/**
 * Cordis entry point. Mounted by this bundle's cordis.patch.yml insert row.
 *
 * @param {import('@deepseek-ai/cordis').Context} ctx
 */
export function apply(ctx) {
  // Self-contained launch entry shipped inside this package; resolved from
  // this module so installation never asks the user for an absolute path.
  const entry = fileURLToPath(new URL('./dist/mcp-entry.mjs', import.meta.url))

  ctx.plugin(McpClient, {
    serverName: SERVER_NAME,
    transport: 'stdio',
    command: process.execPath,
    args: [entry],
    // The Media Hub gateway may simply not be running yet; keep the profile
    // bootable and let the bridge's reconnect supervisor retry in the
    // background instead of failing plugin activation.
    failOnStartupError: false,
  })

  // Policy gate: allow local reads, ask before anything that can bill,
  // refresh external state, or touch biometric voice data. DSH fails closed
  // when no approval answerer is composed, so unattended sessions deny by
  // default. Arguments are never logged here: voice samples, voice ids, and
  // temporary media URLs must not reach DSH logs.
  ctx.on('tools/pre-execute', async (exec, next) => {
    const decision = decide(exec?.name, exec?.arguments)
    if (decision === null || decision.kind === 'allow') {
      return next()
    }
    return { kind: 'ask', reason: decision.reason }
  })
}
