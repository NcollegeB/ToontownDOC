# 3. Make the Smallest Working Change

> **Status: Planned** — This placeholder reserves the chapter's scope and learning outcome. The complete explanation, examples, guided exercise, and checklist will be added later.

**Prerequisite:** Trace Before You Edit.

## Purpose

---

Implement the narrowest reversible version of the feature through an existing client lifecycle hook, without introducing a new DC field or changing authoritative state.

## Planned topics

---

- Choosing an existing extension point instead of creating a parallel system
- Keeping the first edit local, reversible, and easy to inspect
- Matching nearby naming, ownership, and cleanup conventions
- Avoiding network and persistence changes until the feature actually requires them

## Planned exercise

---

Implement the smallest version of the scoped feature, then explain why its file, class, and lifecycle method are the correct owners.

[← Trace Before You Edit](02-trace-before-you-edit.md) · [Continue to Verify the Whole Lifecycle →](04-verify-the-whole-lifecycle.md)
