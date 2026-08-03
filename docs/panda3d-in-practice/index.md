# Panda3D in Practice

> **Status: Planned** — The section structure is ready, but its full lessons, examples, and checklists have not been written yet.

This section deepens the Panda3D concepts introduced in Getting Started and turns them into reusable game-development skills.

**Prerequisite:** Comfort writing and reading Python functions and classes, plus the Getting Started section.

## Planned chapters

---

1. [The Panda3D Application Lifecycle](01-application-lifecycle.md) — Explain how a Panda3D application starts, runs, and shuts down around `ShowBase`.
2. [NodePath and the Scene Graph](02-scene-graph.md) — Develop a working mental model of Panda3D's parent-and-child scene hierarchy.
3. [Transforms and Coordinate Systems](03-transforms-and-coordinates.md) — Show how position, rotation, and scale depend on a node's coordinate space.
4. [Events, Input, and Callbacks](04-events-and-input.md) — Connect keyboard, mouse, and application events to game behavior.
5. [Tasks, Time, and Frame-Independent Movement](05-tasks-and-time.md) — Use Panda3D's task manager for behavior that changes over time.
6. [Building Interfaces with DirectGUI](06-directgui.md) — Introduce Panda3D's built-in interface components and their lifecycle.
7. [Finite-State Machines](07-finite-state-machines.md) — Organize mutually exclusive modes with explicit states and transitions.
8. [Models, Audio, Search Paths, and PRC Configuration](08-assets-and-prc.md) — Explain how Panda3D locates resources and reads runtime configuration.
9. [Collisions and Interaction](09-collisions.md) — Introduce Panda3D collision solids, masks, traversal, and responses.
10. [Project: Build an Interactive Room](10-interactive-room-project.md) — Combine the section's engine concepts into one bounded project.

## Planned outcome

---

Build a small interactive Panda3D room that combines a scene, input, tasks, interface elements, configuration, and collisions.

[← Getting Started](../getting-started/index.md) · [Continue to Toontown Development →](../toontown-development/index.md)
