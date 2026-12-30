# VT Doc components

`content.json` is an array of `section` nodes. Components are layout, not business concepts: a user story, a decision, or a state breakdown is expressed by combining these primitives. Unknown `type` values fail the build. Markdown fields support **bold**, *italic*, `code`, links, lists, and `$math$`; inline fields (`text`, `body`, captions, metadata values) support inline Markdown only.

## document.json

```json
{
  "id": "spbu-103",
  "pageTitle": "SPBU-103 设计交付 PRD",
  "title": "Voice Mail 存储方式配置",
  "subtitle": "交互设计交付说明",
  "summary": "基于 Notion PRD v1.2 与 Teams 群聊结论整合。",
  "brand": "SPBU-103",
  "brandSubtitle": "Voice Mail",
  "icon": "voicemail",
  "metadata": [{"label": "文档状态：", "value": "待评审"}, {"label": "原始文档：", "value": "[Notion PRD v1.2](https://…)"}],
  "groups": {"section-1": "需求", "section-4": "设计", "section-7": "验收"},
  "footer": {"author": "Your Name", "email": "you@example.com", "date": "2026-11-29"},
  "content": "./content.json",
  "output": "./SPBU-103_设计交付.html"
}
```

- **Required fields**:
  - `id` — unique document identifier (used for default filename and local `checklist` persistence).
  - `title` — main document heading.
  - `content` or `markdown` — path (relative to `document.json`) to `content.json` or a raw Markdown file.
- **Optional fields**:
  - `pageTitle` — `<title>` text (defaults to `title`).
  - `subtitle` — secondary line next to/below `title`.
  - `summary` — one inline-Markdown lead sentence directly under `title`.
  - `brand` / `brandSubtitle` — sidebar top brand title and subtitle (`brand` defaults to `title`).
  - `icon` — Lucide icon name (defaults to `file-text`; confirm `<skill>/engine/node_modules/lucide-static/icons/<name>.svg` exists).
  - `metadata` — `[{label, value}]` header block; values support inline Markdown (links, emphasis).
  - `groups` — `{"section-N": "分组名"}` labels the sidebar ahead of the named section; use when there are 6+ sections.
  - `hideSubnav` — `["section-N"]` hides second-level `subsection` / `spec-card` outline entries for those sections.
  - `footer` — `{author?, email?, date?}`; populate `author` and `email` from `<skill>/profile.json` unless overridden for this document (the engine also falls back to `<skill>/profile.json` when `author` or `email` is omitted; empty fields are omitted cleanly from HTML).
  - `output` — output HTML path relative to `document.json` (defaults to `<id>.html`).

## Structure

| type | fields | use |
|---|---|---|
| `section` | `id` (`section-N`), `number`, `title`, `children`, `navTitle?`, `collapsed?` | Chapter; appears in the outline. Title carries its number (`1. 背景`); the outline strips it. Give `navTitle` (≤ 10 characters) when the title is long or bilingual, so the outline stays one line per entry — reuse the source's own short TOC labels when it has them. |
| `subsection` | `id` (`sub-N-M`), `title`, `children`, `collapsed?` | Second-level outline entry; title numbered `1.1 …`. |
| `intro` | `children` | Lead-in block at the top of a section. |

## Text

| type | fields | use |
|---|---|---|
| `markdown` | `source` | Default for prose and lists. |
| `paragraph` | `text`, `tone?: "muted"` | One supporting line. |
| `heading` | `level` 4–6, `text`, `icon?`, `badge?`, `layout?: "inline"` | Heading inside cards; `badge` is a quiet outlined tag (e.g. 必测 / 待定). |
| `callout` | `source` | Grey aside with a left rule: one caution or note. Use sparingly. |
| `quote` | `children` | Quoted source text (PRD original, chat message). |
| `numbered-list` | `source` (Markdown ordered list) | Goals or criteria with `01` numbering and dividers. |
| `divided-list` | `children` | List items separated by rules, room for nested quotes. |
| `checklist` | `items: [{id, body}]` | Tickable acceptance list, state saved locally per `id`. |
| `disclosure` | `title`, `children` | Collapsed secondary detail. |

## Data

| type | fields | use |
|---|---|---|
| `table` | `variant`, `source` (Markdown table) | `two-column` label 20% / text 80%; `three-column` 20/56/24; `equal-columns`; `wide` for 5+ columns; `default` otherwise. Cells accept inline Markdown and `<br>`. |
| `steps` | `label`, `items: [{label, title, description?, future?}]` | Lightweight plain-text linear phase strip (≤ 6 items). Prefer `diagram` (`timeline`, or `gantt` when calendar dates exist) for Roadmap / Milestone views, and `diagram` for branching flows. |

