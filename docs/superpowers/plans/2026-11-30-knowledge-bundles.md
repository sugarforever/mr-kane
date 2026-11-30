# Knowledge Bundles Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Let learners choose AoPS Volume 1, AoPS Volume 2, or IrMO Number Theory and study conversationally with adaptive-knowledge-tutor.

**Architecture:** Store separate, self-describing knowledge packages under `knowledge/`, preserving original skill sources. Discover package manifests server-side, persist the selected bundle on each study session, and supply the adaptive tutor with the selected package index and bounded retrieval tools. Extend the existing Math UI with a bundle picker and selected-bundle context.

**Tech Stack:** Svelte 5, SvelteKit, TypeScript, Zod, Pi durable sessions, Vitest.

**Spec:** User request in this conversation; requirements captured below.

## Global Constraints

- Keep original material in skills intact.
- Exactly three initial packages: AoPS Volume 1, AoPS Volume 2, IrMO Number Theory.
- Packages are discoverable by skills, independently of the UI.
- Use adaptive-knowledge-tutor for selected-package conversations.
- Preserve existing conversations, lesson plans, and uncommitted workspace changes.
- IrMO package must distinguish its local editorial guide from external Project PEN content.

## Review Focus

- Unknown package IDs must be rejected before conversation creation.
- Selecting another package starts a separate conversation; existing transcript scope cannot silently change.
- Reload and turn retries retain the original selected package.
- Package reads reject traversal and content outside the selected package.
- Legacy sessions and bound AoPS lessons continue working without a bundle ID.

### Task 1: Discoverable knowledge packages

**Files:** Create `knowledge/README.md`, `knowledge/*/package.json`, package indexes and copied source content; create `src/lib/knowledge.ts`, `src/lib/server/math/knowledge.ts`, `tests/knowledge-bundles.test.ts`; add `skills/adaptive-knowledge-tutor/` from the installed skill, preserving its instructions and references.

**Interfaces:** Public bundle metadata: id, title, description, scope. Server functions listKnowledgeBundles(), getKnowledgeBundle(id), readKnowledgePassage(bundleId, relativePath). Agent discovery/read tools use these same interfaces.

- [x] Write tests for exactly three bundles, independent volume contents, original source parity, valid index links, truthful IrMO scope, unknown IDs and traversal rejection.
- [x] Run focused tests and confirm expected failures.
- [x] Copy AoPS volume directories with assets into separate packages. Copy the local IrMO guide with self-contained links and include the number theory teaching map as editorial material. Do not represent external resources as locally available full text.
- [x] Implement manifest discovery and bounded passage reads. Document package format and discovery in knowledge/README.md and the repository tutor integration reference.
- [x] Run focused tests and confirm passing.

### Task 2: Bundle-bound adaptive conversations

**Files:** Modify `src/lib/learning.ts`, `src/lib/server/learning/study.ts`, `src/lib/server/math/study.ts`, `src/lib/server/math/agent.ts`, `src/lib/server/math/library.ts`, `src/routes/api/math/sessions/+server.ts`; add integration tests in `tests/knowledge-study.test.ts`.

**Interfaces:** Optional immutable knowledgeBundleId on study session and summary; createMathSession supports validated bundle selection. Preserve existing no-argument calls. Bundle retrieval exposes catalog and bounded reads; selected session context is included on every turn and retry.

- [x] Write failing tests for session creation, invalid IDs, reload, retries, source scope and legacy compatibility.
- [x] Validate selection before persistence and propagate it through session summaries and turn context.
- [x] Load adaptive-knowledge-tutor instructions for bundle study. Give the agent the selected index, retrieval tools and source attribution rules. Scope bundle teaching to selected content, while preserving legacy lesson behavior.
- [x] Confirm focused integration tests pass.

### Task 3: Bundle picker and conversational entry

**Files:** Create `src/lib/components/KnowledgeBundlePicker.svelte`; modify `src/routes/math/+page.server.ts` and `src/routes/math/+page.svelte`; add UI coverage using the repository's existing testing patterns.

**Interfaces:** Picker receives public bundle metadata and emits selected bundle ID. Start action creates a bound session and submits a short request to begin adaptive study. Selected bundle remains visible in the chat header and conversation navigation.

- [x] Cover choosing each package, starting chat, failed creation, refresh and switching to another package without altering the current conversation.
- [x] Build accessible responsive cards showing title, scope and a clear study action. Offer one optional learning-goal field; do not require a questionnaire before teaching.
- [x] Wire selection to session creation and the existing streaming chat. Keep errors actionable and preserve user input for retry.
- [x] Run `npm test`, `npm run check`, and `npm run build`. Inspect desktop and mobile picker/chat states and report any provider-dependent validation limits.
