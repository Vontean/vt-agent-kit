# vt-doc-visualize

把工作文稿（设计简报、PRD、Spec、研究笔记、Markdown、现有 HTML 页面）排版成 **VT Doc** 风格的自包含单文件静态网页，直接发给同事即可离线打开。可单独使用，也可承接 [vt-prd-organize](https://github.com/Vontean/vt-prd-organize) 产出的 `brief.md`。

视觉体系源自 Portable 用户研究计划，设计规范见 [engine/DESIGN.md](engine/DESIGN.md)，Token 定义见 [engine/styles/tokens.css](engine/styles/tokens.css)。

## 核心特性

- 安静克制的黑白长文阅读体验，支持明暗主题切换、PDF 打印与 Markdown 导出；
- 自动生成侧栏二级目录、可勾选验收清单与全屏灯箱查看；
- 内置 `filter-group` + `spec-card` 轻筛选分层规格卡，清晰呈现多页面 / 多状态需求；
- 构建期通过 `quick-visualize` 预渲染 Mermaid 图表（`flowchart`、`stateDiagram-v2`、`timeline`、`gantt` 等），保留原生多色序列且单文件零外部依赖；
- 保留固定页脚线段小猫动画（原动画 Cat by `@loseva_pro`）。

## 快速开始

需要 Node.js 18+、Python 3。将仓库克隆到所用 Agent 工具的技能目录（多个工具可通过软链接共享同一份），然后运行一次初始化脚本安装依赖、Chromium 并自检引擎：

```bash
git clone https://github.com/Vontean/vt-doc-visualize.git <skills-dir>/vt-doc-visualize
bash <skills-dir>/vt-doc-visualize/scripts/setup.sh
```

更新：拉取最新代码后重新运行 `scripts/setup.sh`。

## 使用方式

- **作为 Agent Skill 使用**：在支持 Agent Skills 的工具中提出“把这份 PRD / 简报排版成文档网页”或直接调用 `/vt-doc-visualize`；首次使用时会引导配置本地默认页脚署名与邮箱（支持按篇覆盖或留空），随后完成素材提取、组件映射、构建、原文覆盖核对与截图自查，交付单文件 HTML。
- **直接调用引擎 CLI**：
  - 构建单文件 HTML：`node engine/build.cjs <document.json> [--out 文件]`
  - 截图与运行自查：`node engine/scripts/inspect.cjs <page.html> <截图目录>`
  - 原文逐句覆盖核对：`node engine/scripts/coverage.cjs <原文> <page.html>`

## 仓库结构与文档

- [SKILL.md](SKILL.md) — Agent 执行流程与质量门槛
- [references/components.md](references/components.md) — 组件目录与 `document.json` 数据契约
- [scripts/setup.sh](scripts/setup.sh) — 首次安装或更新后的环境初始化脚本
- [engine/DESIGN.md](engine/DESIGN.md) — VT Doc 视觉规范与组件设计约束
- [engine/styles/tokens.css](engine/styles/tokens.css) — Design Token 唯一取值来源
- [engine/build.cjs](engine/build.cjs) — 单文件 HTML 构建入口
- `engine/components/` — 页面框架与正文组件
- `engine/runtime/` — 目录、阅读工具、轻筛选、清单、全屏查看与动效脚本
- `engine/scripts/` — 截图自查与原文覆盖校验脚本
- `engine/tests/` — 单文件输出自动化测试
