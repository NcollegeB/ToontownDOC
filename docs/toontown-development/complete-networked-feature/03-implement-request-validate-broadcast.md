# 3. Implement Request, Validate, Broadcast

> **Status: Planned** — This placeholder reserves the chapter's scope and learning outcome. The complete explanation, examples, guided exercise, and checklist will be added later.

**Prerequisite:** Extend DC and Paired Classes.

## Purpose

---

Connect the end-to-end behavior without confusing a client's request with an accepted result: request intent, validate authoritatively, change server state, broadcast, and render.

## Planned topics

---

- Keeping request methods narrow and intention-based
- Looking up sender and authoritative context server-side
- Applying state changes only after all validation succeeds
- Broadcasting accepted state and rendering it idempotently on clients

## Planned exercise

---

Write pseudocode and a sequence trace for one valid request and one rejected request, showing exactly where authoritative state can and cannot change.

[← Extend DC and Paired Classes](02-extend-dc-and-paired-classes.md) · [Continue to Test Multiple Clients and Lifecycle →](04-test-multiple-clients-and-lifecycle.md)
