# Section 2: Client-Side Development

> **Status: Planned** — This section outline is complete, but its full explanations, examples, and exercises have not been written yet.

This section studies the running game client as a system: how it starts, who owns long-lived objects, how input becomes presentation, how client distributed objects enter and leave scope, and how configuration and logs support debugging.

**Prerequisite:** Section 1 and the core Panda3D in Practice chapters.

## Planned chapters

---

1. [Startup and Runtime Ownership](01-startup-and-runtime-ownership.md) — Follow startup into the client repository and identify who creates, owns, and deletes major components.
2. [Input, UI, and Presentation](02-input-ui-and-presentation.md) — Connect events and interfaces to local presentation while keeping server authority separate.
3. [Client Distributed-Object Changes](03-client-distributed-object-changes.md) — Place setup and cleanup in the correct distributed-object lifecycle methods.
4. [Client Configuration, Logs, and Restarts](04-client-configuration-logs-and-restarts.md) — Use PRC values and Notify output to understand behavior and restart only what changed.
5. [Project: Complete a Client Feature](05-project-complete-client-feature.md) — Build a configuration-controlled, lifecycle-safe feature without changing the network contract.

## Planned outcome

---

Trace, modify, debug, and verify a client feature while accurately separating presentation state from authoritative game state.

[← Section 1](../adding-your-first-feature/index.md) · [Continue to Startup and Runtime Ownership →](01-startup-and-runtime-ownership.md)
