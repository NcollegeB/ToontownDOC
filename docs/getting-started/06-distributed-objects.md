# Chapter 6: Distributed Objects and Game Networking

A <strong class="chapter-keyword chapter-keyword--concept">distributed object</strong> represents something whose identity or state must be known across parts of the game cluster. Toons, districts, doors, battles, managers, and many other systems use this pattern.

> **Panda3D origin:** Distributed classes, distributed objects, and DC files are part of [Panda3D's distributed networking system](https://docs.panda3d.org/1.10/python/programming/networking/distributed/index). Open Toontown uses this Panda3D model with Astron as its server networking backend; these concepts are not unique to Open Toontown.

## What you will learn

---

- What a distributed object and a DC file represent.
- How client, AI, and sometimes UberDOG classes divide responsibility.
- What object identifiers, zones, and channels mean at a beginner level.
- How to trace a distributed class without changing network behavior.

## The three pieces of a distributed class

---

An Open Toontown-style distributed object often has:

1. A <strong class="chapter-keyword chapter-keyword--file">DC declaration</strong> describing the class's network-visible fields and methods.
2. A **client class**, commonly named `DistributedSomething.py`, that presents the object to a player.
3. An **AI class**, commonly named `DistributedSomethingAI.py`, that owns authoritative game logic.

Some objects also have a `UD.py` class for UberDOG behavior. Not every class needs all three forms.

The DC declaration is a contract between components. A Python method having the same name is not enough by itself; the declaration also controls how the field is represented and who may send or receive it.

## Important identifiers

---

- <strong class="chapter-keyword chapter-keyword--concept">Distributed object ID (doId)</strong>: Identifies one distributed object within the running cluster.
- <strong class="chapter-keyword chapter-keyword--concept">Zone</strong>: Groups objects into a logical location or interest area. A playground and an interior may use different zones.
- <strong class="chapter-keyword chapter-keyword--concept">Channel</strong>: An Astron routing address used to deliver datagrams to objects or services.
- <strong class="chapter-keyword chapter-keyword--concept">Interest</strong>: Describes which locations and objects a client currently needs to hear about.

These ideas are related but not interchangeable. A zone helps organize world visibility, while a channel is part of message routing.

## Authority belongs on the server

---

The client is appropriate for:

- Animation, sound, camera, interface, and other presentation.
- Capturing input.
- Requesting an action allowed by the DC contract.

The AI is appropriate for:

- Validating whether an action is legal.
- Calculating outcomes that affect gameplay or other players.
- Updating authoritative shared state.
- Creating and deleting many district-owned objects.

Never design a reward, battle result, inventory update, or permission check that trusts only a value supplied by the client.

## Try it: trace `DistributedDistrict`

---

From the root of the official Open Toontown repository, run:

```bash
git grep -n "dclass DistributedDistrict"
git grep -n "class DistributedDistrict"
```

The results lead you to a declaration in `etc/otp.dc` and related Python classes under `otp/distributed/`.

Inspect them in this order:

1. Read the DC class name and its field names.
2. Open the client class and find methods matching those fields.
3. Open the AI class and find where authoritative values are created or changed.
4. If a UD class exists, identify what broader responsibility it handles.
5. Search for one field name throughout the repository to see who calls it.

You do not need to understand every keyword. Write down the path a single value follows.

## A safe tracing worksheet

---

```text
Distributed class:
DC file and line:
Client class:
AI class:
UD class, if any:
Field I traced:
Who creates the value:
Who receives the value:
What the player sees:
```

This is often more useful than reading a large class from top to bottom.

## Before changing a DC file

---

DC changes can affect compatibility across the entire cluster. Before editing one, determine:

- Whether every client and service will use the same declaration.
- Whether the change alters field order or types.
- Whether stored database objects depend on the class.
- Whether the repository has a DC hash or compatibility check.
- Whether a normal Python-only change would solve the problem instead.

For your first contribution, trace a DC field but avoid changing the schema unless a project maintainer has provided specific guidance.

## Chapter checklist

---

- [ ] I can explain what the DC declaration, client class, and AI class each do.
- [ ] I know the difference between a zone and an Astron channel.
- [ ] I traced one field from its declaration into Python code.
- [ ] I understand why a DC edit requires cluster-wide compatibility checks.

[← Chapter 5](05-architecture-tour.md) · [Continue to Chapter 7 →](07-open-toontown-local.md)
