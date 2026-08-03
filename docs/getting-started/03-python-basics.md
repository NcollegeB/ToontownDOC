# Chapter 3: Python You Need for Toontown

You do not need to memorize Python before reading a Toontown codebase. You do need to recognize a few common patterns and know how to investigate an error.

## What you will learn

---

- How values, collections, conditions, functions, classes, and imports fit together.
- Why `self` appears throughout object-oriented game code.
- How to run a small Python program.
- How to read a traceback from the bottom upward.

## The patterns you will see most often

---

| Python concept | Typical use in game code |
| --- | --- |
| Variables | Store names, health, positions, identifiers, and configuration. |
| Lists and dictionaries | Group players, attacks, rewards, settings, or lookup data. |
| Conditions | Choose behavior based on state: `if`, `elif`, and `else`. |
| Functions | Give a named operation inputs and optionally return a result. |
| Classes | Combine state and behavior for objects such as Toons, Cogs, interfaces, and managers. |
| Imports | Reuse a class, function, or value defined in another module. |

<strong class="chapter-keyword chapter-keyword--concept">Indentation</strong> is part of Python's syntax. Code nested inside a function, class, loop, or condition must be consistently indented.

## Try it: model a Toon

---

Create a file named `toon_practice.py` in your practice workspace:

```python
class Toon:
    def __init__(self, name, laff):
        self.name = name
        self.laff = laff

    def heal(self, amount):
        self.laff += amount

    def describe(self):
        return f"{self.name} has {self.laff} laff."


toon = Toon("Tutorial Toon", 15)
toon.heal(3)
print(toon.describe())
```

Run it from the same folder:

```bash
python toon_practice.py
```

Expected output:

```text
Tutorial Toon has 18 laff.
```

`Toon("Tutorial Toon", 15)` creates an <strong class="chapter-keyword chapter-keyword--concept">instance</strong>. Inside the class, `self` refers to that specific instance, so another Toon could have a different name and Laff value.

## Add a condition

---

Add this method inside the class, aligned with `heal` and `describe`:

```python
    def needs_healing(self):
        return self.laff < 20
```

Then add this after the existing `print` call:

```python
if toon.needs_healing():
    print("This Toon could use a Toon-up.")
else:
    print("This Toon is ready to go.")
```

Change the starting Laff and healing amount, rerun the file, and predict which message will appear before you see the result.

## Imports and modules

---

Every Python file is a <strong class="chapter-keyword chapter-keyword--concept">module</strong>. An <strong class="chapter-keyword chapter-keyword--concept">import</strong> makes names from another module available:

```python
from toontown.toon import ToonDNA
```

Read that from right to left: import `ToonDNA` from the `toontown.toon` package path. If Python cannot find the package, the selected interpreter, working directory, or installed dependencies may be wrong.

Avoid changing import paths at random. First check which Python is running and whether you launched the command from the project root expected by its documentation.

## Read a traceback

---

A Python <strong class="chapter-keyword chapter-keyword--concept">traceback</strong> records the path to an error. Begin with the final line:

```text
TypeError: Toon.heal() missing 1 required positional argument: 'amount'
```

That line gives the error type and immediate problem. Move upward until you reach the first file and line that belongs to your own code. Inspect the values used there, make one small correction, and run the same command again.

Useful questions are:

1. What type of value did the function expect?
2. What value did it actually receive?
3. Which line in my code supplied that value?
4. Did an earlier error cause this later one?

## Chapter checklist

---

- [ ] I ran the Toon practice program successfully.
- [ ] I can explain what an instance and `self` represent.
- [ ] I can identify a function call, condition, class, and import.
- [ ] I know to begin with the final line of a traceback and then locate my code.

[← Chapter 2](02-development-workspace.md) · [Continue to Chapter 4 →](04-panda3d-basics.md)
