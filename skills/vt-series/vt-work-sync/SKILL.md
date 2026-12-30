---
name: vt-work-sync
description: 异步协作与进度对齐三合一技能：长任务记录可审计决策轨迹（decisions.tsv）、离开回来 10 秒看图拍板（Catchup），以及隔天跨会话找回旧进度（Recall）。
disable-model-invocation: true
---

# VT Work Sync

围绕「**干活中留痕 → 离开回来快速拍板 → 隔天跨会话找回现场**」统一管理异步协作状态，以本地 `decisions.tsv` 作为贯穿三阶段的事实底账，适配 Orca / Codex / Antigravity / OpenCode 多 Harness 环境。

## 模式路由（按需加载对应参考）

根据用户当前诉求命中对应模式，仅读取该模式的参考文件：

| 场景 / 触发意图 | 模式 | 按需查阅 |
| :--- | :--- | :--- |
| 启动长任务、多阶段改造或无人值守任务，需要留存可审计决策日志 | **Mode A · 决策留痕（Log）** | [`references/decision-log.md`](references/decision-log.md) |
| 离开当前对话一段时间回来，问“刚刚发生了什么 / 有哪些等我拍板” | **Mode B · 回来拍板（Catchup）** | [`references/catchup-brief.md`](references/catchup-brief.md) |
| 隔天或新开对话捡回旧项目，问“之前 X 做到哪了 / 踩过哪些坑” | **Mode C · 跨天找回现场（Recall）** | [`references/recall-context.md`](references/recall-context.md) |

## 通用纪律

1. **事实与证据优先**：只汇报经实时核验的状态（`git`、`gh`、`orca`、真实截图或 `decisions.tsv`）；未知项明确标为「未知」，不靠记忆补全。
2. **大白话输出**：面向协作伙伴直接说“对用户或项目意味着什么”，剔除空洞 AI 腔，省略非必要的哈希、命令与实现细节。
3. **图先于字（对接 `vtqv`）**：展示结构、前后对比、依赖链或选项差异时，在 Orca 对话优先调用 `qv-mermaid`（`render_diagram`），在 Codex 优先调用 `$vt-quick-visualize`；单图控制在 6 个节点以内、每节点简短易读。
