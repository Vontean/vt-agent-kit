# VT Doc · Design System

更新：2026-11-29。VT Doc 是从 Portable 用户研究计划沉淀出的工作文档样式。实现以 `styles/tokens.css` 为唯一取值来源；本文说明取值的含义与使用边界。

## 1. 风格与目标

黑白、平面、安静的长文阅读页。靠宽松行距、1px 细线、浅灰分区和左侧目录组织内容，不用摘要卡片替代正文，也不用大面积品牌色、渐变或卡片阴影。个性来自 Lucide 图标、Mermaid 图的 quick-visualize 画法，以及页脚的线段小猫动画。

内容决定语义，组件只负责呈现：没有 Persona、User Story、待决策点之类的业务组件。状态、冲突、待定事项用表格、引用、提示块和文字层级表达，不引入红黄绿状态色。

## 2. Design tokens

三层结构，样式只引用语义或组件 token：

- **基础**：灰阶 `--gray-*` / `--dark-*`、间距 `--space-*`、圆角 `--radius-*`、字号 `--text-*`、动效 `--motion-*`。
- **语义**：用途，如 `--color-bg`、`--color-text-body`、`--color-line`。明暗主题只覆盖这一层。
- **组件**：`--card-padding`、`--panel-padding`、`--figure-frame-padding`、`--control-size` 等。

旧变量名（`--ink`、`--muted`、`--tone-*` 等）在 tokens.css 末尾作为别名保留，供历史样式使用；新样式不再引用。

### 颜色（语义层）

| Token | 浅色 | 深色 | 用途 |
|---|---|---|---|
| `--color-bg` | #ffffff | #181818 | 页面、卡片、图节点 |
| `--color-surface-soft` | #fafafa | #222222 | 内层信息区、图表与图片衬底 |
| `--color-surface-active` | #f5f5f5 | #292929 | 导航选中、图片悬停 |
| `--color-line` | #e5e5e5 | #333333 | 1px 分隔与描边 |
| `--color-line-strong` | #d4d4d4 | #454545 | 引用左线、次级节点 |
| `--color-text` | #000000 | #f1f1f1 | 标题、主文本、图标 |
| `--color-text-body` | #525252 | #c4c4c4 | 正文 |
| `--color-text-muted` | #737373 | #ababab | 辅助说明、图注 |
| `--color-text-subtle` | #a3a3a3 | #909090 | 序号、低强调标签 |
| `--color-marker` | #f5e9aa | #685825 | 关键词下方淡黄笔迹，仅用于 `<mark>` |
| `--color-overlay` | = bg | = bg | 全屏查看底色，不透出正文 |

### 间距、圆角、字号、动效

| 类别 | 取值 |
|---|---|
| 间距 | 2 / 4 / 8 / 12 / 16 / 20 / 24 / 28 / 32 / 40 / 48 / 56 / 64（`--space-0-5` 至 `--space-16`） |
| 圆角 | xs 4（图片内角）、sm 8（小按钮）、control 10（工具按钮）、md 12（卡片、表格、图表衬底）、lg 16（图标底块）、pill |
| 字号 | 11 标签 / 12 图注 / 13 次级 / 14 表格与图节点 / 15 正文 / 16 引用 / 20 小节 / 25 章；标题 36 / 28 |
| 字重 | 400 正文、500 小节与强调、600 章标题；不超过三种 |
| 动效 | 160ms 常规交互；360ms 图节点入场，`cubic-bezier(.23,1,.32,1)`；主题切换 760ms 圆形扩散 |

部分历史组件的局部尺寸（如面板 22px 纵向内边距）保留原值并登记为组件 token，没有全部改成基础间距。

## 3. 布局

侧栏 236px 固定，正文最大宽度 1160px、桌面横向内边距 56px。章节上 48px、下 52px，以 1px 横线分隔。断点：1100px 内容重排、900px 目录变抽屉、600px 移动端字号与内边距。

## 4. 组件

