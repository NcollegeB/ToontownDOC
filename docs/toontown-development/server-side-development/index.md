# Section 3: Server-Side Development

> **Status: Planned** — This section outline is complete, but its full explanations, examples, and exercises have not been written yet.

This is the applied server workflow. The separate Server and Networking track explains the architecture and terminology; this section uses that knowledge to change real authoritative behavior safely.

**Prerequisite:** Sections 1 and 2 plus the relevant [Server and Networking](../../server-and-networking/index.md) theory chapters.

## Planned chapters

---

1. [Choose the Authoritative Owner](01-choose-the-authoritative-owner.md) — Decide whether a rule belongs to an AI object, UberDOG service, configuration layer, or persistence system.
2. [Change an Existing AI Rule](02-change-an-existing-ai-rule.md) — Modify authoritative behavior through an existing network contract.
3. [Server Configuration and Validation](03-server-configuration-and-validation.md) — Parse configuration safely and reject invalid or untrusted requests.
4. [Test State, Failures, and Restarts](04-test-state-failures-and-restarts.md) — Verify failure paths, reconnect behavior, state lifetime, and restart scope.
5. [Project: Build a Server-Controlled Rule](05-project-server-controlled-rule.md) — Complete a focused authoritative feature without changing the DC schema.

## Planned outcome

---

Make and verify a server-owned gameplay change while being able to defend the ownership, trust boundary, state lifetime, and restart decisions.

[← Section 2](../client-side-development/index.md) · [Continue to Choose the Authoritative Owner →](01-choose-the-authoritative-owner.md)
