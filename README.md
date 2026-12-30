# /redesign for Claude Code

**Created by [Aditya Sharma](https://www.linkedin.com/in/42aditya31)** · The Art of Seeing · v1.2.0

Redesign an existing app's UI without touching it. `/redesign` reads your local project and produces one offline HTML file with the current screens beside the proposed ones. Each installation includes the full *Art of Seeing* guide, a manual slash command, an isolated preview agent, and its write guard. It works with Claude Code only.

## Do I need other skills?

**No.** Install this package once. The complete design method and manual alternatives are included. The other tools listed in the handbook are a reference catalog, with 12 historical entries. You can skip installing them.

| Design responsibility | Optional local reference | Included fallback |
| --- | --- | --- |
| Audit and polish | `impeccable` | Screen-by-screen critique, hierarchy, usability and accessibility review |
| Visual direction | `frontend-design` | Three layout studies, a coherent visual system and a connected prototype |
| Scroll behavior | `gsap-scrolltrigger` | Scroll ownership, reduced motion, interruption and native browser alternatives |

The preview guard automatically looks for these three names under the project and personal Claude Code skills folders. Claude can read eligible, accessible instructions as references and apply them to the preview. It respects user-only and disabled skills. An installed plugin may provide a different name or location. No external commands are executed automatically. The package does not ship those third-party skills, their scripts or the GSAP library. If you specifically want their own instructions, install just those separately. The preview’s Design notes distinguish local references from built-in guidance.

The `/redesign` skill is by [Aditya Sharma](https://www.linkedin.com/in/42aditya31). Other tools retain their original authorship. By default, a small clickable credit appears in the preview’s review controls, separate from your product design. Add `no credit` to the command to leave it out. Your files and source UI receive no watermark or branding.

## Install

You need Claude Code 2.1.295 or later and Node.js 18 or newer. Install in the same operating system and user account that runs Claude Code. For Claude Code in WSL, install inside WSL. No administrator access is needed. Pick one of these:

### With one command (recommended)

```sh
npx github:42aditya31/redesign-claude-skill
```

Run it in any terminal: PowerShell, Command Prompt, macOS, Linux or WSL. npm asks once to confirm the download. This route also needs Git. The installer itself makes no network requests and adds no dependencies. Then restart Claude Code in your project and type **`/redesign`**.

**Update:** close Claude Code and run the same command again. It upgrades an exact, unmodified copy of an earlier release. It refuses to overwrite customized files.

### As a Claude Code plugin

```sh
claude plugin marketplace add 42aditya31/redesign-claude-skill
claude plugin install redesign@redesign-claude-skill
```

Restart Claude Code. As a plugin, the command is **`/redesign:redesign`**, because Claude Code prefixes plugin commands with the plugin name. Node.js must be on your `PATH`: the plugin's guard runs with `node`. Update it from the `/plugin` menu.

### From the ZIP

Download the ZIP from GitHub and extract the whole folder, `redesign-claude-skill-main`, somewhere such as Downloads, **outside your codebase**.

- **Windows**: open the extracted folder and double-click **Install-Windows.cmd**. Or open that folder in PowerShell and run `node .\install.cjs`.
- **macOS, Linux or WSL**: open the extracted folder in that environment’s terminal and run `node ./install.cjs`.

You can delete the extracted folder after installation. To update, download the new ZIP and run the installer again.

## Use it

Restart Claude Code in the project root and type the command in the prompt. The examples use `/redesign`; with the plugin, type `/redesign:redesign` instead.

| Command | Scope |
| --- | --- |
| `/redesign` | The entire app, including overlays, states and responsive variants |
| `/redesign checkout flow` | Checkout and its connected states, including recovery and exit |
| `/redesign settings drawer on mobile` | The selected surface, openers, keyboard behavior and narrow layouts |
| `/redesign checkout flow no credit` | The same, without the creator credit in the result |

The skill only runs when you type its command. Claude never starts it on its own.

## What to expect

The full guide is large. A run reads it from the installed folder in chunks, using model context and usage quota. The skill defaults to the full app. It asks for source material only if there is no usable UI to inspect. It works with a local project, not an unattached cloud session. The “before” side is rebuilt from your source code unless you supply screenshots.

The one output is **Redesign.html** under a unique folder inside **Claude-Redesigns** in your home directory. Open it in a browser to compare the designs. Find the checks under Design notes. If Claude asks to write outside your project, approve only the specific new HTML under that folder. Decline unexpected file access or requests to modify the project. No need to grant permanent folder access.

## How it protects your work

- The installer uses your personal Claude Code directory, normally `~/.claude`, or the absolute `CLAUDE_CONFIG_DIR` if configured. It creates only `skills/redesign/` and `agents/art-of-seeing-preview.md`, along with missing parent folders. It refuses to replace a different installation. It leaves settings, Git and project files alone.
- The command runs in a dedicated preview agent. Its tool list excludes shell access, arbitrary plugins, Git commands, package managers and live app execution. It can read project files, perform public web research, and request guarded writes. The Node hook checks the destination before every write or edit. It never grants automatic approval. It checks the assigned filename, run marker, existing files, conflicting project locations, symlinks and hard links.
- The guard also blocks reading or searching likely secrets, such as `.env` files, private keys and cloud credentials, even inside your project. `.env.example` stays readable.
- A missing guard message instructs Claude to fall back to inline HTML only. With the one-command or ZIP install, a broken hook stops the preview agent's tool calls. If this happens, confirm that Node is available and your Claude Code version and organization allow agent hooks. With the plugin, the guard runs for every session but acts only on the preview agent; if `node` is missing, it cannot run, and only the inline-HTML fallback instruction remains. Keep your existing protections enabled. A system-level read-only project mount offers stronger isolation than any prompt or Claude Code hook.
- Before and after, the guard samples source names, file metadata and contents. It compares a bounded set of files, excluding secrets, links, dependencies, generated trees and some configuration. It includes the regular Git index and HEAD when present. It does not run Git or reverse changes. Flags describe skipped and limited checks. It checks inline classic JavaScript syntax and common HTML issues without executing the generated page. Interactive testing inside Claude Code is limited by the available tools. The preview’s own tests run when you open it and select Run checks.
- This does not control unrelated programs, other hooks, custom enterprise policy, or parallel changes. It cannot guarantee operating-system-level isolation. Treat unexpected differences as something to investigate. Do not discard existing work.

## If the command is missing

Start a fresh local Claude Code session in the same environment where you installed it. Check for a conflicting command or agent of the same name and any organization restrictions. Do not remove an existing configuration to force installation. If switching Node versions changes the Node executable path, remove only this package’s two entries as described below and reinstall so the guard points to the current runtime.

## Remove

- **One-command or ZIP install:** close Claude Code. In the personal configuration directory shown during installation, remove only the installed `skills/redesign` folder and `agents/art-of-seeing-preview.md` after checking that they belong to this installation.
- **Plugin:** run `claude plugin uninstall redesign@redesign-claude-skill`.

Keep your other skills and any generated previews.

## Develop

Run `npm test` to check the installer, an upgrade from v1.1.0, and the guard in temporary folders. GitHub Actions runs the same checks on Windows, macOS and Linux. When you change `SKILL.md`, `guard.cjs` or the guide, the test prints the hashes to add to `install.cjs`.

## License

[MIT](LICENSE) © Aditya Sharma

[Claude Code skills](https://code.claude.com/docs/en/skills) · [Plugins](https://code.claude.com/docs/en/plugins) · [Subagent tools and hooks](https://code.claude.com/docs/en/sub-agents) · [Hooks reference](https://code.claude.com/docs/en/hooks)
