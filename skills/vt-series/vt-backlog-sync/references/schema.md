# VT Backlog Sync - Field Reference

Structural reference for the two Notion databases and the Jira query. Runtime data (IDs, templates, mappings, defaults) lives in [data/store.json](../data/store.json) and grows as the user confirms mappings.

## Projects database fields

| Property | Type | Use |
|---|---|---|
| Project | title | Jira fix version name (unique) |
| Version Link | url | Jira version URL |
| Product | select | From store.json prefix mapping; ask if missing |
| Type | select | `常规版本` |
| Assigned | person | Current Notion user |
| Stage | status | `项目进行中` |
| Date | date | Sync date |

## Backlog database fields

| Property | Type | Use |
|---|---|---|
| Requirement | title | `【KEY】Summary` |
| JIRA | url | Issue URL |
| Project | relation | Project row URL |
| Owner | person | Current Notion user |
| Status | status | `store.json > defaults.status` unless prompt overrides |
| Module | multi_select | From store.json prefix mapping; ask if missing |
| Note | text | Leave unchanged on update |
| UX | url | Leave unchanged on update |
| Date | date | Sync date |

## Jira MCP

Query: `assignee = currentUser() AND fixVersion = "<version>"`

Fields to request: `key`, `summary`, `status`, `type`, `project`, `assignee`, `fixVersions`, `description`, `priority`.

Use `fields.status.name` (e.g. New, In Progress, Done) only for reporting or if the user asks; do not use it as the Backlog `Status` default.

## Notion create/update

- create_pages: `parent.data_source_id` from store.json, `template_id` from store.json. Do not pass `content` when using template_id (template supplies content).
- update_page: min property deltas only; never touch Note/UX unless user explicitly asks.
- Do not modify database schema, relations, or templates.
