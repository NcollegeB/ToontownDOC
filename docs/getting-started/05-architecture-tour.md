# Chapter 5: How a Toontown Project Fits Together

A multiplayer Toontown project is a collection of <strong class="chapter-keyword chapter-keyword--concept">cooperating programs</strong>. Separating those responsibilities lets a server host a shared world while each player runs a local client.

## What you will learn

---

- The responsibilities of the client, AI, UberDOG, and Astron services.
- Why the services start in a particular order.
- Where code, configuration, networking declarations, and resources commonly live.
- How to trace one player action through the system.

## The basic message path

---

![Diagram of Open Toontown Architecture](../img/BasicMessagePath.png)

This is an extremely simplifed learning model, not the complete network diagram. Astron contains multiple roles and projects can add, remove, or rename services.

## What each part owns

---

| Part | Main responsibility |
| --- | --- |
| **Client** | Renders the world, reads input, presents interfaces, plays effects, and requests allowed actions. |
| <strong class="chapter-keyword chapter-keyword--technology">ClientAgent</strong> | Accepts a game client's connection and limits which distributed messages it may send or receive. |
| <strong class="chapter-keyword chapter-keyword--technology">Message Director</strong> | Routes datagrams between channels used by the cluster's services and objects. |
| <strong class="chapter-keyword chapter-keyword--technology">State Server</strong> | Tracks the location and shared fields of active distributed objects. |
| **Database services** | Store persistent objects such as account or avatar data according to project configuration. |
| **AI or district** | Runs authoritative world and gameplay logic for a district. |
| **UberDOG** | Hosts managers that need a broader scope than one district. |
| **Resources** | Supply the visual, audio, and world data used to present game content. |

The server should decide results that affect other players or persistent progress. A client can request an action and predict or display its effects, but trusting a modified client to award itself progress would make the game insecure.

## Why startup order matters

---

Open Toontown starts services in this order:

```text
Astron → UberDOG → AI / district → game client
```

Each step depends on the previous one:

1. Astron creates the messaging and state infrastructure.
2. UberDOG connects and creates global managers.
3. The AI connects and creates a playable district and world objects.
4. The client connects after a district is ready.

Starting everything at once can hide the first useful error among later connection failures. During development, start one service, wait for it to finish booting, and then start the next.

## Tour an Open Toontown-style source tree

---

```text
open-toontown/
├── astron/       # Cluster configuration, binaries, logs, and local database data
├── etc/          # Panda3D configuration and DC declarations
├── otp/          # Shared Online Theme Park framework code
├── toontown/     # Toontown-specific client, AI, and UberDOG code
├── resources/    # Models, textures, animation, audio, and related content
├── darwin/       # macOS launch scripts
├── linux/        # Linux launch scripts
└── win32/        # Windows launch scripts
```

Names and layouts vary across projects, so use the repository's own README as the authority.

## Trace one action conceptually

---

Imagine a Toon attempting to collect an object:

1. The client detects contact and sends an allowed request.
2. Astron routes that message to the object's server-side logic.
3. The AI checks whether the object still exists and whether the action is valid.
4. The AI updates <strong class="chapter-keyword chapter-keyword--concept">authoritative state</strong>.
5. Astron distributes the approved update to interested clients.
6. Each client updates the scene and plays the appropriate presentation.

The exact messages and class names depend on the object, but the separation between <strong class="chapter-keyword chapter-keyword--process">request, validation, state change, and presentation</strong> is a useful way to read networked game code.

## Try it: source-tree scavenger hunt

---

Use the official [Open Toontown repository](https://github.com/open-toontown/open-toontown) for this exercise. Start at the repository root and locate each example:

| What to find | Open Toontown example | Layer that owns it |
| --- | --- | --- |
| Astron YAML configuration | [`astron/config/astrond.yml`](https://github.com/open-toontown/open-toontown/blob/develop/astron/config/astrond.yml) | Configures Astron's Message Director, ClientAgent, State Server, database, and Event Logger roles. |
| DC files | [`etc/otp.dc`](https://github.com/open-toontown/open-toontown/blob/develop/etc/otp.dc) and [`etc/toon.dc`](https://github.com/open-toontown/open-toontown/blob/develop/etc/toon.dc) | Declare the distributed classes and network fields shared by clients and server processes. |
| Platform startup script | macOS: `darwin/start-game.sh`; Windows: `win32/start_game.bat`; Linux: `linux/start-game.sh` | Starts the game client. The same platform folders also contain scripts for Astron, UberDOG, and the AI server. |
| Client and AI class pair | [`otp/distributed/DistributedDistrict.py`](https://github.com/open-toontown/open-toontown/blob/develop/otp/distributed/DistributedDistrict.py) and [`otp/distributed/DistributedDistrictAI.py`](https://github.com/open-toontown/open-toontown/blob/develop/otp/distributed/DistributedDistrictAI.py) | Splits the district's client-facing representation from its authoritative AI behavior. |
| Panda3D resource path | [`etc/Configrc.prc`](https://github.com/open-toontown/open-toontown/blob/develop/etc/Configrc.prc#L17-L19), specifically `model-path resources` | Tells Panda3D to search the repository's `resources/` directory when loading models and related files. |

---

These are **repository-relative paths**. If your cloned repository folder is named `game`, then `game/astron/config/astrond.yml` can describe the same first file when you are standing one folder above the repository. Once you are inside the repository root, its path is simply `astron/config/astrond.yml`; `game/` is your local folder name, not part of Open Toontown's internal layout.

Open each file and identify what it configures or implements, but do not change anything yet. The goal is to learn which layer owns each file.

**[HINT]**: If you are using VSCode, you can hit Ctrl+p or CMD+p to open a search bar where you can type in the file name + extension.

*TIP*: `.dc` (distributed class) files are not syntax highlighted by default, in order to read these types of files better install the `DCFILE Support` by maxrdz extension on VSCODE! (make sure to cmd+shift+p and reload window)

## Chapter checklist

---

- [ ] I can describe the purpose of each major service.
- [ ] I understand why the server validates shared game state.
- [ ] I know the standard Open Toontown startup order.
- [ ] I found code, configuration, DC, launch, and resource locations in a source tree.

[← Chapter 4](04-panda3d-basics.md) · [Continue to Chapter 6 →](06-distributed-objects.md)
