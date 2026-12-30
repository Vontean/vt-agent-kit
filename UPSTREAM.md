# 上游来源与改写台账（UPSTREAM）

记录本仓库中每个技能的来源仓库、原始路径及本地自定义情况，方便日后与上游做 diff 跟进而不覆盖个人改写。

---

## 1. `skills/vt-series/`（Vontean 自研私有工作流 · 15 个）

| 技能名 | 备注 / 历史独立仓库 |
| :--- | :--- |
| `vt-article-writing` | 融合 `op7418/Humanizer-zh`（中文去 AI 味与注入人味）与 `cursor/plugins#pstack/unslop`（英文去油腻 33 条），专攻文章/社媒/双语写作（界面文案由 `vt-copywrite` 负责） |
| `vt-backlog-sync` | Jira → Notion 版本 Backlog 同步 |
| `vt-component-builder` | 参考历史公开仓 `Vontean/Figma-Component-Builder` |
| `vt-copywrite` | UX 文案与心智模型评审 |
| `vt-design-md` | 参考历史公开仓 `Vontean/vt-design-md` |
| `vt-design-walkthrough` | 参考历史公开仓 `Vontean/vt-design-walkthrough`（含本地最新修改） |
| `vt-doc-visualize` | 参考历史私有仓 `Vontean/vt-doc-visualize`（本地 `engine/node_modules`、`profile.json`、`docs/` 已 `.gitignore`） |
| `vt-figma-comment-writeback` | 参考历史公开仓 `Vontean/figma-copy-comment-resolver` |
| `vt-figma-ux-composing` | 同步自 `Vontean/FigmaUXCompose`（已吸收原 `vt-ux-spec-organize` 布局与验收原则） |
| `vt-notion-layout` | 参考历史公开仓 `Vontean/Notion-VT-Skills` |
| `vt-prd-organize` | 同步自 `Vontean/vt-prd-organize`（仓库内保留空 `docs/.gitkeep`，本地需求文档已 `.gitignore`） |
| `vt-quick-visualize` | 源自 `Vontean/Codex-VT-Quick-Visualize`（由 `quick-visualize` 归入 `vt-series` 更名；本机 `~/.claude/skills/quick-visualize` 保留兼容软链供 `local.qv-mermaid` 插件解析） |
| `vt-token-naming` | Reference / System / Component Token 命名与 Figma Variables 校验 |
| `vt-weekly-report` | HN 项目周报生成（显式调用） |
| `vt-work-sync` | 融合 `pstack` 的 `show-me-your-work`、`ketchup`、`recall` 重写为中文 Harness 通用三合一技能（决策留痕 / 回来拍板 / 跨天找回现场） |

---

## 2. `mattpocock/skills` 上游技能（全量保留 · 24 个）

- **上游仓库**：`https://github.com/mattpocock/skills`
- **收录日期**：`2026-12-30`
- **说明**：完全沿用 Matt 原始技能名，按职责归入 `ideation/`、`tool/`、`code/`，可在总仓自由改写。

| 技能名 | 本仓路径 | 上游路径 | 本地改写状态 |
| :--- | :--- | :--- | :--- |
| `grilling` | `skills/ideation/grilling` | `skills/productivity/grilling` | 原版 |
| `grill-me` | `skills/ideation/grill-me` | `skills/productivity/grill-me` | 原版（快捷入口 → `grilling`） |
| `grill-with-docs` | `skills/ideation/grill-with-docs` | `skills/engineering/grill-with-docs` | 原版（组合入口 → `grilling` + `domain-modeling`） |
| `domain-modeling` | `skills/ideation/domain-modeling` | `skills/engineering/domain-modeling` | 原版 |
| `prototype` | `skills/ideation/prototype` | `skills/engineering/prototype` | 原版 |
| `to-spec` | `skills/ideation/to-spec` | `skills/engineering/to-spec` | 原版 |
| `to-questionnaire` | `skills/ideation/to-questionnaire` | `skills/productivity/to-questionnaire` | 原版 |
| `wait-what` | `skills/ideation/wait-what` | `skills/productivity/wait-what` | 原版 |
| `wayfinder` | `skills/ideation/wayfinder` | `skills/engineering/wayfinder` | 原版 |
| `writing-for-agents` | `skills/ideation/writing-for-agents` | `skills/productivity/writing-for-agents` | 原版 |
| `handoff` | `skills/tool/handoff` | `skills/productivity/handoff` | 原版 |
| `teach` | `skills/tool/teach` | `skills/productivity/teach` | 原版 |
| `wizard` | `skills/tool/wizard` | `skills/engineering/wizard` | 原版 |
| `improve-codebase-architecture` | `skills/code/improve-codebase-architecture` | `skills/engineering/improve-codebase-architecture` | **自定义改写**（Vontean 已按个人习惯改写，跟进上游时需手动合并） |
| `code-review` | `skills/code/code-review` | `skills/engineering/code-review` | 原版 |
| `codebase-design` | `skills/code/codebase-design` | `skills/engineering/codebase-design` | 原版 |
| `diagnosing-bugs` | `skills/code/diagnosing-bugs` | `skills/engineering/diagnosing-bugs` | 原版 |
| `implement` | `skills/code/implement` | `skills/engineering/implement` | 原版 |
| `implement-spec` | `skills/code/implement-spec` | `skills/engineering/implement-spec` | 原版 |
| `pr` | `skills/code/pr` | `skills/engineering/pr` | 原版 |
| `retro` | `skills/code/retro` | `skills/engineering/retro` | 原版 |
| `tdd` | `skills/code/tdd` | `skills/engineering/tdd` | 原版 |
| `to-tickets` | `skills/code/to-tickets` | `skills/engineering/to-tickets` | 原版 |
| `triage` | `skills/code/triage` | `skills/engineering/triage` | 原版 |

