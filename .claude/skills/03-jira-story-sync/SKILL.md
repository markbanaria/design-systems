---
name: 03-jira-story-sync
description: 'Sync workspace user stories (docs/stories/NN-slug.md, including acceptance criteria and the implementation plan) with Jira in three modes: (1) all stories are new - create a parent Epic with the BRD attached and one child Story per file, writing the generated Jira keys back into the story files; (2) stories already exist in Jira - link a story file to a ticket and push its content; (3) pull/push the latest changes for linked stories, moving Jira status as plan items are checked. Each implementation-plan task becomes a sub-task labelled with its component (sdk, api). Use when asked to push, link, sync, publish, or update stories or implementation plans to or from Jira.'
---

# Jira Story Sync

Keeps `docs/stories/NN-slug.md` and Jira in step. The script is `scripts/jira_story_sync.py` (Python 3.9+, standard library only); `S` below means that path. Every write command is a **dry run unless `--apply` is passed**: always run it without `--apply` first, show the user the `WOULD` lines, and apply only after they agree.

## What goes where

| Local | Jira |
|---|---|
| Story file, everything after the `# ` title and the `**Jira:**` line (user story, acceptance criteria, notes, test cases **and the whole `## Implementation Plan`**) | Story `description` (converted Markdown ↔ ADF: headings, lists, tables, code and Mermaid blocks, bold/italic/code/links; `- [ ]`/`- [x]` lists become Jira task lists) |
| `**Jira:** [APPS-123](...)` line under the title | The ticket key. This is how a story file is linked; the file name is never changed |
| Each plan task `**N. Title:**` with its `- [ ]` subtasks | One **Sub-task** under the story: summary `[SDK] Title`, a task list of its subtasks, and **labels** (`aisdlc` plus `sdk` / `api`) |
| BRD (`docs/business_requirements_document.md`) | Attachment on the parent Epic (mode 1 only) |
| `docs/stories/.jira-sync-state.json` | Last-synced hashes and the task → sub-task key map. Commit it |
| `docs/stories/.jira-sync.json` (optional) | Overrides for the defaults below |

Labels come from `labelRules` in the config, checked against the task title, then its phase name, case-insensitive on whole words. Defaults: `sdk` ← `SDK`, `ipf-client`; `api` ← `API`, `MSTA`. A task that matches no rule is created without a label and reported; add a rule rather than editing Jira by hand.

**Always-on label:** every command (`new`, `link`, `sync`) also ensures the label `aisdlc` (config `alwaysLabels`, default `["aisdlc"]`) on the Epic (`new`), each Story and each sub-task, so Gen-e2 work is countable in Jira. It is only ever added, never removed, existing labels are kept, and an issue that already has it is left alone. Set `"alwaysLabels": []` in `.jira-sync.json` to turn it off.

## Setup

1. Credentials in a git-ignored `.env` at the repo root: `ATLASSIAN_TOKEN=<API token>`. Optional: `ATLASSIAN_EMAIL` (default `git config user.email`) and `ATLASSIAN_URL` (default the `site` in config, `https://singtel-jira.atlassian.net`). Never print or ask for the token in chat.
2. `python3 S doctor` confirms the login and prints each issue type's real status names. Defaults assume project `APPS`; override `project` in the config for another project.

## Mode 1 - all stories are new

Creates a parent Epic, attaches the BRD, creates one Story per file under it, writes each generated key into its story file, then creates the sub-tasks.

```bash
python3 S new --epic-summary "Display of 10Gbps Home+ Priority"        # dry run
python3 S new --epic-summary "..." --apply
```

Options: `--attach <file>` (default the BRD; its `# ` title is the Epic summary if `--epic-summary` is omitted), `--stories 01,02` (default all), `--epic-description`. It refuses if any selected story is already linked; use mode 2 or 3 for those.

## Mode 2 - story already in Jira

Links a story file to an existing ticket (writes the key into the file) and pushes the content to that ticket. Existing sub-tasks with the same summary are adopted instead of duplicated.

```bash
python3 S link --map 01=APPS-8957                    # dry run
python3 S link --map 01=APPS-8957 --map 02=APPS-9001 --apply
```

The first push **overwrites the ticket description** (the dry run says so when it would replace existing text). The ticket summary is left alone unless `--sync-summary` is passed. Epics and sub-tasks cannot be link targets.

## Mode 3 - pull/push the latest

```bash
python3 S sync                       # all linked stories, dry run
python3 S sync --stories 01 --apply
python3 S sync --epic APPS-8897 --apply   # also create files for new child stories of the Epic
```

Per story, compared with the hashes stored at the last sync:

- only the file changed → push; only Jira changed → pull into the file; both changed → **conflict**, nothing is overwritten until `--prefer local` or `--prefer jira`.
- plan tasks are pushed (new task → new sub-task, changed task → updated sub-task); Jira sub-tasks with no matching task, and sub-tasks that are Done while plan items are unchecked, are only reported.
- pulled text is regenerated Markdown, so tables and spacing may be reformatted once.

## Status rules (checked plan items drive Jira)

Statuses are advanced only, never moved back, and Blocked/Cancelled issues are left alone. The script walks the workflow through intermediate statuses when needed (for example Story Open → In Progress → Review).

| Plan state | Sub-task (To Do / In Progress / Done) | Story (Open / In Progress / Review ...) |
|---|---|---|
| Some items of a task checked | → **In Progress** | → **In Progress** |
| All items of a task checked | stays **In Progress** | - |
| Every item of every task checked | stays In Progress | → **Review** |

The APPS Sub-task workflow has no Review status, which is why Review is applied to the Story. If a transition is not available the script reports it and leaves the status. Status names and order are configurable (`storyStatusOrder`, `subtaskStatusOrder`, ...) - run `python3 S statuses` and use the names it prints.

## Limits and safety

- Jira's description text limit is about 32,767 characters; the script stops before writing if the file exceeds `maxDescriptionChars` (32,000). Trim the plan or move detail to an attachment.
- Run `python3 S doctor` before the first apply in a new project; `new` creates real issues and is not undone by the script.
- After mode 1 or 2, stories carry their Jira key, so the `commit-message` skill can use it for the `[JIRA-ID]` tag.
- Tests: `cd scripts && python3 -m unittest test_jira_story_sync` (offline, fake Jira).
