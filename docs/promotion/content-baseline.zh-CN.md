# 首轮推广内容与渠道基线

本文件保留 2026-07-31 本地评审包中具有复用价值的内容决策。2026-08-29，维护者确认 Pages、小黑盒文章和 B 站视频均已完成；由于两个外部平台的最终 URL 与成片/正文镜像未归档，下面记录的是**策划基线**，不是对平台最终内容的逐字复刻。

## 统一定位

> 让多个 AI Agent 共用同一套本地媒体能力：共享模型注册表、凭据路由、任务历史、产物和 Manifest。

目标用户是正在使用 Codex、Claude Code、Kimi Code CLI 等 Agent，并希望统一调用图片、视频和语音能力的中文开发者与 AI 内容创作者。

## 渠道分工

| 入口 | 主要任务 | 内容角度 | 主 CTA |
| --- | --- | --- | --- |
| GitHub Pages | 承接转化与长期检索 | 快速理解价值、工作流、能力状态、安全边界与试用方式 | Release / GitHub / Issue |
| 小黑盒 | 用问题与实践过程获得中文开发者兴趣 | 为什么多个 Agent 不应各接一套媒体 API | 打开 Pages 查看试用入口 |
| B 站 | 用真实操作降低理解和信任成本 | 重复接入 → 共享本地核心 → 调用证据 → 安全边界 | 简介或置顶评论中的 Pages |

## 已通过的编辑决策

| 项目 | 2026-07-31 决策 |
| --- | --- |
| Pages 方向 | 深色 Dashboard 品牌与“共享本地媒体总线”信息架构通过 |
| 小黑盒标题 | 采用 A：`我不想再给每个 AI Agent 重接一遍图片、视频和语音 API 了` |
| B 站时长 | 采用约 90 秒的产品发布片，不把首轮内容扩成长教程 |
| B 站叙事 | 重复接入 → 共享本地核心 → 真实调用证据 → 安全边界 → 下载 |
| 画面与素材 | 16:9 成片、4:3 封面；优先真实截图/录屏与 HTML/SVG，不调用图片或视频生成模型 |
| 评审门槛 | Brief、脚本、分镜、低清预览、最终渲染分阶段确认 |

## 可公开声明与边界

| 可以声明 | 必须保留的限制 |
| --- | --- |
| Dashboard、CLI 和 MCP 共享 `packages/core` | 不把聊天记录当任务或产物的唯一存储 |
| 模型能力由 `model-registry/` 统一维护 | 官方文档列出不等于当前 Key 已验证可用 |
| 提供本地任务历史、产物与 Manifest | `probe_required` 不得写成 `verified` |
| 服务默认监听回环地址 | 不宣传公网部署 |
| Windows 凭据使用 CurrentUser DPAPI | 不公开真实 Key 或 Authorization Header |
| 声音复刻要求显式授权 | 不公开声音样本或克隆音色 ID |
| Release 提供安装包、免安装 ZIP 与哈希清单 | Release 不等于安装、更新、卸载或真实 Provider 已完成所有环境验收 |
| 本项目为独立开源项目 | 不表述为阿里云官方项目 |

## 来源参数规范

以下是后续内容应使用的稳定模板，不是对 2026 年首轮最终 URL 的追溯声明：

| 来源 | 建议链接 |
| --- | --- |
| 小黑盒 | `https://coconilu.github.io/token-plan-media-hub/?utm_source=xiaoheihe&utm_medium=content&utm_campaign=first_public_launch` |
| B 站 | `https://coconilu.github.io/token-plan-media-hub/?utm_source=bilibili&utm_medium=video&utm_campaign=first_public_launch` |
| 直接访问 | `https://coconilu.github.io/token-plan-media-hub/` |

统计只用于聚合渠道判断；不得采集 Key、提示词、产物路径、声音样本、克隆音色 ID 或私人媒体内容。

## 素材安全清单

任何公开文章、视频、截图、日志或 Manifest 都必须排除：

- 真实 API Key 与 Authorization Header；
- 私人路径、用户名和未公开媒体；
- 原始声音样本与克隆音色 ID；
- 有时效性的临时下载 URL；
- 未获授权的人物或声音；
- 把 `documented` / `probe_required` 描述成 `verified` 的画面或文案。
