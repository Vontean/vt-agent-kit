# TP Design Components & Layout Spec

## 1. TP Design Component Keys

Discover components in the active file first (reuse existing page instances via `clone()` when available) or import from `TP Design`:

| Component | Purpose | Key / ComponentSetKey | Key Properties |
| :--- | :--- | :--- | :--- |
| `Primary Scenario 主场景` | Level-1 swimlane header | Set: `9a065c762ccfa051fc87e49e4be89e538b4a118e` | `Text#62460:0`, `Property 1` (`Default`) |
| `Secondary Scenario 分支场景` | Level-2 sub-flow bar | Comp: `10894956d3bb79b18d2446c24bf99622b68bd745` | `Text#7644:1` |
| `Trigger` | Flow arrow & condition pill | Set: `0138caacca246e7313860c9388038a0aca8da6dc` | `样式` (`Default`), `显示跳转流程` (`True`/`False`), `显示条件` (`True`/`False`), `跳转#4177:0` |
| `UX Annotation 交互描述` | Per-screen spec block | Set: `258ce4ee35566b129e65bfbef4ec2c03cea5a630` | `常规` (`⚪️ Default` / `🟠 Updated` / `🔴 To be Confirmed`), `描述标题#1112:0`, `描述内容#1112:4` |
| `标题模板` / `File Header` | Workspace top banner | Comp: `1bfd7abb1eb96a19f07f6b7c4323cac4b917dafc` | Title & role metadata |

## 2. Adaptive Spacing Matrix (Mobile `402 × 874`)

- **Left margin (`X0`)**: `120px` inside `WorkSpace`.
- **Scenario header → first row**: `128px` below `Primary Scenario` top (`90px` below `Secondary Scenario` top).
- **Frame → Annotation gap**: `24px` below frame bottom edge.
- **Branch row Y**: `rowY + 1240px` (or `>= 140px` below the lowest `Annotation` bottom in the triggering row).
- **Adjacent `Primary Scenario` gap**: `>= 160px` below the previous lane's lowest node bottom.

| Transition Type | Inter-Frame Gap | Column Step (`402px` frame) | Trigger Anchor Rule |
| :--- | :--- | :--- | :--- |
| Parallel comparison / No arrow | `98px` | `500px` | None |
| Arrow-only tap (`显示跳转流程=False`) | `140px` | `542px` | Start near control right edge; `end = dst.x`; `y = controlYCenter - height/2` |
| Label-only (`显示条件=False`) | `260px` | `662px` | `x = src.x + src.width + 12`, `end = dst.x - 12`; wrap line at ~10 CJK chars (`\n`) |
| Label + condition (`显示条件=True`) | `380px–400px` | `782px–802px` | `x = src.x + src.width + 12`, `end = dst.x - 12`; wrap condition (`条件：...` / `后台：...`) at ~10 CJK chars (`\n`) |

## 3. Frame Naming & Annotation Numbering

- **Frame names**: `{MODULE}-S{scenario}-{seq:02d} {Screen Title (State)}`, e.g., `DG-S1-03 Connect to main router`, `DG-S1-03A Ethernet Cable Not Detected`.
- **Annotation titles**: `{scenario}-{seq}. {状态名}`, e.g., `1-1.`, `1-3A.`, `6-6A.`. Omit `S` prefixes and zero-padding.
- **Annotation status tags**:
  - `⚪️ Default` for baseline/confirmed screens
  - `🟠 Updated` for newly added or revised interaction rules
  - `🔴 To be Confirmed` for open dependencies or placeholder copy
