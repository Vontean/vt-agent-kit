---
name: vt-figma-ux-composing
description: Compose Figma UX flow specs in WorkSpace using scenario swimlanes, adaptive Triggers, and numbered Annotations. Use when organizing Context drafts or Web flows into Figma UX deliverables, splitting or merging scenario lanes, adding coupled-feature branches, or updating an existing WorkSpace without overwriting manual edits.
disable-model-invocation: true
---

Composes raw screen drafts (`Context`) and references into structured, engineering-ready Figma `WorkSpace` UX flows.

**Prerequisites**: Load `figma-use` (and `figma-generate-design` before any mutating `use_figma` call) and initialize a `create_session` (`fileKey`, `description`). Pass `sessionId` and `skillNames` on every `use_figma` call.

**Disclosed references** (load when executing layout or `use_figma` scripts):
- When computing coordinates, component keys, variant props, or spacing: read [`references/components-and-layout.md`](references/components-and-layout.md).
- When writing `use_figma` scripts for fonts (`Noto Sans SC`), `INSTANCE` property updates, or incremental updates: read [`references/use-figma-patterns.md`](references/use-figma-patterns.md).

## Design & Layout Principles

- **Happy-path-first & Scale to fit**: Establish the normal end-to-end journey left-to-right first. Treat `Primary Scenario`, `Secondary Scenario`, and multi-lane splits as optional tools—for small requirements, deliver a single short path with concise annotations rather than forcing empty swimlanes or boilerplate sections.
- **Minimal sufficient context (Full Screen vs. Editable State Fragment)**: Show a full screen when page-wide layout, keyboard/focus, or overlay backdrop context matters. For localized state changes (inline field validation, button feedback, local card/alert changes), clone/crop an **editable `State Fragment`** from real controls and place it adjacent to its source screen with trigger and recovery noted, instead of duplicating full screens.
- **Local Exceptions & Reference Jumps**: Attach validation errors, conflicts, help states, and recovery paths beside or below their triggering node (stating where recovery returns). When a long return wire or shared flow would break readability, use an explicit `Reference` marker (target screen index + return rule) rather than spaghetti lines.
- **Port before Wire & Underlay Routing**: Anchor every `Trigger` to its semantic source control or labeled system event, and update anchors whenever nodes move. Place crossing `Trigger` lines in an **Underlay** layer beneath `Screen` surfaces while keeping split points, arrows, and labels legible on top; a line passing underneath an unrelated screen never implies connection.
- **Tradeoff Priority Order**: Resolve layout conflicts strictly in order: **Accurate relationships → Continuous happy path → Traceable source & destination → Sufficient granularity → Legible labels & annotations → Clean routing → Compact canvas**.

## Workflow

### Step 1: Inspect Canvas & Align Decisions

1. Read `Context`, Web references, and any existing `WorkSpace` section first via `use_figma` (`setCurrentPageAsync`) and `get_screenshot` on key sections.
2. When updating an existing `WorkSpace`, record all user-added frames, toasts, and copy changes first so subsequent scripts preserve manual edits intact.
3. Resolve open UX, naming, or coupled-feature ambiguities with the user one question at a time (prefer `ask_question` with a recommended option) and persist confirmed decisions in PRD/ADR docs before drawing. Carry any unresolved product TBDs forward visibly (`🔴 To be Confirmed`) instead of silently assuming behavior.

**Completion criterion**: Every screen state, coupled-feature rule, and open decision is accounted for, and no existing user edit in `WorkSpace` is unaccounted for.

### Step 2: Structure Scenario Swimlanes

1. Create or locate the `WorkSpace` section (placed cleanly below or beside `Context` per user direction). Place `File Header 标题模板` at top when building a standalone deliverable.
2. Keep one continuous end-to-end journey on a **single horizontal `Primary Scenario` row** from left to right (omit scenario bars when a tiny single-path flow needs none).
3. Add `Secondary Scenario` sub-bars inside a lane only when distinct branches or preconditions earn separation (e.g., bind vs. unbind, home states vs. settings states, precondition-gated subflows titled `Secondary {N}{A/B} · 前提：...｜{主题}`).
4. Isolate cross-feature impacts (e.g., `Operation Mode`, `Internet Connection`, `Action Button`) into their own `Primary Scenario` lanes.

