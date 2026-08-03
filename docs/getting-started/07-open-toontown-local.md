# Chapter 7: Tutorial: Run Open Toontown Locally

This chapter assembles the official [Open Toontown](https://github.com/open-toontown/open-toontown) reference project for local development. It is a best-effort development setup, not a one-click installer.

> **Source check:** The repository layout and launch scripts in this chapter were reviewed against the official `develop` branch at commit [`2f1f2c4`](https://github.com/open-toontown/open-toontown/commit/2f1f2c487446ae8b364590c6a11795ce20c72797) on July 31, 2026. Upstream dependency downloads and support can change independently.

## What you will learn

---

- Which custom runtime and resources Open Toontown requires.
- How to place the source and resources in the expected layout.
- How platform support differs between Windows, Intel macOS, Apple Silicon, and Linux.
- How to launch Astron, UberDOG, the AI district, and the client in order.
- How to make and inspect one safe local presentation change.

## Read the platform limits first

---

| Platform | Upstream route | Important limitation |
| --- | --- | --- |
| **Windows x86/x86-64** | Install the custom Panda3D 1.11 SDK linked by the upstream README. | The linked installers are dated January 2023; verify them before relying on them. |
| **Intel macOS** | Use Python 3.9 and the upstream custom `x86_64` Panda3D wheel. | The documented wheel is Intel-only. |
| **Apple Silicon macOS** | No official beginner installation is documented. | It may require an Intel/Rosetta environment or a custom native build. Do not mix architectures inside one runtime. |
| **Linux** | Build the [Open Toontown Panda3D fork](https://github.com/open-toontown/panda3d) and Astron. | The repository does not ship a Linux `astrond` binary, making this an advanced route. |

Follow the current [upstream setup instructions](https://github.com/open-toontown/open-toontown#setup) for dependency downloads. If those instructions or binaries no longer work on your platform, stop and check the repository's issues before substituting unrelated packages.

## Required pieces

---

You need:

- Git.
- Python 3.9.
- Open Toontown's <strong class="chapter-keyword chapter-keyword--technology">custom Panda3D build</strong> containing `libotp` and `libtoontown`.
- The [Open Toontown resources repository](https://github.com/open-toontown/resources).
- A compatible Astron executable.
- Several terminal windows or tabs.

Stock Panda3D from `pip install panda3d` is not a replacement for the custom build. The normal package does not provide the Toontown-specific engine modules expected by this codebase.

## Keep this environment local

---

The supplied configuration is intended for development. Do not port-forward its ports, expose the Astron ClientAgent to the public internet, or treat the development login token as production authentication.

The resources repository states that its extracted Toontown assets remain Disney property and are provided without a license grant. Use them only as described by the source notice and do not redistribute them as though they were open-source assets.

## Clone the source and resources

---

From a folder where you keep development projects:

```bash
git clone --branch develop https://github.com/open-toontown/open-toontown.git
git clone https://github.com/open-toontown/resources.git open-toontown/resources
cd open-toontown
```

Confirm that the <strong class="chapter-keyword chapter-keyword--file">nested layout</strong> exists:

```text
open-toontown/
├── README.md
├── requirements.txt
├── resources/
│   ├── models/
│   ├── phase_3/
│   └── ...
├── toontown/
└── otp/
```

If you have `open-toontown/resources/resources`, you cloned from the wrong directory. Move back to the project root and correct the layout before continuing.

## Prepare the matching Python runtime

---

Install the custom Panda3D build using the upstream instructions for your platform. Then use that same <strong class="chapter-keyword chapter-keyword--technology">Python 3.9 interpreter</strong> for the small Python dependency list:

```bash
python3.9 -m pip install -r requirements.txt
```

On Windows, the launch scripts read the interpreter location from the repository's `PPYTHON_PATH` file. If your custom SDK is installed elsewhere, update that file to the full path of its `ppython.exe`.

On macOS and Linux, the supplied shell scripts call `python3.9`. Confirm that command resolves to the interpreter where you installed the custom build.

Check the required modules:

```bash
python3.9 -c "import panda3d.core, panda3d.otp, panda3d.toontown; print('Open Toontown runtime ready')"
```

Do not continue if this reports a missing `panda3d.otp` or `panda3d.toontown` module. That normally means stock Panda3D or the wrong Python interpreter is selected.

## Start the four processes

---

Each process keeps running, so use a separate terminal tab or window for each one. Wait for each service to finish booting before starting the next.

On Windows, open `open-toontown\win32` and run in order:

```batch
start_astron_server.bat
start_uberdog_server.bat
start_ai_server.bat
start_game.bat
```

On a supported macOS setup, open `open-toontown/darwin` and run in order:

```bash
./start-astron-server.sh
./start-uberdog-server.sh
./start-ai-server.sh
./start-game.sh
```

Linux uses the equivalent scripts in `open-toontown/linux` only after you have built and placed a compatible `astron/linux/astrond` executable.

The expected sequence is always:

```text
Astron → UberDOG → AI / district → game client
```

If the complete stack starts successfully, the client should connect to the local district and allow you to create a Toon.

## Make one safe local change

---

A [`.prc` file](https://docs.panda3d.org/1.11/python/programming/configuration/configuring-panda3d) is a <strong class="chapter-keyword chapter-keyword--file">Panda3D configuration file</strong>. It stores settings as `name value` lines that can control the game window, renderer, logging, model search paths, and other engine or project behavior. Panda3D reads these settings when an application starts, so a setting that affects an already-created window normally requires restarting that application.

Open `etc/Configrc.prc` and find:

```text
window-title Toontown
```

Change only the value to:

```text
window-title My Local Toontown Test
```

This edit changes only the game client's window title. Leave Astron, UberDOG, and the AI server running; close and restart **only the game client**, then confirm that the window title changed. Inspect your edit from the repository root:

```bash
git diff -- etc/Configrc.prc
```

Change the title back manually and run the same `git diff` command again. It should produce no output. This completes a safe edit-test-inspect-revert cycle without changing gameplay or network compatibility.

## Common problems

---

| Symptom | Likely cause or next check |
| --- | --- |
| `No module named panda3d.otp` or `panda3d.toontown` | You installed stock Panda3D or invoked a different Python interpreter. |
| `python3.9: command not found` | Python 3.9 is missing or is not available under the name used by the scripts. |
| Astron executable is missing | You selected an unsupported platform build or, on Linux, have not built Astron yet. |
| A later service cannot connect | An earlier service failed, is still starting, or was opened from the wrong platform directory. |
| Models or textures cannot be found | The resources repository is incomplete or is not directly at `open-toontown/resources`. |
| The game cannot open a window | Check architecture compatibility, graphics output, and the first Panda3D error; do not assume a networking problem. |

When requesting help, include your OS, CPU architecture, exact Python path, the first failing process, and its complete terminal output.

## Stop the environment

---

Close the client, then stop the AI, UberDOG, and Astron processes with Ctrl+C. Local Astron database files and logs are stored inside the repository's `astron` directory; treat them as development data and never commit credentials or private player information.

> **Wait for Astron to shut down:** Press Ctrl+C **once**, then wait for Astron to finish and return you to the prompt. Do not press Ctrl+C repeatedly while it is shutting down. Astron treats the third interrupt as a request to exit immediately, which may result in data loss.

## Optional: use one terminal on macOS or Linux

---

An interactive shell can run the three servers as <strong class="chapter-keyword chapter-keyword--process">background jobs</strong> while the game client remains in the foreground. From the appropriate `darwin` or `linux` platform directory, start each process in order and still wait for each server to finish booting before entering the next command:

```bash
./start-astron-server.sh &
./start-uberdog-server.sh &
./start-ai-server.sh &
./start-game.sh
```

The `&` returns the prompt while that job keeps running. Use `jobs -l` to list jobs created by the current terminal. A value such as `[1]` is the shell's **job number**, referenced as `%1`; the longer number shown by `jobs -l` is its operating-system <strong class="chapter-keyword chapter-keyword--concept">process ID (PID)</strong>.

After closing the client, run `jobs -l`, then bring each server forward in reverse startup order with a command such as `fg %3`. Press Ctrl+C once and wait for that foreground job to finish, check `jobs -l` again, and repeat for the remaining servers using the job numbers your shell displays. Follow the Astron shutdown warning above when stopping the final job. Server output may overlap while everything shares one terminal, so separate terminal tabs are still easier when troubleshooting.

## Chapter checklist

---

- [ ] I checked whether my platform has a documented upstream route.
- [ ] The source and resources repositories use the expected nested layout.
- [ ] My selected Python can import the custom Toontown engine modules.
- [ ] I started the four processes in order or recorded the first exact blocker.
- [ ] I completed and reverted the local window-title experiment.
- [ ] I can identify a shell job number and PID when using one terminal.

[← Chapter 6](06-distributed-objects.md) · [Continue to Chapter 8 →](08-first-change.md)
