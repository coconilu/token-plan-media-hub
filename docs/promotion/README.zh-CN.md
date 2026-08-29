# 首轮公开推广闭环收尾

更新日期：2026-08-29

关联 Issue：[#3](https://github.com/coconilu/token-plan-media-hub/issues/3)

结论：维护者确认首轮 Pages / 小黑盒 / B 站推广及基线、发布后第 7 天和第 14 天复盘均已完成。

本目录把原先只存在于本地预览包中的长期有效决策整理进仓库。它不是平台后台的镜像，也不补写仓库中从未记录的外部链接或指标。

## 证据分级

| 类型 | 含义 | 本次使用方式 |
| --- | --- | --- |
| 可独立验证 | 可由公开 GitHub 状态、仓库文件或当前 HTTP 响应复查 | 写明 URL、提交或查询结果 |
| 维护者确认 | 维护者明确确认已经完成，但仓库没有足够材料复算 | 记录完成状态，同时保留证据缺口 |
| 未记录 | 当前仓库、Issue 和公开 GitHub 状态均没有精确值 | 不猜测、不使用占位 URL 冒充正式证据 |

## 验收收尾矩阵

| Issue #3 验收项 | 收尾状态 | 证据与边界 |
| --- | --- | --- |
| 发布就绪与试用入口 | 可独立验证 | 远端 `main` 为 `b0e0baa8acd1a512127f186a15d11d0e1374a154`；[v0.2.1 Release](https://github.com/coconilu/token-plan-media-hub/releases/tag/v0.2.1) 于 2026-08-12 发布，含 Windows x64 安装包、免安装 ZIP 和 `SHA256SUMS.txt` |
| Pages 与仓库主页 | 可独立验证 | [GitHub Pages](https://coconilu.github.io/token-plan-media-hub/) 于 2026-08-29 返回 HTTP 200，canonical 与公开 URL 一致；仓库 homepage 已回填同一地址；部署来自 [PR #15](https://github.com/coconilu/token-plan-media-hub/pull/15) 和提交 `c563b46850be1bf92e403f36257885cfee8655b4`，[Actions 运行](https://github.com/coconilu/token-plan-media-hub/actions/runs/30775839351) 为 `success` |
| Pages 核心信息 | 可独立验证 | 当前页面包含目标用户与价值主张、共享本地核心工作流、`documented` / `probe_required` / `verified` 边界、快速开始、安全边界以及 GitHub / Release / Issue CTA。Issue 最初要求的 FAQ 与最终真实演示验收记录没有单独归档，因此不把它们追加成已独立验证事实 |
| 桌面与移动端 | 部分可独立验证 | 生产页面包含响应式断点和移动布局；历史预览包保存过桌面及 390px 移动概念截图。本次 HTTP 与静态结构检查通过，但没有把历史概念图冒充 2026-08-29 的最终浏览器截图 |
| 小黑盒文章 | 维护者确认 | 维护者于 2026-08-29 确认已完成；正式 URL、发布时间、曝光、阅读、互动、落地页点击和反馈原文未进入仓库或 Issue，不在此编造 |
| B 站视频 | 维护者确认 | 维护者于 2026-08-29 确认已完成；BV 号/URL、发布时间、播放、观看时长、完播率、互动和落地页点击未进入仓库或 Issue，不在此编造 |
| 三入口定位与归因 | 维护者确认，策划可复查 | [内容与渠道基线](./content-baseline.zh-CN.md) 保存统一定位、渠道分工、CTA 与来源参数规范；缺少最终小黑盒/B 站 URL，因此无法独立复查正式链接是否实际使用了对应来源参数 |
| 公开资产安全 | 仓库侧可独立验证 | 本 PR 纳入的材料经过敏感信息扫描；未发现真实 Key、Authorization Header、声音样本、克隆音色 ID、临时下载 URL 或私人生成媒体。由于正式平台 URL 未归档，本仓库不能代替对外部成片和文章的逐帧/逐图复检 |
| 基线、D+7、D+14 与复盘 | 维护者确认 | 维护者确认三个时间点及复盘已完成；仓库没有保存当时的原始快照或平台导出，因此本次只保留完成确认和当前可复查快照，详见[复盘记录](./retrospective.zh-CN.md) |

## 当前公开入口

| 用途 | 地址 |
| --- | --- |
| 统一落地页 | <https://coconilu.github.io/token-plan-media-hub/> |
| 最新 Release | <https://github.com/coconilu/token-plan-media-hub/releases/latest> |
| 仓库 | <https://github.com/coconilu/token-plan-media-hub> |
| 反馈 | <https://github.com/coconilu/token-plan-media-hub/issues> |

## 归档原则

- 2026-07-31 的本地预览材料仍是策划输入，不是当前交付状态；其中“未部署 Pages”“未发布渠道内容”等陈述已经过时，因此没有原样提交。
- 历史视觉概念继续由提交 `c563b46850be1bf92e403f36257885cfee8655b4` 后的生产 `site/` 替代；避免在仓库中维护第二份会漂移的落地页事实。
- 精确平台数据缺失不等于指标为零。只有平台导出或当时的可追溯快照才能支持具体数值。
- 本次收尾不新增 Provider、不引入用户级遥测，也不把未由当前 Key 实测的模型能力写成 `verified`。
