# TP Design 组件 Key 与布局矩阵

## 1. TP Design 组件 Key

优先复用当前文件已有页面中的组件实例（`clone()`），文件内缺失时再从 `TP Design` 库按 Key 导入：

| 组件 | 用途 | Key / ComponentSetKey | 关键属性 |
| :--- | :--- | :--- | :--- |
| `Primary Scenario 主场景` | 一级泳道标题条 | Set: `9a065c762ccfa051fc87e49e4be89e538b4a118e` | `Text#62460:0`、`Property 1`（`Default`） |
| `Secondary Scenario 分支场景` | 二级分支子条 | Comp: `10894956d3bb79b18d2446c24bf99622b68bd745` | `Text#7644:1` |
| `Trigger` | 流程箭头与条件胶囊 | Set: `0138caacca246e7313860c9388038a0aca8da6dc` | `样式`（`Default`）、`显示跳转流程`（`True`/`False`）、`显示条件`（`True`/`False`）、`跳转#4177:0` |
| `UX Annotation 交互描述` | 单屏/组屏交互说明块 | Set: `258ce4ee35566b129e65bfbef4ec2c03cea5a630` | `常规`（`⚪️ Default` / `🟠 Updated` / `🔴 To be Confirmed`）、`描述标题#1112:0`、`描述内容#1112:4` |
| `标题模板` / `File Header` | WorkSpace 顶部总标题 | Comp: `1bfd7abb1eb96a19f07f6b7c4323cac4b917dafc` | 标题与负责人元数据 |

## 2. 自适应间距矩阵（Mobile `402 × 874`）

- **左侧留白（`X0`）**：`WorkSpace` 内 `120px`。
- **场景条 → 首行页面**：`Primary Scenario` 顶缘下方 `128px`（`Secondary Scenario` 顶缘下方 `90px`）。
- **页面 → Annotation 间距**：页面底缘下方 `24px`。
- **纵向分支行 Y 坐标**：`rowY + 1240px`（或触发行最低 `UX Annotation` 底缘下方 `>= 140px`）。
- **相邻 `Primary Scenario` 间距**：上一条泳道最低节点底缘下方 `>= 160px`。

| 流转形态 | 列间空隙 | 列步进（`402px` 宽） | Trigger 锚定规则 |
| :--- | :--- | :--- | :--- |
| 并列对比 / 无箭头 | `98px` | `500px` | 无 |
| 纯箭头点击（`显示跳转流程=False`） | `140px` | `542px` | 起点贴近源控件右缘，`end = dst.x`，`y = controlYCenter - height/2` |
| 仅标签（`显示条件=False`） | `260px` | `662px` | `x = src.x + src.width + 12`，`end = dst.x - 12`；约每 10 个中文字用 `\n` 换行 |
| 标签 + 条件（`显示条件=True`） | `380px–400px` | `782px–802px` | `x = src.x + src.width + 12`，`end = dst.x - 12`；条件（`条件：...` / `后台：...`）约每 10 个中文字用 `\n` 换行 |

## 3. 命名与状态标签约定

- **Frame 命名**：`{MODULE}-S{scenario}-{seq:02d} {Screen Title (State)}`，例如 `DG-S1-03 Connect to main router`、`DG-S1-03A Ethernet Cable Not Detected`。
- **Annotation 标题**：`{scenario}-{seq}. {状态名}`，例如 `1-1.`、`1-3A.`、`6-6A.`（省略 `S` 前缀与补零）。
- **Annotation 状态标签**：
  - `⚪️ Default`：基线或已确认页面
  - `🟠 Updated`：本次新增或修改的交互规则
  - `🔴 To be Confirmed`：待确认依赖、未定业务规则或临时文案
