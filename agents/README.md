# 全局指令基线（AGENTS.md）

本目录用于版本化管理 Vontean 在各 Agent Harness 中使用的全局指令文档。

## 维护原则

1. **单一基线**：以 [`codex/AGENTS.md`](codex/AGENTS.md) 作为唯一事实源基线，所有通用沟通风格、协作纪律、工程决策、验证标准与 UX/UI 偏好均在此统一迭代。
2. **按 Harness 适配接口**：其余 Harness（Antigravity、OpenCode、CodeBuddy、DeepSeek Harness、Claude Code）基于 Codex 基线，仅替换各自专属的交互/提问工具名、可视化渲染接口与全局文件名，避免多处内容漂移。

## 本机目标路径对照

| Harness | 本机全局指令路径 | 交互提问接口 | 可视化 / 图表接口 |
| :--- | :--- | :--- | :--- |
| **Codex**（基线） | `~/.codex/AGENTS.md` | `request_user_input` / `$vt-quick-visualize` | `$vt-quick-visualize` + `@Visualize` + Orca `render_diagram` |
| **Antigravity** | `~/.gemini/config/AGENTS.md` | `ask_question` | Orca `render_diagram` + `generative_ui` |
| **OpenCode / OpenCode 2** | `~/.config/opencode/AGENTS.md` | `question` | Orca `render_diagram` + Mermaid |
| **CodeBuddy** | `~/.codebuddy/CODEBUDDY.md` | `AskUserQuestion` | Orca `render_diagram` + Mermaid |
| **DeepSeek Harness (`dsh`)** | `~/.dsh/AGENTS.md` | 按对应工具适配 | Orca `render_diagram` + Mermaid |
| **Claude Code** | `~/.claude/CLAUDE.md` | `AskUserQuestion` | Orca `render_diagram` + Mermaid |
