# vt-agent-kit 同步规程（Prompt-driven Sync）

共享合作约定位于 `agents/AGENTS.md`；本规程仅同步技能，不覆盖各工具的个人规则。

本文件是给 Agent 执行「总仓 ↔ `~/.codex/skills/`」同步的**标准提示词规程**。平时无需运行黑盒脚本，直接告诉 Agent：
> 「请阅读 `~/Project/vt-agent-kit/SYNC.md` 并执行同步（先预览差异再动手）。」

---

## 核心原则（绝对不可违反）

1. **分治边界**：
   - 本仓库（`~/Project/vt-agent-kit/skills/`）仅管理 Vontean 的自建技能与精选个人技能；
   - `~/.codex/skills/` 中属于本机三方软件的技能（如 `orca-cli`、`orca-computer-use`、`orchestration`、`twg-*`、`apple-mail`、`find-skills`、`.system` 等）以及任何**不是软链指向本仓库**的本地技能，**一律禁止修改或删除**。
2. **先只读预览，再写入**：
   - 任何新增、更新或清理软链动作前，必须先列出完整差异清单（新增 / 重定位 / 清理 / 冲突）；
   - 只要出现**同名冲突**（目标已存在非本仓库的实体目录或外部软链）或**需要移除软链**，必须先向 Vontean 确认后再执行，绝不静默覆盖或误删。
3. **停用区规则**：
   - `skills/` 下所有以下划线 `_` 开头的目录（如 `skills/_disabled/`）均为停用归档区，同步时自动跳过；
   - 若某技能之前已链接到 `~/.codex/skills/`，后来被移入 `skills/_disabled/` 或从本仓库删除，则仅清理 `~/.codex/skills/` 中**指向本仓库路径的旧软链**。

---

## 标准执行步骤

### Step 1：只读盘点（Zero Mutation）
1. 扫描本仓库 `skills/<分类>/<技能名>/`（跳过 `.` 和 `_` 开头的目录），凡包含 `SKILL.md` 的目录均记为「期望启用技能」；如发现跨分类重名技能，立即停止并向 Vontean 报错。
2. 扫描目标目录 `~/.codex/skills/`（跳过 `.` 开头目录）：
   - **本仓软链**：软链目标（或断链原路径）位于 `~/Project/vt-agent-kit/skills/` 内；
   - **本机三方/独立技能**：其余所有实体目录与外部软链（如 `twg-*`、`orca-*`、`apple-mail`），只统计数量，绝不触碰。
3. 对比生成 4 类差异清单：
   - **待新增**：总仓有、`~/.codex/skills/` 尚无 → 创建软链 `ln -s <总仓绝对路径> ~/.codex/skills/<技能名>`；
   - **待重定位**：技能在总仓内换了分类目录，现有本仓软链指向旧分类路径 → 更新软链指向新路径；
   - **待清理**：`~/.codex/skills/` 中存在指向本仓的软链，但该技能已移入 `_disabled/` 或已不在启用分类中 → 移除该软链；
   - **冲突项**：总仓有，但 `~/.codex/skills/` 同名位置是一个实体目录或非本仓软链 → **跳过并提示 Vontean 决策**。

### Step 2：确认与执行
- 若只有纯新增或换分类重定位且无冲突，可直接执行并汇报结果；
- 若包含**待清理**或**冲突项**，先向 Vontean 展示清单，经确认后再执行对应改动。

### Step 3：校验收尾
1. 确认所有总仓启用技能在 `~/.codex/skills/` 中均解析有效、零断链；
2. 确认本机其他 Harness 的整目录软链（`~/.agents/skills`、`~/.gemini/antigravity/skills`、`~/.gemini/config/skills`、`~/.gemini/skills`、`~/.config/opencode/skills`、`~/.codebuddy/skills`、`~/.dsh/skills`）仍正常指向 `~/.codex/skills`；
3. 若本次在总仓内增删改了技能，提醒 Vontean 按需 `git commit && git push` 留档，并同步更新 `UPSTREAM.md`（若涉及上游来源变动）。
