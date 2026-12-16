---
name: 02-generate-user-stories
description: 'Write well-formed user stories from a feature request, meeting transcript, discussion notes, or Business Requirements Document, following INVEST principles, with one story per impacted service (frontend or backend) grouped by feature. Saves each story as NN-slug.md in the project stories folder (proposed docs/{project}/stories/). Use when creating, reviewing, or splitting user stories/requirements before implementation planning.'
---

# User Story

Turn a feature idea, meeting transcript, or discussion into one or more well-formed user stories that a planner can turn into an implementation plan.

## When to Use

- A feature request, bug report, or discussion needs to be turned into a story before planning/implementation starts.
- A raw meeting transcript needs to be mined for distinct pieces of user-facing value.
- An approved Business Requirements Document (BRD) needs to be converted into traceable stories.
- An existing story needs review or splitting because it's too large or spans more than one service.

## Story Format

Each story is a single Markdown file using the [story template](./assets/story-template.md):

```markdown
# User Story: [Number] - [Brief Title Describing the Goal]

**As a** [type of user/role],
**I want** [to perform an action or achieve a goal],
**so that** [I gain a specific benefit or value].

**Source requirement(s):** [BR-0NN, ... from the source BRD, or "derived from discussion — no BRD"]
**Service:** [the one deployable unit this story changes, e.g. web-portal (frontend) or order-service (backend)]
**Feature:** [FEAT-NN - feature name shared by every story in the same cross-service group]
**Depends on:** [story numbers whose API contract this story consumes, or "None"]

## Acceptance Criteria

- [Criterion 1]
- [Criterion 2]

## Notes (Optional)

- [Context, constraints, or open questions]
```

## INVEST Checklist

Every story must satisfy all six before it's considered done:

- **Independent** — self-contained; avoid coupling unrelated concepts into one story.
- **Negotiable** — captures intent, not a rigid contract; details can be refined later.
- **Valuable** — delivers tangible value to an end-user, stakeholder, or the system (e.g. security, performance). The "so that" clause must be concrete, not filler.
- **Estimable** — clear enough that a team could reasonably size the effort.
- **Small** — completable within a single iteration; split epics into multiple stories rather than writing one large story.
- **Testable** — has explicit or clearly implied acceptance criteria that can be verified.

## Service Slicing (critical)

- **One story per service.** Each story changes exactly one deployable unit — a frontend app or a backend service — named in **Service**. A capability that spans several units becomes a feature group: one story per unit, all sharing the same **Feature** ID.
- **Slice by behavior inside a service, not by internal layer.** A backend story delivers a working, tested API behavior; a frontend story delivers a working screen or flow. "Create the orders table" or "Add the repository class" are tasks, not stories.
- **Value still traces to the user.** Frontend stories use the end-user role. Backend stories name the consumer and the user outcome it enables — e.g. "**As the** checkout web app, **I want** an endpoint that reserves stock for a basket, **so that** customers are not charged for out-of-stock items."
- **The provider owns the contract.** The backend story defines the API contract it exposes (endpoints, request/response fields, error cases) in its acceptance criteria, adopting any API spec or TMF template from context rather than inventing one. Consumer stories reference the provider story under **Depends on** and never redefine the contract.
- **One story proves the journey.** In each feature group, the consumer story closest to the user carries an end-to-end acceptance criterion that exercises the full flow across services once its dependencies are delivered.
- **Number providers before consumers** within a feature group.

## Procedure

1. If neither a feature request/discussion nor a BRD is supplied, ask the user what to generate stories from.
2. If a BRD is attached or supplied, treat it as the primary source of truth. Derive scope from its End-to-End Primary Journey / Primary Journey Requirements, numbered Business Requirements (`BR-0NN`), and MoSCoW Must Have list. Use any feature discussion or transcript only as supporting context; do not re-derive or expand BRD scope from it.
3. Identify distinct pieces of end-user-facing functionality or value. Ignore conversational filler and administrative details unless they inform a requirement. With a BRD, draft stories for Must Have requirements first; do not draft Should Have or Could Have requirements yet.
4. Use explicitly mentioned user roles; otherwise infer a logical role (e.g. "user," "administrator," "guest"). With a BRD, use the exact actor role names it defines.
5. Draft each story against the format above. With a BRD, map each story to the exact `BR-0NN` requirement ID(s) it satisfies. A story may map to multiple requirements, and a requirement requiring multiple stories must be listed on each. Seed acceptance criteria from relevant BRD Acceptance Criteria (including Given/When/Then examples), `BRULE-0NN` business rules, and `E-00N` exception scenarios rather than inventing criteria independently. Without a BRD, set Source requirement(s) to `derived from discussion — no BRD` and derive acceptance criteria from the supplied context.
6. Split each capability into one story per service using the Impacted services list in the project context index (`docs/{project}/context/README.md`). Without that list, identify the units from the request and the repositories, and ask the user if it is unclear. Give each feature group a `FEAT-NN` ID and set **Depends on** from provider to consumer. Check coverage: every impacted service has at least one story; report any service you cannot cover and why.
7. Validate every story against the INVEST checklist and the service-slicing rules; split stories that touch more than one service and merge stories split by internal layer. For **Independent**, a dependency on another story's API contract is allowed; any other coupling is not.
8. Resolve the stories folder: use the folder passed by the caller (e.g. `gen-e2-start`). Otherwise ask the user, proposing `docs/{project}/stories/` with `{project}` a short kebab-case name for the work, and listing existing `docs/*/stories/` folders as alternatives. Paths are relative to the workspace root, never inside a service folder. Determine the next sequential number from existing files in that folder (numbering continues within the project, it does not restart per feature).
9. Save each story as `NN-kebab-case-title.md` in that folder (two-digit-minimum sequential prefix, e.g. `01-search-products-by-name.md`).
10. Report the file(s) created, a one-line summary, source requirement mapping, service, feature and dependencies for each story, a service coverage summary, and anything that did not clearly map to a valid story. With a BRD, include a short "Candidate follow-up stories" line for any Should Have or Could Have requirements not drafted.
