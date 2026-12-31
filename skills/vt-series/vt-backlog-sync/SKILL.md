---
name: vt-backlog-sync
description: "One-way Jira-to-Notion backlog sync for a specified Jira fix version. Explicitly invoked as $vt-backlog-sync."
---

# VT Backlog Sync

Sync Jira issues assigned to the current user into the Notion tracker configured in `data/store.json`. For one user-specified Jira fix version, find the user's issues, then create or update project and backlog items in Notion.

## Entry gate

On every invocation, first check whether installation is complete by reading `data/store.json`. If absent, copy `data/store.example.json` to `data/store.json` and run Installation. The local file is ignored by Git and must not be committed:

- **Installation required** when `jira_username`, `notion_page_url`, `template_names`, `db_names` are missing/null, or when `databases.projects` or `databases.backlog` lack a `url`, `data_source`, or `template_id`.
- **Installation complete** when all three database records (projects, backlog, and the third database) have `url`, `data_source`, and `template_id`, plus `jira_username` / `notion_page_url` set. Proceed directly to sync Steps.
- **Incomplete install**: if any field above is missing, run Installation before sync, regardless of whether sync args were given.

Once installation completes, keep the flow: Entry gate → installation steps (when needed) → sync Steps.

## Installation

Run this once before first sync. Ask the user for:

1. **Jira username** — the Jira account email/username used for `assignee = currentUser().
2. **Notion tracker URL** — the page containing the three databases. Ask for their names (`db_names.projects`, `db_names.backlog`, `db_names.weekly_report`) and the project and backlog template names (`template_names.projects`, `template_names.backlog`).

Then:

1. Verify **Notion plugin/MCP** availability by calling Notion `fetch self`. If unavailable, tell the user to install/enable it and stop.
2. Verify **Atlassian Jira MCP** availability by calling Jira search with `assignee = currentUser() AND project = <known>`. If unavailable, tell the user to install/enable it and stop.
3. Fetch the tracker page at `store.json > notion_page_url`; find the three databases (`db_names.projects`, `db_names.backlog`, `db_names.weekly_report`). For each, fetch the database to discover its `data source ID` and `template IDs` (`store.json > template_names.projects` and `store.json > template_names.backlog`).
4. Write the supplied names and all discovered values into `data/store.json`, overwriting with the real installation values. Keep this file local.
5. Friendly note: for the sync to be useful, ask the product owner to keep assigning requirements to you in Jira.

Completion criterion: store.json contains `jira_username`, `notion_page_url`, all 3 database URLs/data source IDs, and both template IDs. Stop and report if any MCP is missing.

## Scope

- Jira side: issues matching a user-specified fix version, assigned to the invoking user.
- Notion side: `store.json > db_names.projects` (one project per version) and `store.json > db_names.backlog` (one item per Jira issue).
- One-way Jira → Notion. Creates or updates items; never deletes or archives Notion content.

## Inputs

The sync invocation must supply the Jira fix version. The user may optionally supply:

1. `status` — explicit Notion status override for this run (e.g. 用户研究, 需求设计).
2. `product` and `module` mappings for ambiguous Jira keys.

Preconfigured mappings live in [data/store.json](data/store.json). Request from the user when missing.

## Steps

### 1. Query Jira

Use Jira MCP search: `assignee = currentUser() AND fixVersion = "<version>"`.

- Return fields: `key`, `summary`, `status`, `type`, `project`, `assignee`, `fixVersions`, `description`, `priority`.
- Completion criterion: all issues assigned to the user for that version are returned, no pagination truncation.

### 2. Read Notion state

Fetch `store.json > db_names.projects` and `store.json > db_names.backlog` (data source IDs in data/store.json). Query existing rows to distinguish create from update.

- Projects: match by project name `<fix version>` (or existing Version Link).
- Backlog: match by Jira issue key in `JIRA` property.

Completion criterion: existing project/backlog rows for this run are fully enumerated.

### 3. Resolve mappings

For each Jira issue, resolve `Product` (Projects) and `Module` (Backlog):

- Use data/store.json mapping first: Jira project prefix -> Product/Module.
- If a Jira key has no stored mapping, search the Notion `store.json > db_names.projects` database for the most likely matching module/option, then ask the user for confirmation with `request_user_input` (one question, mutually exclusive choices). Do not guess.
- Store the answer in data/store.json so future runs reuse it.

Completion criterion: every issue has a Product and Module resolved, or the user explicitly declined mapping for one.

### 4. Reconcile projects

Ensure one `store.json > db_names.projects` row per Jira fix version:

- If missing: create with template from `store.json > template_names.projects` (ID in data/store.json), set `Project` = version name, `Version Link` = Jira version URL, `Product`, `Type` = `常规版本`, `Assigned` = current user, `Stage` = `项目进行中`, `Date` = today.
- If present: fill missing `Version Link` / `Assigned` only; do not overwrite user-edited fields.

Completion criterion: exactly one project row per version, required fields populated.

### 5. Reconcile backlog items

For each Jira issue:

- If no Backlog row exists: create with template from `store.json > template_names.backlog`, set `Requirement` = `【KEY】Summary`, `JIRA` = issue URL, `Project` = project row link, `Owner` = current user, `Module`, `Status` = user-specified status or default `未开始`, `Date` = today.
- If exists: update only the fields explicitly named by the user or changed in Jira (Status when user specified it, JIRA URL, Project link). Keep manually entered Note/UX.

Completion criterion: every issue has exactly one Backlog row; no duplicates.

### 6. Report

Report compactly: created/updated projects, created/updated backlog items (key/title/status/action), and skipped items with reasons.

Completion criterion: every action accounted for; skips explicitly listed.

## Constraints

- `Status` defaults to `未开始` unless the invocation explicitly passes a status. Do not derive it from Jira status by default.
- Use existing templates; never build blank pages or new templates.
- Never change database schema, fields, or relation definitions.
- Never delete/archive pages. Create or update only.
- Never create a second Backlog row for an existing Jira key.
- When a mapping is unknown, search Notion options first, then confirm via `request_user_input`; never guess.

## References

- [data/store.json](data/store.json): installation values, database paths, template IDs, Jira prefix -> Product/Module mapping (grows over time).