| 组件 | 用途 |
|---|---|
| `section` / `subsection` | 章、小节；目录由此生成；`collapsed` 可默认折叠 |
| `intro` / `markdown` / `paragraph` / `heading` | 常规排版 |
| `callout` | 浅灰底、左边线的旁注 |
| `quote` | 引用原话或原文 |
| `table` | `default` / `two-column`（20/80）/ `three-column`（20/56/24）/ `equal-columns` / `wide` |
| `card` / `grid` / `stack` / `panel` / `field` / `icon-stack` | 卡片与浅灰信息区组合；`bento` 网格内所有单元统一灰底并按项数自适应分栏 |
| `steps` / `numbered-list` / `divided-list` | 轻量纯文本线性阶段条（≤ 6 项，支持 `future` 虚线灰态；Roadmap / Milestone 优先用 `diagram` 的 `timeline` / `gantt`）、带编号列表 |
| `checklist` | 可勾选清单，按文档 id 保存在本地 |
| `filter-group` / `spec-card` | 轻筛选分段 Tabs 与分层规格卡（可选左侧单页配图、正常 / 边界分层），见下 |
| `disclosure` | 默认折叠的补充内容 |
| `figure` | 图片组，见下 |
| `diagram` | Mermaid 图（支持 `flowchart`、`stateDiagram-v2`、`sequenceDiagram`、`timeline`、`gantt`、`journey`、`kanban` 等，保留 `qv` 原生配色），见下 |
| `media-row` | 小尺寸插画与文字横排（104×132），不用于截图 |

### 图片组 `figure`

一个组件覆盖所有截图场景，按内容选布局：

- `single`（单张时默认）：整宽衬底，图片说明并入图注。
- `grid`（多张时默认）：等宽网格，2–4 列，自动换行；适合并列对比、互不依赖的多张图。1100px 以下最多两列，600px 以下单列。
- `row`：按顺序横排，窄屏横向滚动；适合逐屏流程、前后有顺序的线框。

图片放在 `--color-surface-soft` 衬底上（圆角 12、内边距 16），多张时 4:3 统一比例并附 `01` 序号与说明。点击进入全屏查看，同组可左右切换。

### Mermaid 图 `diagram`

由 quick-visualize 在构建时绘制，再用无头浏览器取最终 DOM 快照，构建期同时清除脚本并将所有 `qv` 交互按钮降级为静态容器，确保单文件零脚本依赖。主文字、线条、底色与 `--viz-series-1` 映射到语义 token，明暗主题自动跟随；`--viz-series-2` 至 `--viz-series-6` 保留 quick-visualize 原生 `light-dark()` 多色序列，供 `timeline`、`gantt` 等多系列图表使用。图放在浅灰衬底上（内边距 32，小屏 16），下方图注为标题加说明。

- 节点标签写单行文字，不用 `<br/>` 等富文本，否则 qv 回退原生样式，构建会报错。
- 入场动效只播放一次：首次进入视口时，节点按阅读顺序从 0.92 淡入，连线随后出现，总时长不超过 1200ms；减少动态效果时直接显示。
- 宽于正文的图横向滚动；右上角按钮或点击图面进入全屏。

### 轻筛选与分层规格卡 `filter-group` / `spec-card`

- `filter-group`：复刻 `.segmented` 浅灰胶囊容器与白底选中态，只保留分段 Tabs 与静态计数，不加前缀说明或统计摘要；打印时隐藏筛选条并展开全部条目。
- `spec-card`：沿用白底 1px 描边卡片（`--card-padding`）；设置 `id` 时以 `h3` 进入二级目录。内部按 `tone` 分层：正常主线区（`default`）置于白底，边界与异常区（`soft`）落入 `.inset-panel` 同源的 `--color-surface-soft` 浅灰分区；徽标沿用单色细线胶囊（`待定` 深描边、`推断` 虚线描边、其余浅灰描边）。
- 可选左侧配图 `media`：仅在源文档提供单页线框或截图时启用，沿用 `.figure-media` 浅灰衬底并支持全屏灯箱；未提供时省略该列，正文自然占满整卡宽度。

### 全屏查看

底色与页面相同，顶部为标题、计数与关闭按钮，左右为切换按钮，也支持键盘方向键。默认适应屏幕，点击图片或图表在“适应屏幕 / 原始尺寸”之间切换。Esc、点击空白处关闭。打开时 160ms 淡入、内容从 0.96 放大。

### 目录与阅读工具

当前章用浅灰胶囊，二级目录随当前章展开。底部工具只有图标：主题（太阳 / 月亮）、下载（PDF 打印、Markdown）。没有语言切换和评论。

### 页脚

左侧落款（姓名、邮箱、日期、动画署名），右侧线段小猫动画，是每份文档的固定落款。动画数据 base64 内联；离屏和隐藏时停绘，点击重播，减少动态效果时静止。深色主题把灰阶映射到背景与前景之间。

## 5. 主题与导出

主题保存在 `localStorage`（`vondoc:theme`），用 View Transition 从按钮处圆形扩散。PDF 为浏览器打印：强制浅色、展开折叠、隐藏目录与工具、隐藏 `filter-group` 筛选条并展开全部条目，图片横排改为三列网格。Markdown 下载内容在构建时生成并内联，图表以 mermaid 代码块保留。
