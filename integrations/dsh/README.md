# @token-plan-media-hub/dsh

[中文](README.zh-CN.md)

DeepSeek Harness (DSH) bundle for **Token Plan Media Hub**. One `dsh plugin add`
installs the bridge into a DSH profile; the 10 Media Hub media tools appear as
`mcp__token_plan_media__*` native tools.

> **Developer Preview.** DSH itself is a Developer Preview, and Media Hub's
> trusted sidecar identity / unified local API authentication is still tracked
> upstream (issue #16). This bundle is honest about that: it is not yet
> presented as the recommended secure installation path, and the current
> Windows desktop installer is unsigned. Pin the versions below and review the
> security section before relying on it.

## Prerequisites

- A running **Media Hub gateway**: either the desktop app (recommended) or the
  repository dev server (`pnpm dev` / `pnpm start`). The bundled MCP entry
  discovers it through the user-level gateway discovery file, or through
  `TP_MEDIA_URL`. The bundle never re-implements Media Core, providers,
  credentials, or job state — those stay in Media Hub.
- Node.js >= 22.13 on PATH for the DSH host process.
- A DSH installation with `@deepseek-ai/dsh-mcp-client` `0.1.0-rc.6` semantics
  (pinned as a dependency of this bundle).

## Install / upgrade / uninstall

```sh
# install from npm (prebuilt, no build permission needed)
dsh plugin --profile <profile> add @token-plan-media-hub/dsh

# or from a tarball produced by `pnpm pack`
dsh plugin --profile <profile> add ./token-plan-media-hub-dsh-0.1.0.tgz

# upgrade: add the newer version again
dsh plugin --profile <profile> add @token-plan-media-hub/dsh@latest

# uninstall: removes both the dependency and the config layer
dsh plugin --profile <profile> remove @token-plan-media-hub/dsh
```

No absolute paths, no manual MCP JSON: the bundle resolves its own shipped MCP
entry (`dist/mcp-entry.mjs`) and bridges it through
`@deepseek-ai/dsh-mcp-client` under the stable server name `token_plan_media`.

## Tool permission policy

DSH's MCP bridge forwards tools only and does not turn MCP tool annotations
into DSH approval policy, so this bundle installs a `tools/pre-execute` gate
with explicit tiers. With no approval answerer composed (headless, CI), DSH
fails closed: every `ask` is denied.

| Tier | Tools | Policy |
| --- | --- | --- |
| Local reads | `list_models`, `list_artifacts` | Allowed by default; never expose credentials or private URLs |
| State read / external refresh | `get_job` | Allowed for local reads; `refresh: true` asks first because it calls the external provider |
| Billable / outbound | `probe_capability`, `generate_image`, `generate_video`, `generate_text`, `synthesize_speech` | Ask with an explicit external-call / cost reason |
| Biometric | `clone_voice`, `synthesize_with_cloned_voice` | Ask with an explicit reason; Media Hub still enforces `consent=true` itself. Voice samples, voice ids, and temporary media URLs are never logged by this bundle |

Tools from other servers are passed through untouched. Unknown future
`mcp__token_plan_media__*` tools fail safe with an `ask`.

## Credentials and cost

Provider keys live only in the Media Hub local credential vault (Windows
CurrentUser DPAPI). This bundle never writes provider keys into the DSH
profile, logs, or its own configuration. Generation and probing tools call
external providers and may bill the configured account; that is exactly what
the approval tier above surfaces before execution.

## Compatibility matrix

| Component | Tested version |
| --- | --- |
| DSH MCP bridge | `@deepseek-ai/dsh-mcp-client` `0.1.0-rc.6` (pinned) |
| Media Hub | >= v0.2.1 (10-tool MCP server) |
| Node.js | >= 22.13 |
| OS | **Windows only** — do not assume cross-platform behavior |

DSH is a moving rc target; a future rc may change manifest, profile, or MCP
bridge behavior. Re-verify before widening this matrix.

## Troubleshooting

- **Tools missing after install**: the Media Hub gateway is probably not
  running. Start the desktop app (or dev server) and restart the profile; the
  bridge reconnects automatically (`failOnStartupError: false`).
- **Calls denied without any prompt**: no approval answerer is composed in
  this session, so every `ask` fails closed. Use an interactive DSH surface or
  approve per-session policy explicitly.
- **Wrong gateway**: set `TP_MEDIA_URL=http://127.0.0.1:<port>` in the DSH
  host environment to override discovery.

## Development (from the monorepo)

```sh
pnpm install
pnpm build:dsh-bundle     # esbuild-bundles packages/mcp-server into dist/mcp-entry.mjs
pnpm exec vitest run integrations/dsh
pnpm --filter @token-plan-media-hub/dsh pack
```
