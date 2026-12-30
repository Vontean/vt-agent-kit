---
name: vt-doc-visualize
description: Render a work document (design brief, PRD, spec, research notes, Markdown) or restyle an existing HTML page into a self-contained single-file VT Doc web page. Use when the user asks to 排版 / 整理成网页 / 转成文档样式, build a shareable offline HTML doc, or restyle an existing doc page while preserving content.
---

# VT Doc Visualize

Turn source material into `content.json` for the VT Doc engine, then build one self-contained HTML file. The engine owns the look; this skill owns **fidelity** (every piece of source content arrives) and **readability** (the reader finds their way without effort).

`<skill>` below is this skill's base directory.

- Engine: `<skill>/engine` — build, components, tokens; read [engine/DESIGN.md](engine/DESIGN.md) only when modifying engine styles or components.
- Profile: `<skill>/profile.json` (local gitignored default footer `author` / `email`).
- Documents: `<skill>/docs/<slug>/` (gitignored working folder), or a folder the user names.
- Component catalog and `document.json` contract: [references/components.md](references/components.md) — read before step 3.

## 0. Check engine and profile

- **Engine**: Check whether `<skill>/engine/node_modules` exists. If it is missing, run `bash <skill>/scripts/setup.sh` once outside the sandbox so it can install Node dependencies, Playwright Chromium, and verify the engine test suite.
- **Profile**: Check whether `<skill>/profile.json` exists.
  - When present, read `author` and `email` directly as the default footer (keep blank values as-is when the user chose anonymous footers).
  - When missing (first run), read `git config user.name` and `git config user.email` as candidate values, then ask the user once to pick: use those Git values, supply custom `author` / `email`, or leave the footer anonymous (`{"author": "", "email": ""}`). Save the chosen JSON to `<skill>/profile.json` before continuing.

Done when: `<skill>/engine/node_modules` is ready and `<skill>/profile.json` exists.

## 1. Set up the document folder

Create `<skill>/docs/<slug>/` (lowercase ASCII, hyphens) with `assets/`. Extract every unique image from the source (including embedded base64 images) into `assets/`, and save long Mermaid sources as `assets/<name>.mmd`.

Done when: every unique image and diagram in the source has a dedicated file in `assets/` or an inline Mermaid source waiting for it.

## 2. Inventory the source

Read the whole source. List every block in order: headings, paragraphs, lists, tables (with row counts), callouts, diagrams, images, open questions, and links. Separate semantic markers (status tags, source citations) from visual decoration (emoji, colour badges, "点击放大" hints) that will become structural components or be dropped.

Done when: the numbered inventory accounts for every source block, ready for step 5 coverage checks.

## 3. Map blocks to components

Read [references/components.md](references/components.md), then write `document.json` and `content.json`. Apply readability rules in priority order:

1. **Reader's task first.** Order sections by what the reader needs to act: background → scope → decisions/risks → flows → states → acceptance (preserve source order when it already serves this sequence).
2. **Original wording.** Regroup content while keeping source sentences verbatim; edit only to strip visual decoration (emoji, "⚠️", "点击放大") or split run-ons into clean list items.
3. **Match content to native components.** Shared-attribute comparisons → `table`; parallel items → list; single caution → `callout`; quoted PRD/chat text → `quote`; secondary detail → `disclosure`; compact key-value summary → `grid` (`bento`, uniform grey cells); **multi-screen page & state specs** → `filter-group` wrapping one `spec-card` per screen (normal states on white `default`, edge/exception states on `soft` grey; attach `spec-card.media` **only** when the source provides a dedicated single-screen image, omitting `media` for overview-only or text-only specs and placing overview images in `figure`).
4. **Quiet emphasis.** Build hierarchy from headings, spacing, and grey surfaces; express pending decisions, conflicts, and risks via wording, table columns, and section placement (keep prose monochrome; reserve colour for `qv` diagrams).
5. **Diagrams and screenshots.** Map branching flows (`flowchart`, `stateDiagram-v2`, `sequenceDiagram`) and phased Roadmaps/Milestones (`timeline`, or `gantt` when calendar dates exist) to `diagram` with single-line plain-text node labels (reserve `steps` for lightweight plain-text phase strips ≤ 6 items). Map screenshots to `figure` (`row` for ordered screen sequences, `grid` for side-by-side comparisons, `single` for one image).

Done when: every inventory item maps to a valid component, every `spec-card.media` references an actual single-screen image from the source, and `document.json` contains `id`, `title`, `metadata` (version, status, date, source), `groups` (when there are 6+ sections), and `footer` (`author` and `email` populated from `<skill>/profile.json` unless overridden for this document, plus `date`).

## 4. Build

```bash
node <skill>/engine/build.cjs <skill>/docs/<slug>/document.json
```

First build with `diagram` nodes launches Chromium and caches snapshots in `.cache/diagrams/`; run the build outside the sandbox whenever sandbox restrictions block Chromium. If the build errors on `<br/>` or `未能增强绘制`, rewrite the Mermaid node labels as single-line plain text.

Done when: the build exits 0 and prints the output HTML path and file size.

## 5. Verify

Run both verification scripts (run `inspect.cjs` outside the sandbox):

```bash
node <skill>/engine/scripts/coverage.cjs <source> <output.html>
```

```bash
node <skill>/engine/scripts/inspect.cjs <output.html> <scratchpad>/shots
```

- **Coverage**: restore every unexplained missing sentence, or pass intentional structural drops (visual decoration, duplicated preview text) with `--ignore` and rerun until the missing list is empty.
- **Screenshots**: inspect the per-section shots first, then full-page light/dark, mobile, and both lightbox views. Verify clear top-down hierarchy and spacing; `qv`-styled diagrams with legible labels and full `qv` styling; `filter-group` segmented Tabs and `spec-card` white/`soft` layering (with optional `media` rendered cleanly only when present); desktop tables fitting cleanly; dark-theme contrast; working lightboxes; 0 script errors and 0 external requests.

Done when: `coverage.cjs` reports 0 unexplained omissions, `inspect.cjs` reports 0 script errors and 0 external requests, and every inspected screenshot passes.

## 6. Deliver

Report the output file path and size, what was regrouped or intentionally dropped and why, and open questions found in the source. Note that the HTML opens offline as-is; offer publishing options only if the user asks.
