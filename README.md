# vt-skills

Vontean 的个人 Agent 技能总仓（私有仓库），按职责类别统一归档、自由改写与跨设备同步。

## 核心架构：总仓与本机三方技能分治

本仓库与 `~/.codex/skills/` 采用**分治 + 提示词引导软链同步**模式（不使用黑盒同步脚本，避免误伤）：

- **`~/Project/vt-skills`（本仓库）**：维护你的自建技能（`vt-series`）、精选设计/写作技能、全量 Matt Pocock 技能（含自定义改写版），以及后续审视入选的 `pstack` 技能。
- **`~/.codex/skills/`（本机运行时入口）**：
  - 通过 `SYNC.md` 规程把本仓库启用技能平铺软链到 `~/.codex/skills/`；
  - **独立保留本机三方软件自带技能**（如 `orca-cli`、`orca-computer-use`、`orchestration`、`twg-*`、`apple-mail`、`find-skills`、`.system` 等）——同步流程绝不改动或删除它们。
  - 本机其他 Agent Harness（Antigravity、OpenCode、CodeBuddy、DeepSeek Harness、`~/.agents/skills`）均已整目录软链至 `~/.codex/skills/`，同步一次全员生效。

## 目录结构

```text
vt-skills/
├── README.md                 # 本说明与操作指南
├── SYNC.md                   # 给 Agent 使用的同步规程提示词（先预览差异再执行，防误伤）
├── UPSTREAM.md               # 上游来源、同步日期与本地自定义改写台账
├── docs/
│   └── pstack-principles-digest.md  # 原 pstack 24 条工程与设计原则精要（供精简 AGENTS.md 参考）
└── skills/
    ├── vt-series/            # 15 个 Vontean 私有工作流技能（含 vt-article-writing / vt-work-sync / vt-quick-visualize）
    ├── design/               # 8 个设计、动效与视觉技能
    ├── ideation/             # 14 个构思、拷问、规划与 Agent 文档技能
    ├── writing/              # 1 个技术文档写作技能（technical-writing）
    ├── code/                 # 15 个工程、架构与排雷技能（含自定义改写版与 statechart）
    ├── tool/                 # 7 个实用工具类技能（wizard / teach / handoff / beautify-github-readme / why / how / bro）
    └── _disabled/            # 暂禁用归档区（同步时自动跳过）
```

## 日常使用指南

### 1. 修改已有技能
直接编辑 `skills/<分类>/<技能名>/SKILL.md` 即可——因为 `~/.codex/skills/` 是软链指向这里，保存后所有 Harness 立即生效；改完提交推送留档：
```bash
git add -A && git commit -m "update: <简述改动>" && git push
```

### 2. 新增技能、调整分类或停用技能
- **新增 / 调分类**：把技能目录放进对应 `skills/<分类>/`；
- **停用（留档不删）**：把技能目录移进 `skills/_disabled/`；
- 然后对任意 Agent 说一句：**「按 `~/Project/vt-skills/SYNC.md` 同步技能」**，它会先核对差异、确认无误后再更新软链。

### 3. 在新电脑（如家里 Mac）还原
```bash
git clone https://github.com/Vontean/vt-skills.git ~/Project/vt-skills
```
然后让新电脑上的 Agent 阅读 `~/Project/vt-skills/SYNC.md` 完成同步即可。
*(若使用 `vt-doc-visualize`，首次在新电脑运行前在其 `engine/` 目录执行一次 `npm install`。)*
