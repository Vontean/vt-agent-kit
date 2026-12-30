---
name: vt-prd-organize
description: Organize scattered requirement material (PRD, group chats, emails, meeting notes, screenshots) into an interaction designer's brief (brief.md) and a ready-to-send question list (questions.md). Use when the user pastes or links raw requirement sources and asks to 整理 / 梳理 / 汇总需求 before design starts.
disable-model-invocation: true
---

# VT PRD Organize

Turn scattered requirement material into one **designer's brief**: what to build, what is settled, what conflicts, and what to ask. This skill owns requirement content; hand the finished `brief.md` to `vt-doc-visualize` when web rendering is needed.

`<skill>` below is this skill's base directory. Structure and markup rules live in [references/brief-template.md](references/brief-template.md) — read it before step 3.

Three rules run through every step:

- **Provenance.** End every factual statement with a source tag `〔S2 11/25 Frank〕`. Mark unsourced conclusions `【推断】` with explicit reasoning, or drop them.
- **Status.** Prefix conclusions with `【已定】`, `【待定】`, or `【推断】`, stating explicit reasoning for every `【推断】` so it stays visibly distinct from sourced facts.
- **Surface conflicts.** When sources disagree, record each side's wording and a `【推断】` suggestion, leaving the decision to the user and PM.

## 1. Collect the inputs

Create `<skill>/docs/<slug>/` (requirement ID in lowercase, e.g. `spbu-103`) with `inputs/` and `assets/`. Save each pasted block as its own file in `inputs/` (`01-prd.md`, `02-teams-1117-1126.md`, `03-mail-1120.md` …), keeping the raw text unedited. Copy attachments and images into `assets/`. Links: read them with the tools available (Notion, Jira, web fetch); when a link is unreachable, ask the user to paste its content.

Done when: every piece of material the user provided exists as a file under `inputs/` or `assets/`.

## 2. Build the ledger

Assign source IDs `S1, S2 …` with type, title, date range, and author or version. Read every source in full and write `ledger.md`: one line per requirement-bearing statement — what it says, source ID, date, speaker. When a later statement explicitly changes an earlier one, keep both lines and note the change; when they merely differ, mark the pair as a conflict.

Done when: every source has an ID and every requirement-bearing sentence in it has a ledger line.

## 3. Write the brief

Write `brief.md` from the ledger, following [references/brief-template.md](references/brief-template.md) cleanly. Always include required sections (writing `暂无` and why when empty); include optional sections only when the ledger has content for them, closing up section numbers when any optional section is omitted.

- **Conflicts first.** Every ledger conflict becomes a row in 待决策与冲突 with each side's wording, the pages it affects, a suggestion marked `【推断】`, and who decides.
- **Exhaustive page states.** Check default, empty, loading, error, disabled, and offline / device-abnormal states for each page in scope, keeping every applicable state.
- **Gaps become questions.** Anything a designer needs that the ledger leaves unsettled — undefined copy, missing state behaviour, unclear defaults — goes into 待问清单 with the page or decision it blocks.
- **Suggestions stop at direction.** Recommend which way to go and what needs definition; leave detailed interaction design to the design phase that follows.

Done when: every ledger line is reflected in the brief, and every `【待定】` item appears in 待决策与冲突 or 待问清单.

## 4. Write the question list

Write `questions.md` as a message the user can paste into the team chat: grouped by person (@PM, @研发 …), numbered, one concrete question per line followed by why it matters (`影响：Storage Location 页容量区`). Match the language of the source chat.

Done when: every item in the brief's 待问清单 appears once in `questions.md`.

## 5. Check

```bash
python3 <skill>/scripts/check_brief.py <skill>/docs/<slug>/brief.md
```

Fix every error and rerun until it reports 0 errors. Then reread the brief once as the designer: verify every `【推断】` states its basis, every settled conclusion is `【已定】`, and every `【已定】` item has an explicit source.

Done when: `check_brief.py` reports 0 errors and the designer reread passes every status check.

## 6. Deliver

Report the paths of `brief.md` and `questions.md`, the count of sources, conflicts, and open questions, and the conflicts most likely to block design. Offer to render `brief.md` with `vt-doc-visualize` when the user wants a shareable web page.
