---
name: vt-figma-ux-composing
description: 在 Figma WorkSpace 中按场景泳道、自适应 Trigger 与编号 UX Annotation 编排工程可读的交互稿。
disable-model-invocation: true
---

将原始界面草稿（`Context`）与参考流程整理为结构清晰、工程可读的 Figma `WorkSpace` 交互稿。

**前置条件**：调用任何变更画布的 `use_figma` 前，加载 `figma-use`（组合多区布局时同步加载 `figma-generate-design`），并通过 `create_session`（`fileKey`、`description`）初始化会话；每次 `use_figma` 均传入 `sessionId` 与 `skillNames`。

**按需查阅的参考文件**：
- 计算坐标、查询 TP Design Component Keys、变体属性、自适应列距矩阵或命名编号规则时，读 [`references/components-and-layout.md`](references/components-and-layout.md)。
- 编写 `use_figma` 脚本处理增量盘点、`Noto Sans SC` 字体加载、嵌套 `INSTANCE.componentProperties` 写入或 `Trigger` 变体尺寸时，读 [`references/use-figma-patterns.md`](references/use-figma-patterns.md)。

## 布局与表达原则

- **Happy-path-first，按需选层级**：先从左到右铺通正常主路径。`Primary Scenario`、`Secondary Scenario` 与 `File Header` 均为按需工具——小型单路径需求直接用一条短路径加简明注释表达。
- **最小充分上下文（Full Screen vs. State Fragment）**：涉及整页布局、键盘/焦点或浮层覆盖关系时展示完整页面；输入框校验、按钮反馈、局部 Alert/Card 变化，从真实控件克隆裁切为可编辑的 `State Fragment`，紧贴来源页面放置并注明触发与恢复去向。
- **异常就近附着，长回线用 Reference**：校验失败、冲突、帮助与恢复路径挂在触发节点旁侧或下方，写明恢复后回到何处；跨区共享流程或长回线用显式 `Reference` 标记（目标页编号与返回规则）替代穿屏长线。
- **Port 先于走线，Underlay 底层穿行**：每条 `Trigger` 锚定在真实触发控件（`Source Port`）或带标签的系统事件处，移动节点时同步更新锚点。跨页 `Trigger` 置于 `Screen` 下层（`Underlay`），分叉点、箭头与标签留在可读上层；线从无关页面下方穿行仅表示避让，不建立连接关系。
- **空间冲突取舍顺序**：`关系准确 → 成功路径连续 → 来源和去向可追踪 → 信息粒度充分 → 标签和说明可读 → 走线简洁 → 画布紧凑`。

## 执行步骤

### Step 1：盘点画布与对齐未决项

1. 先通过 `use_figma`（`setCurrentPageAsync`）与 `get_screenshot` 只读检查 `Context`、Web 参考与既有 `WorkSpace`。
2. 更新已有 `WorkSpace` 时，先完整记录用户手工新增或修改过的 Frame、Toast、文案与位置，后续仅做增量补丁，完整保留所有手工改动。
3. 遇到 UX 逻辑、命名或耦合功能歧义，逐题向用户确认并给出推荐选项（优先用 `ask_question`），将已确认结论沉淀进 PRD/ADR；仍未拍板的产品待定项保留在画布中，以 `🔴 To be Confirmed` 显式标出。

**完成标准**：所有页面状态、耦合功能规则与待定项均已清点归位，且已有 `WorkSpace` 中每一处用户手工改动均已登记保护。

### Step 2：搭建场景泳道

1. 按用户指定位置在 `Context` 下方或旁侧定位/创建 `WorkSpace` Section；独立交付稿顶部放置 `File Header 标题模板`。
2. 每条连续的端到端主旅程保持在单行横向 `Primary Scenario` 中从左向右推进（极简单路径需求可省略场景条）。
3. 仅当分支或前置条件值得视觉区隔时添加 `Secondary Scenario` 子条（如绑定/解绑、首页态/设置态，带前置条件的子流命名为 `Secondary {N}{A/B} · 前提：...｜{主题}`）。
4. 跨功能影响（如 `Operation Mode`、`Internet Connection`、`Action Button`）各自独立成一条 `Primary Scenario` 泳道。

