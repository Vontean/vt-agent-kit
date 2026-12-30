---
name: vt-weekly-report
description: "Build a source-backed weekly report from a configured Notion tracker. Invoke explicitly as $vt-weekly-report."
disable-model-invocation: true
---

# VT Weekly Report

Produce weekly report updates for the current Notion user using the connected workspace. Never invent progress, decisions, dates, or blockers.

## Setup

Use the Notion MCP self call to identify the current user. Ask the user to identify the weekly report database and linked project and backlog databases, then inspect their schemas and map their properties to the roles in [references/notion-schema.md](references/notion-schema.md). If the mapping is ambiguous, ask before making changes. Use the actual workspace permissions and schema; do not assume example names or IDs.

## Evidence and report

Find report rows assigned to the user and examine their linked requirements and projects. Define the reporting week as Monday through Friday containing the invocation date. Include source updates within that week, using version history, modification dates and page content; distinguish requirement-level work from project-level work and avoid duplicates. Leave stale items unchanged or note that no progress was recorded.

For each row, write concise Chinese text for progress and next steps grounded in the evidence. Include a source version or issue identifier when available. Record blockers only when explicitly stated; do not infer them from missing updates. Match the existing database convention when there is no blocker.

Update only the report date, progress, next steps and explicit blockers on the user's report rows. Preserve status, hours, owner, relations and unrelated properties, and never modify the source project or backlog databases. Confirm each update and report any missing access or ambiguous mapping.
