import type { Diagnostic as CodeMirrorDiagnostic } from "@codemirror/lint";
import { setDiagnostics } from "@codemirror/lint";
import type { EditorView } from "@codemirror/view";
import type { Diagnostic } from "../../lib/types";

export function applyEditorDiagnostics(view: EditorView, diagnostics: Diagnostic[]): void {
  const codeMirrorDiagnostics = diagnostics.map((diagnostic) =>
    toCodeMirrorDiagnostic(view, diagnostic),
  );

  view.dispatch(setDiagnostics(view.state, codeMirrorDiagnostics));
}

function toCodeMirrorDiagnostic(
  view: EditorView,
  diagnostic: Diagnostic,
): CodeMirrorDiagnostic {
  const { from, to } = getDiagnosticRange(view, diagnostic);

  return {
    from,
    to,
    severity: diagnostic.severity,
    message: diagnostic.message,
  };
}

function getDiagnosticRange(
  view: EditorView,
  diagnostic: Diagnostic,
): { from: number; to: number } {
  if (!diagnostic.line) {
    return { from: 0, to: Math.min(1, view.state.doc.length) };
  }

  const safeLine = clamp(diagnostic.line, 1, view.state.doc.lines);
  const line = view.state.doc.line(safeLine);
  const column = diagnostic.column ? diagnostic.column - 1 : 0;
  const offset = clamp(column, 0, line.length);
  const from = line.from + offset;
  const to = Math.min(from + 1, view.state.doc.length);

  return { from, to };
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(value, max));
}
