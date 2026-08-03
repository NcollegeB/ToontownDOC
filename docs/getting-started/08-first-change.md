# Chapter 8: Make Your First Change

A strong <strong class="chapter-keyword chapter-keyword--concept">first contribution</strong> is focused, testable, and easy for another person to review. Documentation corrections, clearer error messages, small tests, and isolated bug fixes are often more useful than a large unfinished feature.

## What you will learn

---

- How to choose a contribution that fits a project's needs.
- How to isolate work on a Git branch.
- How to inspect, test, and commit only the intended files.
- How to write a useful issue or pull-request description.

## Confirm the project welcomes the change

---

Before editing:

1. Read the README, license, contribution guide, and code of conduct.
2. Search open and closed issues and pull requests for the same idea.
3. Check whether the repository is active and which branch receives changes.
4. Ask before beginning a large feature or changing networking and stored data.
5. Keep unlicensed assets, secrets, private logs, and generated build output out of Git.

If a project is archived or does not accept contributions, you can still study it within the limits of its license.

## Choose a first task

---

Good starter tasks have a clear before-and-after result:

- Correct one inaccurate documentation step.
- Add one missing explanation or troubleshooting example.
- Reproduce a bug and add a small <strong class="chapter-keyword chapter-keyword--concept">regression test</strong>.
- Fix one typo in a user-facing message.
- Remove one warning after confirming the intended behavior.

Avoid mixing formatting, refactoring, new features, and dependency updates in one <strong class="chapter-keyword chapter-keyword--process">pull request</strong>.

## Create a branch

---

Begin from the project root with a clean or understood <strong class="chapter-keyword chapter-keyword--concept">working tree</strong>:

```bash
git status
git switch -c docs/clarify-local-setup
```

Use a short branch name that describes the result. A code fix might use `fix/trolley-crash`; an art workflow explanation might use `docs/model-export-notes`.

## Inspect your work continuously

---

After each small edit:

```bash
git status --short
git diff
```

Read the <strong class="chapter-keyword chapter-keyword--concept">diff</strong> as though someone else wrote it. Look for debug output, unrelated reformatting, personal file paths, credentials, and generated files.

Run the project's documented test or build command. For a ToontownDOC change, that includes:

```bash
mkdocs build --strict
```

For another repository, use its own instructions rather than assuming the same command applies.

## Commit only the intended paths

---

Stage explicit files:

```bash
git add docs/getting-started/07-open-toontown-local.md
git diff --cached
git commit -m "docs: clarify Open Toontown startup order"
```

Avoid `git add .` when your working tree contains unrelated work. `git diff --cached` is your final chance to check exactly what the commit will contain.

A useful <strong class="chapter-keyword chapter-keyword--concept">commit message</strong> describes the result, not the act of editing. Prefer `client: prevent duplicate dialog` over `changed files`.

## Write a reviewable pull request

---

Use a description such as:

```text
## What changed
- Clarified which service must start before the AI server.
- Added the expected resources directory layout.

## Why
New contributors were reaching the client before a district was available.

## How I tested it
- Built the documentation with strict warnings enabled.
- Followed every command from a clean folder.

## Limits
- Linux dependency builds were not tested.
```

Be precise about what you did **not** test. Maintainers can then review risk and fill the right gaps.

## Report problems well

---

If you cannot fix an issue, a careful report is still a contribution. Include:

- A short descriptive title.
- Exact steps that reproduce the problem.
- Expected and actual results.
- Complete error text or a focused log.
- Operating system, architecture, versions, and relevant hardware.
- The commit or release you tested.
- The smallest example that still fails.

Remove account tokens, IP addresses you do not intend to publish, personal paths, and private player data before posting logs.

## Continue learning

---

Use the [Toontown Project Directory](../projects.md) to choose a maintained project or focused development tool. Then deepen the area connected to your goal:

- [Panda3D in Practice](../panda3d-in-practice/index.md) for scenes, events, tasks, interfaces, finite-state machines, resources, and collisions.
- [Toontown Development](../toontown-development/index.md) for a knowledge-first path from a small client feature to authoritative server changes and complete networked features.
- [Server and Networking](../server-and-networking/index.md) for Astron, AI, UberDOG, distributed objects, persistence, and validation.
- [Art, Audio, and World Building](../art-audio-world-building/index.md) for models, textures, animation, audio, DNA scenes, and responsible asset workflows.
- [Tools and Contributions](../tools-and-contributions/index.md) for debugging, testing, Git collaboration, documentation, code review, and maintenance.
- [Reference](../reference/index.md) for quick architecture, file-type, configuration, command, glossary, and troubleshooting lookups.

You can also ask development questions in the [Toontown Dev Discord](https://discord.gg/N7xmrXefwD). Share the exact project, version, goal, command, and error so others can help efficiently.

## Final checklist

---

- [ ] I chose a focused task that the project permits.
- [ ] I isolated the work on a branch.
- [ ] I reviewed both the working diff and staged diff.
- [ ] I ran the relevant tests or documented what I could not test.
- [ ] My contribution explains what changed, why, and how it was verified.
- [ ] I know which topic I want to study next.

[← Chapter 7](07-open-toontown-local.md) · [Return to Getting Started](index.md)