## Containers

| type | fields | use |
|---|---|---|
| `card` | `variant: spacious \| compact \| stacked`, `children` | Bordered card. `stacked` pairs with `icon-stack` + `panel`. |
| `grid` | `variant: cards \| bento`, `children` | `cards`: two-column cards. `bento`: uniform grey `field` blocks adapting columns by item count (1 full-width, 2/4 two-column, 3/6 three-column, 5 classic 2+3). |
| `stack` | `children` | Vertical group inside a card. |
| `panel` | `children` | Grey inset block. |
| `field` | `label`, `body`, `variant?: "featured"` | Label + value pair. In `bento`, all cells share the same grey surface and alignment; in `card spacious`, `featured` spans full width above columns. |
| `icon-stack` | `icon`, `children` | Large Lucide icon tile above content. |
| `media-row` | `image`, `imageAlt`, `children` | Small illustration (104×132) beside text (reserve `figure` for screenshots). |
| `filter-group` | `label?`, `filters: [{label, tags?, id?}]`, `children` | Segmented pill Tabs filtering `[data-filter-item]` children by tag. Omit or leave `tags` empty for the "all" tab; `label` sets `aria-label` only. Print hides tabs and expands all items. |
| `spec-card` | `id?`, `title`, `meta?`, `media?: {src, alt, caption?}`, `groups: [{title, tone?: "default" \| "soft", items: [{title, badges?, tags?, meta?, body}]}]` | Layered spec card (`id` adds an `h3` entry to the second-level outline; without `id` uses `h4`). `badges`: `"待定"` renders dark outline, `"推断"` dashed outline, others subtle outline. **Optional `media` rule**: attach `media` only when the source supplies a dedicated single-screen wireframe or screenshot (inlined as base64 with lightbox); omit `media` for overview-only or text-only specs, placing multi-screen overview images in `figure`. |

## Media

### `figure`

```json
{"type": "figure", "title": "PRD 线框图", "caption": "来源：Notion PRD v1.2 §3.1.1",
 "layout": "row", "columns": 3,
 "images": [{"src": "./assets/screen-1.png", "alt": "Voicemail 主页", "caption": "进入 Voicemail"}]}
```

- `layout`: `single` (default for one image), `grid` (default for several; `columns` 2–4), `row` (ordered sequence, scrolls sideways on narrow screens).
- `alt` is required. Item captions show with `01` numbering when there are several images.
- Images are inlined as base64; crop or export at roughly 2× display size to keep the HTML compact.

### `diagram`

```json
{"type": "diagram", "title": "Happy Path", "file": "./assets/happy-path.mmd", "caption": "进入 Voicemail 到保存生效。"}
```

- `source` (inline Mermaid) or `file`. Rendered by quick-visualize at build time, cached, shown with a one-time entrance animation and a full-screen button.
- Write node labels as single-line plain text (no `<br/>`, HTML, or Markdown); keep edge labels short (≤ 12 characters) and put detail into `caption` or surrounding text.
- Supported best: `flowchart`, `stateDiagram-v2`, `sequenceDiagram`, `timeline`, `gantt`, `journey`, `kanban`. Use `timeline` for phased Roadmaps/Milestones and `gantt` for dated schedules. Native `qv` color palettes are kept intact.

## Patterns

- **Open decisions / conflicts**: a monochrome `table` (`default` or `wide`) with columns such as 议题 / PRD 原文 / 群聊结论 / 待确认 — the table structure carries the tension. Follow with a `callout` only when one decision blocks design.
- **User stories**: `markdown` list of "作为…我希望…以便…", or `grid` `cards` with `heading` + `markdown` when each story has acceptance points.
- **Page & state specs (multi-screen / multi-state)**: `filter-group` wrapping one `spec-card` per screen (`groups` separating normal flow on white `default` vs edge/exception states on `soft`; attach `media` only when that screen has its own source wireframe/screenshot, placing multi-screen overview images in a `figure` above). Fall back to `table` (`wide`) only for compact single-screen matrices without sub-grouping.
- **Narrative per-screen walkthrough (non-state-matrix)**: one `subsection` per screen paired with a `figure` (e.g., visual anatomy or copy walkthrough where state filtering is unnecessary).
- **Acceptance**: `checklist` when the reader will tick items; `numbered-list` when it is reference.
