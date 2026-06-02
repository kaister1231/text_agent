# Development Guide

This document is written for future contributors and AI coding agents that need to continue text agent quickly.

## Project Intent

text agent is a lightweight desktop text workbench for programmers. It is not a general note editor and not a web admin UI. The first product surface should be a compact single-window tool for editing, formatting, filtering, and comparing structured text.

Target formats:

1. JSON
2. YAML
3. TOML
4. XML
5. properties

Core tools:

- format / minify
- jq-style JSON filtering
- two-buffer diff
- local file open / save
- diagnostics with line and column when possible

## Chosen Stack

- Tauri 2 for the desktop shell
- Rust for native commands and text-processing logic
- TypeScript for the UI
- CodeMirror 6 for the editor
- Vite for frontend development and build

Do not replace this with Electron unless the product direction changes. The current stack was chosen to keep the desktop app lighter while still using a mature editor engine.

## Current Repository State

The repository is a scaffold, not a finished runnable app.

Implemented:

- Tauri project skeleton
- Vite / TypeScript frontend skeleton
- CodeMirror editor mounting
- Frontend API wrapper around Tauri `invoke`
- Rust command registration
- JSON format / minify backend stub with parse diagnostics
- placeholder Tauri app icon
- Placeholder jq and diff commands
- Architecture and README docs

Not implemented yet:

- real jq execution
- real diff hunks
- file open / save commands
- YAML / TOML / XML / properties formatters
- broader diagnostics beyond JSON parsing

The local development environment has been bootstrapped with Homebrew Node, pnpm, and Rust stable through Homebrew rustup.

## Setup

Install the required toolchain:

```sh
brew install node pnpm rustup-init
rustup default stable
```

If `cargo` is not found in a new terminal, add Homebrew rustup to PATH:

```sh
echo 'export PATH="/opt/homebrew/opt/rustup/bin:$PATH"' >> ~/.zshrc
```

Then install project dependencies:

```sh
pnpm install
```

Run the desktop app:

```sh
pnpm dev
```

Build the desktop app:

```sh
pnpm build
```

Build a DMG for distribution:

```sh
pnpm build:dmg
```

Run checks:

```sh
pnpm typecheck
pnpm check:rust
```

## Directory Map

```txt
src/
  main.ts
    Frontend entry point.

  lib/
    types.ts
      Shared TypeScript request / response types.

    text-agent-api.ts
      The only frontend file that should call Tauri invoke directly.

  features/
    editor/
      CodeMirror construction and editor-specific extensions.

    tools/
      Workbench UI and tool interactions.

  styles/
    Global application CSS.

src-tauri/
  tauri.conf.json
    Desktop app configuration.

  Cargo.toml
    Rust crate and dependency configuration.

  src/lib.rs
    Tauri app startup and command registration.

  src/models.rs
    Shared Rust result, error, and diagnostic structures.

  src/commands/
    Thin Tauri command handlers.

  src/formats/
    Format registry and format-specific implementations.
```

## Frontend Rules

Keep feature components away from raw Tauri transport details.

Allowed:

```ts
const result = await textAgentApi.formatText(payload);
```

Avoid:

```ts
const result = await invoke("format_text", { payload });
```

Reason: if command names, payload shapes, logging, or error normalization change, only `src/lib/text-agent-api.ts` should need updates.

The frontend owns:

- editor layout
- active tool selection
- transient UI state
- keyboard interactions
- rendering diagnostics
- displaying output and diff views

The frontend should not own:

- local filesystem behavior
- heavy text transformations
- format-specific parse logic when Rust has a suitable library

## UI Rules

All UI work should follow [ui-guidelines.md](ui-guidelines.md).

The design language is flat, simple, restrained, and programmer-focused. Use VS Code as the main reference for layout density, panel boundaries, component scale, and editor-first hierarchy.

When adding components:

- keep controls compact
- keep panels structurally flat
- avoid decorative cards and gradients
- preserve stable editor/output proportions
- update `docs/ui-guidelines.md` if the design direction changes

## Backend Rules

Tauri commands should be thin. A command should:

1. receive a structured payload
2. validate obvious input issues
3. call a domain module
4. return `TextAgentResult<T>`

Format-specific code belongs under `src-tauri/src/formats/`.

When adding a new format:

1. Extend `TextFormat` in `src-tauri/src/commands/format.rs`
2. Extend `TextFormat` in `src/lib/types.ts`
3. Add a format module under `src-tauri/src/formats/`
4. Wire it in `src-tauri/src/formats/mod.rs`
5. Add UI labels if needed

## Command Result Shape

Rust returns a stable object shape:

```ts
interface TextAgentResult<T> {
  ok: boolean;
  data?: T;
  error?: TextAgentError;
  diagnostics: Diagnostic[];
}
```

Prefer this over returning plain strings. Even for a simple formatter, diagnostics matter because the editor can later mark parse errors inline.

## Communication Model

The app should use Tauri commands, not a local HTTP server.

Normal flow:

```txt
CodeMirror UI
  -> textAgentApi.formatText(payload)
  -> invoke("format_text", { payload })
  -> Rust command
  -> Rust format / jq / diff logic
  -> TextAgentResult<T>
  -> UI renders output or diagnostics
```

Use HTTP only if the product later needs remote access, a plugin server, or a separately reusable API service.

## First Implementation Milestones

Recommended order:

1. Install toolchains and generate lockfiles
2. Run `pnpm dev` and fix scaffold compile issues
3. Make JSON format / minify update the output pane reliably
4. Add inline JSON parse diagnostics
5. Add file open / save Tauri commands
6. Add jq support with a bundled Rust-compatible implementation if practical
7. Add two-editor diff view using CodeMirror merge tooling
8. Add YAML, TOML, XML, then properties

## jq Direction

Avoid depending on a system-installed `jq` as the default path. It makes the desktop app less portable.

Preferred direction:

- evaluate a Rust-compatible jq implementation such as `jaq`
- keep the frontend API as `runJq(payload)`
- return structured errors and diagnostics

If a system `jq` fallback is added, make it explicit in settings and document the behavior.

## Diff Direction

Do not hand-roll a full diff algorithm unless there is a strong reason. Use a proven library for diff generation or CodeMirror's merge tooling for display.

The existing placeholder command returns only equality. Replace it with real hunks before building the diff UI.

## UI Direction

The first screen should be the actual workbench, not a landing page.

Keep the layout dense and practical:

- left tool rail
- center primary editor
- right output / diff pane
- bottom status bar

Avoid large hero sections, decorative cards, and marketing copy inside the app.

## Known Scaffold Issues To Check

Once dependencies are installed, verify these first:

- Tauri config schema compatibility with the installed Tauri CLI version
- CodeMirror package versions resolve cleanly together
- Rust command payload enum casing matches frontend strings
- `TextAgentResult<T>` serializes as `{ ok: true, data, diagnostics }`
- `pnpm dev` does not recursively start Tauri

## Git Notes

The repository has been initialized with Git. The scaffold was intentionally left uncommitted so the next developer can inspect and adjust before the first commit.

Suggested first commit after review:

```sh
git add .
git commit -m "Initialize text agent scaffold"
```

## Working Style For Future AI Agents

Before changing code:

1. Read `README.md`
2. Read this file
3. Read `docs/architecture.md`
4. Check `git status --short`
5. Prefer small, scoped changes

When adding behavior:

- update Rust and TypeScript types together
- keep transport calls inside `src/lib/text-agent-api.ts`
- add or update docs when architecture changes
- run available checks before reporting completion

If the local environment still lacks `pnpm` or `cargo`, do not claim the app was compiled. State that only static file changes were made.
