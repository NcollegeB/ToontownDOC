# Toontown Development

> **Status: Planned** — The curriculum and navigation are in place. Full explanations, code examples, exercises, and checklists will be written chapter by chapter.

This is the applied development track for Open Toontown-style projects. It turns the foundations from Getting Started, Panda3D in Practice, and Server and Networking into repeatable feature-development workflows.

The examples will use Open Toontown where a concrete repository layout is helpful, but the goal is to teach ownership, data flow, lifecycle, authority, and verification skills that transfer to other Toontown projects.

**Prerequisite:** Complete Getting Started first. Each section below lists any additional knowledge it expects.

**Recommended learning route:** Complete Sections 1 and 2, study the separate [Server and Networking](../server-and-networking/index.md) theory track, and then return for Sections 3 and 4. This lets you build a small feature early without attempting authoritative or protocol changes before learning the underlying architecture.

## Common Files and Code Map

---

Use the [Common Files and Code Map](common-files.md) to answer questions such as “Where are battle AI scripts?”, “Which files control walking?”, “Where is rendering configured?”, and “What belongs to the shop cluster?” The map groups client, AI, UberDOG, DC, shared-data, and resource files by feature so you can identify the owning layer before editing.

## Section 1: Adding Your First Feature

---

Start with a deliberately small feature and learn the complete development loop before adding networking complexity.

1. [Scope Your First Feature](adding-your-first-feature/01-scope-your-first-feature.md)
2. [Trace Before You Edit](adding-your-first-feature/02-trace-before-you-edit.md)
3. [Make the Smallest Working Change](adding-your-first-feature/03-make-the-smallest-working-change.md)
4. [Verify the Whole Lifecycle](adding-your-first-feature/04-verify-the-whole-lifecycle.md)

[Open Section 1 →](adding-your-first-feature/index.md)

## Section 2: Client-Side Development

---

Learn how the launcher, client repository, distributed objects, interfaces, configuration, and presentation state fit together.

1. [Startup and Runtime Ownership](client-side-development/01-startup-and-runtime-ownership.md)
2. [Input, UI, and Presentation](client-side-development/02-input-ui-and-presentation.md)
3. [Client Distributed-Object Changes](client-side-development/03-client-distributed-object-changes.md)
4. [Client Configuration, Logs, and Restarts](client-side-development/04-client-configuration-logs-and-restarts.md)
5. [Project: Complete a Client Feature](client-side-development/05-project-complete-client-feature.md)

[Open Section 2 →](client-side-development/index.md)

## Section 3: Server-Side Development

---

Apply server and networking concepts to authoritative gameplay rules, validation, configuration, state, and safe restart decisions.

1. [Choose the Authoritative Owner](server-side-development/01-choose-the-authoritative-owner.md)
2. [Change an Existing AI Rule](server-side-development/02-change-an-existing-ai-rule.md)
3. [Server Configuration and Validation](server-side-development/03-server-configuration-and-validation.md)
4. [Test State, Failures, and Restarts](server-side-development/04-test-state-failures-and-restarts.md)
5. [Project: Build a Server-Controlled Rule](server-side-development/05-project-server-controlled-rule.md)

[Open Section 3 →](server-side-development/index.md)

## Section 4: Building a Complete Networked Feature

---

Combine client presentation and server authority by designing a network contract, pairing distributed classes, validating requests, and testing more than one client.

1. [Design the Flow and Network Contract](complete-networked-feature/01-design-flow-and-network-contract.md)
2. [Extend DC and Paired Classes](complete-networked-feature/02-extend-dc-and-paired-classes.md)
3. [Implement Request, Validate, Broadcast](complete-networked-feature/03-implement-request-validate-broadcast.md)
4. [Test Multiple Clients and Lifecycle](complete-networked-feature/04-test-multiple-clients-and-lifecycle.md)
5. [Project: Build an End-to-End Networked Feature](complete-networked-feature/05-project-end-to-end-networked-feature.md)

[Open Section 4 →](complete-networked-feature/index.md)

## Planned outcome

---

Move from an idea to a verified networked feature while being able to explain which layer owns every file, decision, state change, and cleanup step.

[← Panda3D in Practice](../panda3d-in-practice/index.md) · [Continue to Section 1 →](adding-your-first-feature/index.md)
