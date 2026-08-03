# Chapter 1: Welcome to Toontown Development

Toontown development is broader than editing one Python file. A playable project combines game rules, user interfaces, networking services, 3D resources, configuration, testing, and community coordination.

## What you will learn

---

- The basic vocabulary used throughout this guide.
- The difference between a project, engine, client, server, and resource.
- Which development route best matches your interests.
- The boundaries of responsible fan and open-source development.

## The ecosystem at a glance

---

| Term | What it means in this guide |
| --- | --- |
| <strong class="chapter-keyword chapter-keyword--concept">Project</strong> | A game, tool, library, documentation site, or other organized body of work. |
| <strong class="chapter-keyword chapter-keyword--technology">Panda3D</strong> | The engine and Python framework responsible for rendering, input, audio, tasks, scene management, and more. |
| <strong class="chapter-keyword chapter-keyword--concept">Client</strong> | The program running on a player's computer. It draws the world and sends permitted actions to the server. |
| <strong class="chapter-keyword chapter-keyword--concept">AI or district server</strong> | The authoritative game service that runs world logic such as battles, NPC behavior, and many gameplay decisions. It does not mean generative AI. |
| <strong class="chapter-keyword chapter-keyword--technology">UberDOG (UD)</strong> | A server process for services shared across districts, such as friend, account, login, or code-redemption managers. Unlike the AI server, it does not run one district's game world. |
| <strong class="chapter-keyword chapter-keyword--technology">Astron</strong> | The networking backbone connecting clients and server processes. It routes messages and manages shared distributed objects, but it does not decide gameplay outcomes itself. |
| **Resources** | Models, textures, animations, audio, fonts, DNA scene data, and other content loaded by the game. |

Different codebases organize these pieces differently. The names above describe the common Open Toontown-style architecture used as the main example in this course.

## Pick a first goal

---

Choose one outcome small enough to finish. Good first goals include:

- **Programming:** Understand one client class, fix a clear error, or add a small local experiment.
- **Art:** Learn how one model and its textures are stored and loaded.
- **Design:** Trace how one playground, activity, interface, or game rule is represented.
- **Testing:** Reproduce one issue and write exact steps, expected behavior, and actual behavior.
- **Documentation:** Improve one confusing setup step or explain one class or tool.

Avoid beginning with an entire new game, battle system, or server rewrite. A narrow first goal gives you a complete development cycle and something concrete to ask questions about.

## Learn the difference between public and permitted

---

A public download is not automatically permission to reuse everything inside it. Before copying code or content, check:

1. Does the repository include a license?
2. Does that license cover the specific code or file you want to use?
3. Are any game assets owned by someone other than the repository author?
4. Does the project have contribution or attribution requirements?
5. Can your experiment remain local until those questions are answered?

When the answer is unclear, ask the maintainer and use original or clearly licensed material instead.

## Try it: write your learning target

---

Complete these sentences in a note:

```text
I want to learn how ________________________________.
My first small result will be ______________________.
I will know it works when __________________________.
The project or tool I plan to study is ______________.
```

Keep this target nearby. If a tutorial sends you into an unrelated topic, record that topic for later and return to your first result.

## Chapter checklist

---

- [ ] I can explain the difference between the client, AI server, UberDOG, and Astron.
- [ ] I selected a realistic first learning goal.
- [ ] I understand that public availability and permission to reuse are different questions.
- [ ] I know where to find the [project directory](../projects.md).

[← Getting Started](index.md) · [Continue to Chapter 2 →](02-development-workspace.md)
