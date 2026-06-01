export type TextFormat = "json" | "yaml" | "toml" | "xml" | "properties";

export type TextOperation = "format" | "minify";

export interface Diagnostic {
  message: string;
  line?: number;
  column?: number;
  severity: "info" | "warning" | "error";
}

export interface TextAgentError {
  code: string;
  message: string;
}

export interface TextAgentResult<T> {
  ok: boolean;
  data?: T;
  error?: TextAgentError;
  diagnostics: Diagnostic[];
}

export interface FormatTextPayload {
  format: TextFormat;
  operation: TextOperation;
  input: string;
  options: {
    indent: number;
    sortKeys: boolean;
  };
}

export interface FormatTextData {
  output: string;
}

export interface RunJqPayload {
  input: string;
  filter: string;
}

export interface RunJqData {
  output: string;
}

export interface CompareTextPayload {
  left: string;
  right: string;
}

export interface CompareTextData {
  equal: boolean;
  hunks: DiffHunk[];
}

export interface DiffHunk {
  kind: "equal" | "insert" | "delete" | "replace";
  leftStart: number;
  leftEnd: number;
  rightStart: number;
  rightEnd: number;
}