---

## 3. 设计 / 工具 / 工程外部精选（10 个）

| 技能名 | 本仓路径 | 上游来源 | 本地改写状态 |
| :--- | :--- | :--- | :--- |
| `animation-vocabulary` | `skills/design/animation-vocabulary` | `emilkowalski/skills` | 原版 |
| `emil-design-eng` | `skills/design/emil-design-eng` | `emilkowalski/skills` | 原版 |
| `review-animations` | `skills/design/review-animations` | `emilkowalski/skills` | 原版 |
| `figma-freeflow` | `skills/design/figma-freeflow` | `Vontean/Freeflow` | 自研 |
| `guizang-ppt` | `skills/design/guizang-ppt` | `op7418/guizang-ppt-skill` | **自定义**：改为全 Harness 仅显式调用（`disable-model-invocation: true` + `agents/openai.yaml`） |
| `nuyoah-image-reverse-prompt` | `skills/design/nuyoah-image-reverse-prompt` | `nuyoah-ai-works/nuyoah-image-reverse-prompt` | 原版 |
| `gemini-frontend-design` | `skills/design/gemini-frontend-design` | 社区技能 | 原版 |
| `impeccable` | `skills/design/impeccable` | 社区技能 | 原版 |
| `beautify-github-readme` | `skills/tool/beautify-github-readme` | 社区技能 | 原版 |
| `reverse-engineer-anything` | `skills/code/reverse-engineer-anything` | 社区技能 | 原版 |

---

## 4. `cursor/plugins#pstack` 上游精选技能（已收录 · 11 个）

- **上游仓库**：`https://github.com/cursor/plugins/tree/main/pstack/skills`
- **收录日期**：`2026-12-30`

| 技能名 | 本仓路径 | 上游路径 | 本地改写状态 |
| :--- | :--- | :--- | :--- |
| `in-your-own-words` | `skills/ideation/in-your-own-words` | `pstack/skills/in-your-own-words` | 原版 |
| `sharpen` | `skills/ideation/sharpen` | `pstack/skills/sharpen` | 原版 |
| `reframe` | `skills/ideation/reframe` | `pstack/skills/reframe` | 原版 |
| `interrogate` | `skills/ideation/interrogate` | `pstack/skills/interrogate` | 原版 |
| `why` | `skills/tool/why` | `pstack/skills/why` | 原版 |
| `how` | `skills/tool/how` | `pstack/skills/how` | 原版 |
| `bro` | `skills/tool/bro` | `pstack/skills/bro` | 原版 |
| `technical-writing` | `skills/writing/technical-writing` | `pstack/skills/technical-writing` | 原版 |
| `blast-radius` | `skills/code/blast-radius` | `pstack/skills/blast-radius` | 原版 |
| `correct` | `skills/code/correct` | `pstack/skills/correct` | 原版 |
| `statechart` | `skills/code/statechart` | `pstack/skills/statechart` | **自定义**：移除 2.7MB `scripts/test/` 与 `cursor` 包名元数据；渲染层优先接入 `qv-mermaid` / `$vt-quick-visualize` 并保留 Pele SVG 降级 |

*(另：`unslop` 已并入 `vt-article-writing`；`show-me-your-work`/`ketchup`/`recall` 已融合重写为 `vt-work-sync`；24 条 `principle-*` 精华已提炼存档至 `docs/pstack-principles-digest.md`。)*
