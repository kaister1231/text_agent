# text agent Architecture

## Goal

text agent is a lightweight desktop workbench for common programmer text formats. It should feel closer to a focused editor tool than a document app or admin dashboard.

## Runtime Model

The app is split into two layers:

- TypeScript frontend: UI, editor state, tool panels, keyboard interactions
- Rust backend: local file access, formatters, jq-style filtering, diff preparation, diagnostics

The frontend and backend communicate through Tauri commands. The app should not start an HTTP server for normal local operations.

## Frontend Boundaries

The frontend should avoid calling `invoke` directly from feature components. All command calls go through:

```txt
src/lib/text-agent-api.ts
```

This gives the project one stable place for:

- command names
- request and response typing
- error normalization
- future transport changes

## Backend Boundaries

Rust commands are grouped by capability:

```txt
src-tauri/src/commands/
  format.rs
  jq.rs
  diff.rs
  file.rs
```

Format-specific behavior lives under:

```txt
src-tauri/src/formats/
```

The command layer should be thin. It validates payloads, calls a domain function, and returns a structured result.

## Result Shape

Commands should return structured results rather than plain strings.

```ts
interface TextAgentResult<T> {
  ok: boolean;
  data?: T;
  error?: TextAgentError;
  diagnostics: Diagnostic[];
}
```

Diagnostics should include line and column where possible so the editor can mark invalid input.

## MVP Workbench

The first screen should be the real tool surface:

- left tool rail: format, jq, diff, file actions
- center editor: primary input buffer
- right panel: output or second diff buffer
- bottom status bar: format, line ending, encoding, diagnostics

Avoid a marketing landing page inside the app.

## UI Design Direction

The app should follow a flat, simple, restrained desktop-tool design language. Use VS Code as the primary reference for density, panel proportions, neutral dark surfaces, and editor-first composition.

Do not introduce decorative cards, large rounded sections, gradients, hero layouts, or playful visual styling. Component sizing should stay compact and proportionate: narrow tool rail, compact toolbar, readable editor, and quiet status bar.

Detailed UI rules live in [ui-guidelines.md](ui-guidelines.md).
