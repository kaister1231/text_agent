import { invoke } from "@tauri-apps/api/core";
import type {
  CompareTextData,
  CompareTextPayload,
  FormatTextData,
  FormatTextPayload,
  RunJqData,
  RunJqPayload,
  TextAgentResult,
} from "./types";

export const textAgentApi = {
  formatText(payload: FormatTextPayload) {
    return invoke<TextAgentResult<FormatTextData>>("format_text", { payload });
  },

  runJq(payload: RunJqPayload) {
    return invoke<TextAgentResult<RunJqData>>("run_jq", { payload });
  },

  compareText(payload: CompareTextPayload) {
    return invoke<TextAgentResult<CompareTextData>>("compare_text", { payload });
  },
};
