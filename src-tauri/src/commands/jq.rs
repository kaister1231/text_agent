use serde::{Deserialize, Serialize};

use crate::models::TextAgentResult;

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct RunJqPayload {
    pub input: String,
    pub filter: String,
}

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct RunJqData {
    pub output: String,
}

#[tauri::command]
pub fn run_jq(payload: RunJqPayload) -> TextAgentResult<RunJqData> {
    let filter = payload.filter.trim();

    if filter.is_empty() || filter == "." {
        return TextAgentResult::success(RunJqData {
            output: payload.input,
        });
    }

    TextAgentResult::failure(
        "jq_not_implemented",
        "jq execution is reserved for the next milestone",
    )
}
