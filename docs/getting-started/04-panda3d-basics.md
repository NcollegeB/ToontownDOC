# Chapter 4: Meet Panda3D

[Panda3D](https://www.panda3d.org/) is the open-source game engine behind Toontown. It provides Python APIs for rendering, models, audio, input, interfaces, timing, collisions, and many other systems.

## What you will learn

---

- What `ShowBase`, the scene graph, tasks, events, and DirectGUI do.
- How to install stock Panda3D in a practice environment.
- How to open a window, load a model, and respond to a key.
- Why Open Toontown requires a different Panda3D build.

## Five core ideas

---

| Concept | Purpose |
| --- | --- |
| `ShowBase` | Starts the engine and creates common objects such as the window, camera, loader, and task manager. |
| <strong class="chapter-keyword chapter-keyword--concept">Scene graph</strong> | A hierarchy of `NodePath` objects. A child's transform is relative to its parent. |
| <strong class="chapter-keyword chapter-keyword--concept">Loader</strong> | Loads models, textures, sounds, and other resources. |
| <strong class="chapter-keyword chapter-keyword--concept">Task manager</strong> | Runs repeating or delayed work over time. |
| <strong class="chapter-keyword chapter-keyword--technology">Events and DirectGUI</strong> | Connect keyboard, mouse, and game events to code and provide interface elements. |

The official [Panda3D manual](https://docs.panda3d.org/) is the reference to keep open when you encounter an unfamiliar engine class.

## Install Panda3D for this exercise

---

Activate the practice virtual environment from Chapter 2, then run:

```bash
python -m pip install panda3d
```

This installs stock Panda3D for a standalone exercise. It is **not** the <strong class="chapter-keyword chapter-keyword--technology">custom Panda3D build</strong> required by Open Toontown. Keep the practice environment separate from the Open Toontown runtime you will prepare in Chapter 7.

## Try it: make a small Panda3D scene

---

Create `panda_practice.py`:

```python
from direct.gui.DirectGui import DirectLabel
from direct.showbase.ShowBase import ShowBase
from direct.task import Task


class StarterScene(ShowBase):
    def __init__(self):
        super().__init__()
        self.disableMouse()

        self.scene = self.loader.loadModel("models/environment")
        self.scene.reparentTo(self.render)
        self.scene.setScale(0.1)
        self.scene.setPos(-8, 42, 0)

        self.label = DirectLabel(
            text="Press Space!",
            scale=0.08,
            pos=(0, 0, 0.85),
        )

        self.accept("space", self.change_message)
        self.accept("escape", self.userExit)
        self.taskMgr.add(self.spin_scene, "SpinScene")

    def change_message(self):
        self.label["text"] = "Welcome to Panda3D!"

    def spin_scene(self, task):
        self.scene.setH(task.time * 10)
        return Task.cont


StarterScene().run()
```

Run it:

```bash
python panda_practice.py
```

A Panda3D window should appear with a slowly rotating sample environment. Press Space to change the text and Escape to close the window.

## Follow the program

---

1. `StarterScene` inherits from `ShowBase`.
2. The loader returns a model represented by a `NodePath`.
3. `reparentTo(self.render)` places that model in the visible scene graph.
4. `accept` connects event names to Python methods.
5. The task manager calls `spin_scene` repeatedly until it stops returning `Task.cont`.
6. `run()` starts Panda3D's <strong class="chapter-keyword chapter-keyword--concept">main loop</strong>.

When reading Toontown code, these same ideas may be spread across many classes instead of one file.

## Stock Panda3D versus the Toontown fork

---

Open Toontown depends on a custom Panda3D build containing the additional `libotp` and `libtoontown` modules. Installing only the normal `panda3d` package will let this chapter's demonstration run, but it will not satisfy Open Toontown.

Do not replace a project's documented engine build just because a newer stock Panda3D release exists. Engine, Python, model, and networking compatibility must be tested together.

## Chapter checklist

---

- [ ] I opened and closed the Panda3D practice window.
- [ ] I can explain what the scene graph and task manager do.
- [ ] I changed the text by handling an event.
- [ ] I understand that Open Toontown needs its custom Panda3D build.

[← Chapter 3](03-python-basics.md) · [Continue to Chapter 5 →](05-architecture-tour.md)