**Completion criterion**: Every primary path runs left-to-right without artificial line breaks, and every sub-branch carries an explicit precondition or scope label.

### Step 3: Lay Out Frames, Branches & Adaptive Triggers

Consult [`references/components-and-layout.md`](references/components-and-layout.md) for exact component keys and pixel formulas:

1. Use a **`500px` column step** (`402px` frame + `98px` gap) for parallel state comparisons and stacked branch screens without horizontal arrows.
2. Expand horizontal gaps dynamically wherever `Trigger` connectors sit so arrows remain legible on both sides of the capsule: **`140px`** gap for arrow-only triggers, **`260px`** for label-only triggers, and **`380px–400px`** for label + condition triggers.
3. Keep simple tap transitions arrow-only (`显示跳转流程=False`, `显示条件=False`), anchored vertically to the exact source UI touch point (`Source Port`) and ending at the target frame's left edge.
4. Enable `显示跳转流程=True` (and `显示条件=True` when branching or describing backend behavior) only where needed. Anchor labeled triggers `12px` outside source/target edges (`src.x + src.width + 12` to `dst.x - 12`) and wrap multi-clause text manually with `\n` so orange segments and arrows stay crisp inside the dark canvas gap.
5. Place vertical branch frames or editable `State Fragment`s (bottom sheets, error states, OS guides) `140px+` below the triggering frame's `Annotation` bottom, with the branch group aligned cleanly under the trigger column and its recovery target stated.

**Completion criterion**: Every frame and fragment sits on a collision-free grid, every touch-point arrow originates at its control, and every labeled `Trigger` displays unobstructed orange lines and wrapped text wholly within its inter-frame gap.

### Step 4: Annotate & Enforce Copy Separation

1. Place one `UX Annotation 交互描述` instance (`402px` wide, or spanning grouped guide sheets / shared-rule clusters to avoid repeating identical copy) `24px` below each frame.
2. Format titles strictly as **`X-X. {状态名}`** (e.g., `1-1.`, `1-3A.`, `6-6A.`)—plain scenario-index numbering without `S` prefixes or zero-padding (`00`/`01`).
3. Write body lines in concise Simplified Chinese explaining preconditions, triggers, state transitions, and backend actions; enter plain newline-separated items so the component's built-in ordered numbering stays clean without extra `•` bullets.
4. Set all Annotation text fonts to **`Noto Sans SC`** (`Bold` title, `Regular` body).
5. Enforce final shipping English across all UI frames (inspecting both `TEXT` nodes and `INSTANCE.componentProperties`), and clear legacy native Figma `annotations` when migrating to `UX Annotation` cards.

**Completion criterion**: All `UX Annotation` cards use `X-X.` titles, `Noto Sans SC`, zero bullet prefixes, and consistent UI terminology across every frame and nested instance.

### Step 5: Align Bars, Hug Section & Visually Verify

1. Compute `maxContentRight` and `maxContentBottom` across all frames, fragments, triggers, and annotations inside `WorkSpace` (excluding header/scenario bars).
2. Resize every `Primary Scenario`, `Secondary Scenario`, and `File Header` bar uniformly to `maxContentRight - X0` so all bars end flush with the widest content column.
3. Resize `WorkSpace` to hug content (`maxContentRight + 120`, `maxContentBottom + 160`). Remove temporary drafts produced during editing rather than hiding stale screens.
4. Trace every confirmed path in **reader order** (entry → completion / recovery / explicit reuse exit), then call `get_screenshot` on updated sections and spot-check representative frames (`Trigger` labels, `Alert` dialogs, `Annotation` cards, `State Fragment`s, edited `Header`/`Toast` instances), inspecting downloaded PNGs before reporting completion.

**Completion criterion**: Zero bars extend past `WorkSpace` bounds, every confirmed path traces cleanly to completion or recovery with open TBDs visibly marked, and post-edit screenshots confirm legible text, visible `Trigger` arrows, and zero overlaps or stale placeholders.
