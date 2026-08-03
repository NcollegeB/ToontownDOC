# 4. Test Multiple Clients and Lifecycle

> **Status: Planned** — This placeholder reserves the chapter's scope and learning outcome. The complete explanation, examples, guided exercise, and checklist will be added later.

**Prerequisite:** Implement Request, Validate, Broadcast.

## Purpose

---

Prove that the feature remains consistent for more than the requesting client and across visibility changes, late arrival, invalid input, cleanup, reconnects, and restarts.

## Planned topics

---

- Requester, observer, and late-joining client expectations
- Interest entry and exit, object disable, and deletion
- Duplicate, stale, invalid, and out-of-order requests
- Reconnect, process restart, persistence, and client-server version mismatch

## Planned exercise

---

Run or design a two-client test matrix with a late joiner, interest change, invalid request, disconnect, reconnect, and restart; record expected state at every participant.

[← Implement Request, Validate, Broadcast](03-implement-request-validate-broadcast.md) · [Continue to Project: Build an End-to-End Networked Feature →](05-project-end-to-end-networked-feature.md)
