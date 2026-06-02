# text agent

text agent is a lightweight desktop text workbench for programmers. It focuses on common configuration and data formats: JSON, properties, YAML, TOML, and XML.

The first version is intentionally small:

- Format and minify structured text
- Run jq-style filters on JSON
- Compare two text buffers
- Open, edit, transform, and save local files

## Tech Stack

The project uses a lightweight desktop shell with native text-processing commands:

- Desktop shell: Tauri 2
- Native core: Rust
- UI language: TypeScript
- Editor: CodeMirror 6
- Frontend build: Vite

The frontend should own interaction and editor state. Rust should own local capabilities such as file access, formatting, jq execution, and heavier text transforms.

## Project Layout

```txt
text_agent/
  docs/                     Product and architecture notes
  src/                      TypeScript frontend
    features/
      editor/               CodeMirror setup and editor state
      tools/                Format, jq, diff tool UI
    lib/                    Frontend API wrapper and shared types
    styles/                 Global styling
  src-tauri/                Tauri desktop application
    src/
      commands/             Tauri command handlers
      formats/              Rust format registry and format handlers
```

## Development Commands

These commands are the intended workflow after Node package management and the Rust toolchain are installed:

```sh
pnpm install
pnpm dev
pnpm build
```

For Rust-only checks:

```sh
cargo check --manifest-path src-tauri/Cargo.toml
```

## Architecture

The UI calls Rust through Tauri commands rather than HTTP. The frontend should use `src/lib/text-agent-api.ts` as the only direct bridge to Tauri.

Example flow:

```txt
CodeMirror UI
  -> textAgentApi.formatText(payload)
  -> Tauri invoke("format_text")
  -> Rust command
  -> format registry
  -> structured result back to UI
```

See [docs/architecture.md](docs/architecture.md) for the initial design, [docs/development.md](docs/development.md) for contributor and AI handoff notes, and [docs/ui-guidelines.md](docs/ui-guidelines.md) for the UI design direction.

## MVP Scope

1. App shell with a single workbench view
2. CodeMirror editor area
3. JSON format and minify
4. jq-style JSON filtering
5. Two-buffer text comparison
6. Basic open/save file commands

Format support should be added in this order:

1. JSON
2. YAML
3. TOML
4. XML
5. properties
