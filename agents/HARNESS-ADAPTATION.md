# 各 Harness 的全局规则适配

[AGENTS.md](AGENTS.md) 维护共同的合作方式。Codex 保留原版，其他客户端各用独立文件。共享 Skills 目录只解决技能文件的访问问题，客户端提供的工具和渲染能力仍有差异。

## 全局入口与调用方式

| 环境 | 本机入口 | 技能 | 提问 | 图表和交互 |
|---|---|---|---|---|
| Codex | `~/.codex/AGENTS.md` | `$技能名` | 原生单选，复杂题型用 `$vt-quick-visualize` | Mermaid、`@Visualize` |
| Claude Code | `~/.claude/CLAUDE.md` | `Skill`，用户可输入 `/技能名` | `AskUserQuestion`，多选用 `multiSelect` | 可渲染时用 Mermaid，终端用文本图，交互用 HTML |
| Antigravity | `~/.gemini/config/AGENTS.md` | 按名称读取 `SKILL.md` | `ask_question` | Mermaid、`generative_ui`，保留关键节点的进度反馈 |
| OpenCode | `~/.config/opencode/AGENTS.md` | `skill` | `question`，多选用 `multiple` | 终端优先表格或文本图，交互用 HTML |
| DeepSeek Harness | `~/.dsh/AGENTS.md` | 按名称加载或读取 `SKILL.md` | `ask_user_question` | genui 使用 `dsh-ui`，独立 HTML 可用 `present` 展示 |

这些路径对应当前本机布局。换设备或版本时先确认实际配置目录，尤其是 Antigravity 的迁移路径与 OpenCode 的配置目录。接口名是优先选择，调用前核对当前会话的工具清单、参数及支持的题型。

## 如何生成各版本

1. 比较总仓基线、本机 Codex 版本和目标文件。先备份已有文件，若目标是软链接先确认真实路径。保留平台特有规则，不通过链接写回 Codex。
2. 沿用 Partnership、Working、Design、Engineering、Growth 和 Communication 的语言与解释要求。仅在非 Codex 版本中把技能引用的美元前缀去掉，名称保持一致。按上表替换可视化和提问约定，不把 Codex 插件当成其他客户端的依赖。
3. 在 Orca 会话中，如果提供 `render_diagram`，优先用它渲染 Mermaid 并原样返回 `::orca-visual`。其他情况下按宿主能力展示。DeepSeek 的图表放进 `dsh-ui` 围栏，数据选 `table`、`chart` 或 `stat`，关系图用 `mermaid` 组件。工具缺失时用文本图或表格，复杂交互可交付单文件 HTML。题型不支持时改用文字选项或编号排序。
4. 本机已配置 CodeGraph 时，将 Codex 文件中由 `CODEGRAPH_START` 与 `CODEGRAPH_END` 标记的完整段落原样保留在末尾，只出现一次。不要把本机扩展写回公共基线。
5. 逐份对比，确认公共内容一致，差异仅限上述范围。更新基线时重复此流程，独立文件不会自动同步。回退时恢复备份，对新建文件只移除本次创建的版本。

## 新会话验收

在没有项目级覆盖的目录新开会话，确认加载了预期的用户规则。要求调用一个已安装技能、提出一道多选题并展示三步流程图。核对工具调用记录、选择控件及最终显示。命令行无法展示图形时，检查文本图是否可读。记录文件核对和客户端实测各自的结果。
