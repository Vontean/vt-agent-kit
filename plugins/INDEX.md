# 自研插件索引（Plugins Index）

本页仅做统一索引与跳转导航，各插件源码与发版仍由其独立仓库维护，不向 `vt-agent-kit` 内重复拷贝代码。

## 核心插件（主力产品）

| 插件 / 项目 | 适用平台 | 可见性 | 仓库链接 | 职责说明 |
| :--- | :--- | :---: | :--- | :--- |
| **MineCodex** | Codex Desktop | Public | [Vontean/MineCodex](https://github.com/Vontean/MineCodex) | 为 Codex Desktop 添加轻量扩展，按需开启，提升日常交互体验 |
| **MineDesign** | 本地设计稿与设计系统编辑器 | Public | [Vontean/MineDesign](https://github.com/Vontean/MineDesign) | 本机设计稿（`.dc.html` / `canvas.json`）与设计系统（`design-system.json`）编辑器主仓 |

## 多 Harness 接入与配套插件

| 插件 / 项目 | 适用平台 | 可见性 | 仓库链接 | 职责说明 |
| :--- | :--- | :---: | :--- | :--- |
| **OrcaMDN** | Orca | Public | [Vontean/OrcaMDN](https://github.com/Vontean/OrcaMDN) | MineDesign 的 Orca 插件：统一 MCP 工具、分屏画布、侧边栏控件与 `Send to chat` 回传 |
| **Agy-MineDesign** | Antigravity (AGY) | Public | [Vontean/Agy-MineDesign](https://github.com/Vontean/Agy-MineDesign) | MineDesign 的 Antigravity 右侧边栏原生面板插件 |
| **vtOrcaPlugin** | Orca | Private | [Vontean/vtOrcaPlugin](https://github.com/Vontean/vtOrcaPlugin) | 个人 Orca 插件合集（含 `local.qv-mermaid`，在 Orca 聊天流中按 `vt-quick-visualize` 风格渲染 Mermaid 图表） |
| **vt-dsh-plugin** | DeepSeek Harness (DSH) | Public | [Vontean/vt-dsh-plugin](https://github.com/Vontean/vt-dsh-plugin) | DSH 工作区插件发布与分发合集 |
| **Freeflow** | Figma | Public | [Vontean/Freeflow](https://github.com/Vontean/Freeflow) | Figma 流程连线插件（支持状态芯片、判断菱形与页面感知走线；配套技能见 `skills/design/figma-freeflow`） |
