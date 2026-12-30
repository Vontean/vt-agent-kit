# vt-agent-kit

Vontean 的个人 AI Agent 工程总仓（私有仓库，原 `vt-skills` 升级而来），统一管理 **Skills 分类库**、**全局 `AGENTS.md` 基线**与 **自研 Plugin 索引**。

## 核心架构：总仓与本机三方技能分治

本仓库与本机运行环境采用**分治 + 提示词引导同步**模式（不使用黑盒同步脚本，避免误伤）：

- **`~/Project/vt-agent-kit`（本仓库）**：维护你的自建技能（`vt-series`）、精选设计/构思/工具/工程技能、全量 Matt Pocock 与精选 `pstack` 技能、全局 `AGENTS.md` 基线以及自研插件索引。
- **`~/.codex/skills/`（本机运行时技能入口）**：
  - 按 `SYNC.md` 规程接收本仓库启用技能的平铺软链；
  - **独立保留本机三方软件自带技能**（`orca-*`、`twg-*`、`apple-mail`、`find-skills`、`.system` 等）——同步流程绝不改动或删除它们；
  - 本机其他 Agent Harness（Antigravity、OpenCode / OpenCode 2、CodeBuddy、DeepSeek Harness、`~/.agents/skills`）均已整目录软链至 `~/.codex/skills/`，一次同步全员生效。

## 目录结构

```text
vt-agent-kit/
├── README.md                        # 总览与日常用法
├── SYNC.md                          # 给 Agent 使用的同步规程提示词（先预览差异再执行）
├── UPSTREAM.md                      # 技能上游来源、同步日期与本地自定义改写台账
├── agents/
│   ├── README.md                    # 多 Harness 全局指令适配对照表
│   └── codex/
│       └── AGENTS.md                # Codex 全局 AGENTS.md 基线（唯一事实源）
├── plugins/
│   └── INDEX.md                     # 自研插件索引（MineCodex / MineDesign / OrcaMDN 等跳转导航）
├── docs/
│   └── pstack-principles-digest.md  # 原 pstack 24 条原则精要（供改写 AGENTS.md 参考）
└── skills/
    ├── vt-series/                   # 15 个 Vontean 私有工作流技能
    ├── design/                      # 8 个设计、动效与视觉技能
    ├── ideation/                    # 14 个构思、拷问、规划与 Agent 文档技能
    ├── code/                        # 15 个工程、架构与排雷技能（含自定义改写版与 statechart）
    ├── tool/                        # 8 个实用工具与技术文档技能
    └── _disabled/                   # 暂禁用归档区（同步时自动跳过）
```

## 日常使用指南

### 1. 修改已有技能或 `AGENTS.md`
- **改技能**：直接编辑 `skills/<分类>/<技能名>/SKILL.md`，保存即通过软链在全 Harness 生效；
- **改全局规则**：先更新 `agents/codex/AGENTS.md` 基线，再按 `agents/README.md` 同步到本机对应 Harness；
- 完成后提交推送留档：
```bash
git add -A && git commit -m "update: <简述改动>" && git push
```

### 2. 新增技能、调整分类或停用技能
- **新增 / 调分类**：把技能目录放进对应 `skills/<分类>/`；
- **停用（留档不删）**：把技能目录移进 `skills/_disabled/`；
- 对任意 Agent 说：**「按 `~/Project/vt-agent-kit/SYNC.md` 同步技能」**，它会先预览差异、确认后再更新软链。

### 3. 在新电脑（如家里 Mac）还原
```bash
git clone https://github.com/Vontean/vt-agent-kit.git ~/Project/vt-agent-kit
```
然后让新电脑上的 Agent 阅读 `~/Project/vt-agent-kit/SYNC.md` 完成同步即可。
*(若使用 `vt-doc-visualize`，首次在新电脑运行前在其 `engine/` 目录执行一次 `npm install`。)*
