# Chapter 2: Build Your Development Workspace

A <strong class="chapter-keyword chapter-keyword--concept">development workspace</strong> is simply a project folder plus the tools used to inspect, run, and change it. Set up the basics first so later errors are easier to identify.

## What you will learn

---

- What Git, GitHub, Python, a terminal, and a code editor each do.
- How to verify the tools available on your computer.
- Why Python virtual environments are useful.
- How to clone and inspect a repository without changing it.

## The core tools

---

| Tool | Purpose |
| --- | --- |
| <strong class="chapter-keyword chapter-keyword--technology">Code editor</strong> | Opens folders, searches code, highlights syntax, and helps you navigate definitions. Visual Studio Code is common, but it is not required. |
| <strong class="chapter-keyword chapter-keyword--technology">Terminal</strong> | Runs commands and shows the full output from programs and development tools. |
| <strong class="chapter-keyword chapter-keyword--technology">Git</strong> | Records file changes and lets you create branches and commits locally. |
| <strong class="chapter-keyword chapter-keyword--technology">GitHub</strong> | Hosts repositories and provides issues, pull requests, reviews, and releases. |
| **Python** | Runs much of the game and tool code used by traditional Toontown projects. |

Git and GitHub are related, but they are not the same thing. You can use Git locally without uploading anything to GitHub.

## Check what is installed

---

On macOS or Linux, open a terminal and run:

```bash
git --version
python3 --version
python3 -m pip --version
```

On Windows PowerShell, run:

```powershell
git --version
py --version
py -m pip --version
```

Each command should print a version instead of an error. A project's required Python version takes priority over the newest available version. For example, the Open Toontown tutorial in Chapter 7 uses Python 3.9 because its custom Panda3D build is tied to that version.

## Create a practice environment

---

A <strong class="chapter-keyword chapter-keyword--concept">virtual environment</strong> keeps packages for one practice project separate from other Python installations.

macOS or Linux:

```bash
mkdir toontown-learning
cd toontown-learning
python3 -m venv .venv
source .venv/bin/activate
python -m pip --version
```

Windows PowerShell:

```powershell
mkdir toontown-learning
cd toontown-learning
py -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip --version
```

After activation, the printed `pip` path should point inside `.venv`. Use `deactivate` when you want to leave the environment.

The command `python -m pip` deliberately runs the package installer attached to the selected Python interpreter. That avoids installing a package for one Python version and accidentally running another.

## Understand repository actions

---

- **Clone:** Download a working copy of a repository and its Git history.
- **Fork:** Create a GitHub-hosted copy under your own account.
- **Branch:** Create an isolated line of work inside a repository.
- **Commit:** Record a named snapshot of selected changes.
- **Pull request:** Ask a repository to review and possibly merge your branch.

To inspect this documentation project locally, for example:

```bash
git clone https://github.com/NcollegeB/ToontownDOC.git
cd ToontownDOC
git status
```

`git status` is read-only. Directly after a clean clone, it should say that your working tree is clean.

## Practice reading command output

---

When a command fails, save all of the following before asking for help:

- The exact command you ran.
- The first error and the final error line.
- Your operating system and processor architecture.
- The output of the relevant version command.
- The folder from which you ran the command.

Avoid screenshots that cut off the command or error. Copyable text makes problems much easier to search and diagnose.

## Chapter checklist

---

- [ ] Git and Python print their versions in my terminal.
- [ ] I can explain what a virtual environment isolates.
- [ ] I know the difference between cloning, forking, branching, and committing.
- [ ] I can run `git status` and understand whether files have changed.

[← Chapter 1](01-welcome.md) · [Continue to Chapter 3 →](03-python-basics.md)
