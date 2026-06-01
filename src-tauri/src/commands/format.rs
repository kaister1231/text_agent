use serde::{Deserialize, Serialize};

use crate::formats;
use crate::models::TextAgentResult;

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct FormatTextPayload {
    pub format: TextFormat,
    pub operation: TextOperation,
    pub input: String,
    pub options: FormatOptions,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
pub enum TextFormat {
    Json,
    Yaml,
    Toml,
    Xml,
    Properties,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
pub enum TextOperation {
    Format,
    Minify,
}

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct FormatOptions {
    pub indent: usize,
    pub sort_keys: bool,
}

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct FormatTextData {
    pub output: String,
}

#[tauri::command]
pub fn format_text(payload: FormatTextPayload) -> TextAgentResult<FormatTextData> {
    match formats::format_text(&payload) {
        Ok(output) => TextAgentResult::success(FormatTextData { output }),
        Err(error) => TextAgentResult::failure_with_diagnostics(
            error.code,
            error.message,
            error.diagnostics,
        ),
    }
}
