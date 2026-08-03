# 3. Server Configuration and Validation

> **Status: Planned** — This placeholder reserves the chapter's scope and learning outcome. The complete explanation, examples, guided exercise, and checklist will be added later.

**Prerequisite:** Change an Existing AI Rule and the request-validation chapter in Server and Networking.

## Purpose

---

Design configuration and request handling so invalid values, malformed intent, and untrusted client claims fail safely and leave a useful explanation in the logs.

## Planned topics

---

- Safe defaults and explicit configuration types
- Range, state, permission, and sequence validation
- Rejecting a request without partially changing authoritative state
- Logging enough context to diagnose a rejection without exposing secrets

## Planned exercise

---

Define a configurable server rule with a safe default, valid range, rejection path, and one diagnostic message for each failed validation category.

[← Change an Existing AI Rule](02-change-an-existing-ai-rule.md) · [Continue to Test State, Failures, and Restarts →](04-test-state-failures-and-restarts.md)
