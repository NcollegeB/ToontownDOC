# Server and Networking

> **Status: Planned** — The section structure is ready, but its full lessons, examples, and checklists have not been written yet.

This section develops a deeper understanding of Astron, AI, UberDOG, distributed objects, authority, and persistence.

**Prerequisite:** Getting Started, especially the architecture, distributed-object, and local Open Toontown chapters.

**Suggested course position:** After Toontown Development Sections 1 and 2, and before its applied server-side and complete networked-feature sections.

## Planned chapters

---

1. [Server Processes and Startup Order](01-server-processes.md) — Review the running server processes at a deeper level and explain their dependencies.
2. [The Message Director, Channels, and Routing](02-message-director-and-channels.md) — Explain how Astron routes datagrams without deciding gameplay outcomes.
3. [ClientAgent and the Client Boundary](03-clientagent.md) — Describe the gateway between an untrusted game client and the internal cluster.
4. [DC Fields, Keywords, and Network Contracts](04-dc-fields-and-keywords.md) — Read real DC declarations and explain how their field keywords affect communication.
5. [doIds, Zones, Locations, and Interests](05-zones-and-interests.md) — Separate the identifiers and visibility concepts used by distributed objects.
6. [AI Repositories and AI Objects](06-ai-repositories-and-objects.md) — Explain how a district owns authoritative world objects and gameplay logic.
7. [UberDOG Services](07-uberdog-services.md) — Identify services whose responsibility spans districts or belongs outside one district world.
8. [State Server, Persistence, and Databases](08-state-and-persistence.md) — Separate live distributed state from data that must survive process restarts.
9. [Validate Client Requests Securely](09-request-validation.md) — Design request handling that treats the client as an untrusted requester rather than an authority.
10. [Project: Trace an Existing Networked Feature](10-networked-feature-project.md) — Combine the section's concepts by explaining a real feature without changing its protocol.

## Planned outcome

---

Trace a networked action across the cluster and explain which component validates, routes, stores, and presents it.

[← Section 2: Client-Side Development](../toontown-development/client-side-development/index.md) · [Continue to Server Processes and Startup Order →](01-server-processes.md)
