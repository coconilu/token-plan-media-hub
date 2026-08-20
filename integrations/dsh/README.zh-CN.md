# @token-plan-media-hub/dsh

[English](README.md)

**Token Plan Media Hub** 的 DeepSeek Harness（DSH）Bundle。一次
`dsh plugin add` 即可把桥接层装进 DSH profile，10 个媒体工具以
`mcp__token_plan_media__*` 原生工具形式出现。

> **Developer Preview。** DSH 本身仍是 Developer Preview，Media Hub 的可信
> Sidecar 身份与本机 API 统一鉴权仍在 issue #16 跟进。本 Bundle 如实标注：
> 它尚不是推荐的安全安装路径，且当前 Windows 桌面安装器未签名。请锁定下述
> 版本并先阅读安全说明再投入使用。

## 前置条件

- 一个正在运行的 **Media Hub Gateway**：桌面 App（推荐）或仓库开发服务器
  （`pnpm dev` / `pnpm start`）。Bundle 内的 MCP 入口通过用户级 Gateway
  发现文件或 `TP_MEDIA_URL` 找到它。本 Bundle 不复制 Media Core、Provider、
  凭据或任务状态——这些始终是 Media Hub 的唯一实现。
- DSH 宿主进程可用 Node.js >= 22.13。
- 与本 Bundle 精确锁定依赖对应的 `@deepseek-ai/dsh-mcp-client`
  `0.1.0-rc.6` 语义。

## 安装 / 升级 / 卸载

```sh
# 从 npm 安装（预构建产物，不需要安装期构建权限）
dsh plugin --profile <profile> add @token-plan-media-hub/dsh

# 或从 `pnpm pack` 产出的 tarball 安装
dsh plugin --profile <profile> add ./token-plan-media-hub-dsh-0.1.0.tgz

# 升级：再次 add 新版本
dsh plugin --profile <profile> add @token-plan-media-hub/dsh@latest

# 卸载：同时移除依赖与配置层
dsh plugin --profile <profile> remove @token-plan-media-hub/dsh
```

不需要填写任何本地绝对路径，也不需要手写 MCP JSON：Bundle 自己解析随包
发布的 MCP 入口（`dist/mcp-entry.mjs`），并通过
`@deepseek-ai/dsh-mcp-client` 以稳定 server 名 `token_plan_media` 桥接。

## 工具权限策略

DSH 的 MCP 桥接只转发 Tools，不会把 MCP tool annotations 变成 DSH 审批
策略，因此本 Bundle 安装了一个 `tools/pre-execute` 闸门，按下表分级。
当会话中没有可用的审批应答方（headless、CI）时，DSH 默认安全失败：所有
`ask` 都会被拒绝。

| 类别 | 工具 | 策略 |
| --- | --- | --- |
| 本地读取 | `list_models`、`list_artifacts` | 默认允许；不得泄露凭据或私有 URL |
| 状态读取 / 外部刷新 | `get_job` | 本地读取放行；`refresh: true` 会先请求审批，因为它会访问外部 Provider |
| 可能计费 / 外发 | `probe_capability`、`generate_image`、`generate_video`、`generate_text`、`synthesize_speech` | 审批，并明示外部调用与费用风险 |
| 敏感生物特征 | `clone_voice`、`synthesize_with_cloned_voice` | 审批，并明示原因；Media Hub 侧仍强制 `consent=true`。本 Bundle 不记录声音样本、音色 ID 或临时媒体地址 |

其他 server 的工具一律原样放行。未来新增的 `mcp__token_plan_media__*`
未知工具按安全默认要求审批。

## 凭据与费用

Provider Key 只保存在 Media Hub 本地凭据库（Windows CurrentUser DPAPI）。
本 Bundle 不会把 Provider Key 写入 DSH profile、日志或自身配置。生成与
探测工具会调用外部 Provider 并可能对所配置账户计费——这正是上面的审批
分级在执行前向你展示的内容。

## 兼容矩阵

| 组件 | 已验证版本 |
| --- | --- |
| DSH MCP 桥接 | `@deepseek-ai/dsh-mcp-client` `0.1.0-rc.6`（精确锁定） |
| Media Hub | >= v0.2.1（10 工具 MCP Server） |
| Node.js | >= 22.13 |
| 操作系统 | **仅 Windows 已验证**——不得宣称跨平台可用 |

DSH 仍是 rc 阶段，后续 rc 可能改变 manifest、profile 或 MCP 桥接行为；
扩大该矩阵前必须重新验证。

## 故障排查

- **安装后看不到工具**：Media Hub Gateway 大概率没在运行。启动桌面 App
  （或开发服务器）后重启 profile；桥接会自动重连
  （`failOnStartupError: false`）。
- **没有任何提示就直接拒绝**：当前会话没有审批应答方，所有 `ask` 默认
  安全失败。请改用交互式 DSH 界面，或显式配置会话审批策略。
- **连错了 Gateway**：在 DSH 宿主环境中设置
  `TP_MEDIA_URL=http://127.0.0.1:<port>` 覆盖自动发现。

## 从 monorepo 开发

```sh
pnpm install
pnpm build:dsh-bundle     # 用 esbuild 把 packages/mcp-server 打成 dist/mcp-entry.mjs
pnpm exec vitest run integrations/dsh
pnpm --filter @token-plan-media-hub/dsh pack
```