**完成标准**：每条主路径均为连续的左向右单行排布，每个子分支均带有明确的前置条件或适用范围标题。

### Step 3：排布页面、分支与自适应 Trigger

按 [`references/components-and-layout.md`](references/components-and-layout.md) 中的组件 Key 与像素矩阵落地：

1. 无横向箭头的并列状态对比与纵向堆叠分支采用标准列步进；存在 `Trigger` 连线的列间按连线形态（纯箭头 / 仅标签 / 标签 + 条件）动态拉宽间距，确保胶囊两侧橙色线段与箭头清晰可读。
2. 简单点击跳转使用纯箭头 `Trigger`（`显示跳转流程=False`、`显示条件=False`），垂直对齐源控件 `Source Port` 并连至目标页左缘。
3. 仅在分支判断或说明后台行为时开启 `显示跳转流程=True`（按需开启 `显示条件=True`）；带标签 `Trigger` 锚定在源/目标边缘外侧 `12px`，多句文案手动用 `\n` 换行以完整落在列间空白内。
4. 纵向分支页面（Bottom Sheet、报错页、系统引导）与可编辑 `State Fragment` 置于触发页 `UX Annotation` 底缘下方 `140px+` 处，对齐触发列并注明恢复去向。

**完成标准**：所有 Frame 与 `State Fragment` 无碰撞落格，每条点击箭头源自真实控件，每条带标签 `Trigger` 的橙色线段与换行文案均完整呈现在列间空白内且无遮挡。

### Step 4：补齐注释与中英文分离

1. 每个 Frame 下方 `24px` 处放置一个 `UX Annotation 交互描述` 实例（与页面同宽；多页共用相同规则时可跨列共享注释，避免重复粘贴）。
2. 标题严格采用 **`X-X. {状态名}`**（如 `1-1.`、`1-3A.`、`6-6A.`），使用纯场景序号，去掉 `S` 前缀与补零。
3. 正文用简明简体中文写清前置条件、触发动作、状态流转与后台行为；每条规则独立换行，直接复用组件内置序号，正文行首保持纯文本。
4. 所有注释文本使用 **`Noto Sans SC`**（标题 `Bold`、正文 `Regular`）。
5. 全部 UI 界面（含普通 `TEXT` 节点与嵌套 `INSTANCE.componentProperties`）统一落为最终发布英文；迁入 `UX Annotation` 卡片后清空遗留的 Figma 原生 `annotations`。

**完成标准**：所有 `UX Annotation` 均符合 `X-X.` 标题、`Noto Sans SC` 字体与无冗余项目符号规范，且所有界面及嵌套实例的英文术语一致、无旧原生标记残留。

### Step 5：对齐标题条、贴合容器与全路径验收

1. 统计 `WorkSpace` 内所有 Frame、`State Fragment`、`Trigger` 与 `UX Annotation`（不含 Header 与场景条）的 `maxContentRight` 与 `maxContentBottom`。
2. 将所有 `Primary Scenario`、`Secondary Scenario` 与 `File Header` 统一拉伸至 `maxContentRight - X0`，与最宽内容列右缘齐平。
3. 将 `WorkSpace` 调整为贴合内容尺寸（`maxContentRight + 120`、`maxContentBottom + 160`），并删除本次编辑产生的临时草稿，保持画布干净。
4. 按**读者阅读顺序**逐条走通每条已确认路径（入口 → 完成 / 恢复 / 显式复用出口），随后对更新区域调用 `get_screenshot` 抽检代表性画面（`Trigger` 标签、`Alert`、`UX Annotation`、`State Fragment` 与改动过的 `Header`/`Toast`），肉眼核验下载的 PNG 无误后再交付。

**完成标准**：零标题条超出 `WorkSpace` 边界，每条已确认路径可追踪至终点或恢复点，未决项显式标注，且交付前截图证实文字可读、`Trigger` 箭头清晰、零重叠与零过时占位符。
