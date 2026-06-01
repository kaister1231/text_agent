import { createEditor } from "../editor/create-editor";
import { applyEditorDiagnostics } from "../editor/diagnostics";
import { textAgentApi } from "../../lib/text-agent-api";
import type { TextFormat, TextOperation } from "../../lib/types";

const sampleJson = `{
  "name": "text agent",
  "formats": ["json", "yaml", "toml", "xml", "properties"]
}`;

export function mountWorkbench(root: HTMLElement): void {
  root.innerHTML = `
    <main class="workbench">
      <aside class="tool-rail" aria-label="Tools">
        <button class="tool-button is-active" data-tool="format">Format</button>
        <button class="tool-button" data-tool="jq">jq</button>
        <button class="tool-button" data-tool="diff">Diff</button>
      </aside>
      <section class="editor-pane">
        <header class="pane-toolbar">
          <select id="format-select" aria-label="Text format">
            <option value="json">JSON</option>
            <option value="yaml">YAML</option>
            <option value="toml">TOML</option>
            <option value="xml">XML</option>
            <option value="properties">properties</option>
          </select>
          <button id="format-button">Format</button>
          <button id="minify-button">Minify</button>
        </header>
        <div id="primary-editor" class="editor-surface"></div>
      </section>
      <section class="output-pane">
        <header class="pane-toolbar">
          <span>Output</span>
        </header>
        <pre id="output" class="output-surface"></pre>
      </section>
      <footer id="status-bar" class="status-bar">Ready</footer>
    </main>
  `;

  const editorHost = root.querySelector<HTMLElement>("#primary-editor");
  const output = root.querySelector<HTMLPreElement>("#output");
  const status = root.querySelector<HTMLElement>("#status-bar");
  const formatSelect = root.querySelector<HTMLSelectElement>("#format-select");
  const formatButton = root.querySelector<HTMLButtonElement>("#format-button");
  const minifyButton = root.querySelector<HTMLButtonElement>("#minify-button");

  if (!editorHost || !output || !status || !formatSelect || !formatButton || !minifyButton) {
    throw new Error("Workbench failed to mount");
  }

  const editor = createEditor({ parent: editorHost, doc: sampleJson });

  const runFormat = async (operation: TextOperation) => {
    const format = formatSelect.value as TextFormat;
    const input = editor.state.doc.toString();

    status.textContent = `${operation} ${format}...`;

    try {
      const result = await textAgentApi.formatText({
        format,
        operation,
        input,
        options: {
          indent: 2,
          sortKeys: false,
        },
      });

      applyEditorDiagnostics(editor, result.diagnostics);

      if (result.ok && result.data) {
        output.textContent = result.data.output;
        status.textContent = "Done";
      } else {
        output.textContent = "";
        status.textContent = result.error?.message ?? "Command failed";
      }
    } catch (error) {
      output.textContent = "";
      status.textContent = error instanceof Error ? error.message : "Command failed";
    }
  };

  formatButton.addEventListener("click", () => void runFormat("format"));
  minifyButton.addEventListener("click", () => void runFormat("minify"));
}
