# UI Guidelines

text agent should use a flat, restrained, programmer-focused design language. The visual reference is VS Code: compact, quiet, functional, and optimized for repeated editing work.

## Design Principles

- Keep the UI flat and simple.
- Prefer calm neutral surfaces over decorative color.
- Use clear panel boundaries instead of heavy shadows.
- Keep density high enough for programmer workflows.
- Make component proportions feel practical and stable.
- Prioritize editor readability over visual novelty.
- Avoid marketing-style layouts, hero sections, decorative cards, gradients, and ornamental imagery inside the app.

## Visual Tone

Target tone:

- minimal
- cool
- restrained
- precise
- workbench-like
- slightly technical

Avoid:

- playful illustration
- large rounded cards
- oversized headings
- bright accent-heavy palettes
- heavy gradients
- decorative shadows
- soft consumer-app styling

## Layout Model

The default app surface should stay close to this structure:

```txt
left tool rail | primary editor | output / diff panel
status bar across editor + output
```

Recommended proportions:

- tool rail: 56-76 px
- toolbar height: 36-44 px
- status bar height: 24-30 px
- primary editor: flexible main area
- output / diff panel: 320 px minimum, around 36-44 vw on wide screens

Do not let toolbar buttons, labels, or status text resize the main layout.

## Component Sizing

Use compact desktop-tool sizing:

- icon or short text buttons: 28-32 px tall
- toolbar selects: 28-32 px tall
- status text: 11-12 px
- editor text: 13-14 px monospace
- panel labels: 12-13 px
- border radius: 4-6 px for controls, 0 px for structural panels
- spacing between toolbar controls: 6-8 px
- panel padding: 8-12 px

Avoid big buttons, large cards, and loose spacing unless a workflow genuinely needs it.

## Color Direction

Use a cool neutral dark theme by default.

Current direction:

- app background: near `#1c1f25`
- rail background: near `#16191f`
- toolbar background: near `#20242c`
- borders: near `#30343d`
- primary text: near `#d7dde8`
- secondary text: near `#9fa9ba`
- accent: use sparingly for active state, diagnostics, and focus

Do not let the app become one-note purple, blue, beige, brown, or gradient-heavy.

## Interaction States

Controls should have subtle but readable states:

- default: low contrast, clear shape
- hover: slightly lighter surface
- active: stronger text contrast and panel fill
- focus: visible outline or accent border
- disabled: muted text and no hover emphasis

Error and diagnostic states should be obvious without flooding the interface with color.

## Editor First

The editor is the product center. UI changes should not compete with it.

Keep these stable:

- monospace editor font
- line numbers
- lint gutter
- readable contrast
- no decorative backgrounds behind text
- no overlay text that hides editor content

When adding format-specific modes, prefer changing editor extensions and status metadata over adding large visual sections.

## Documentation Rule

When future UI work changes layout, scale, color direction, or interaction patterns, update this document in the same change.
