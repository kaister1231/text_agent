use serde::{Deserialize, Serialize};

use crate::models::TextAgentResult;

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct CompareTextPayload {
    pub left: String,
    pub right: String,
}

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct CompareTextData {
    pub equal: bool,
    pub hunks: Vec<DiffHunk>,
}

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct DiffHunk {
    pub kind: DiffHunkKind,
    pub left_start: usize,
    pub left_end: usize,
    pub right_start: usize,
    pub right_end: usize,
}

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
pub enum DiffHunkKind {
    Equal,
    Insert,
    Delete,
    Replace,
}

#[tauri::command]
pub fn compare_text(payload: CompareTextPayload) -> TextAgentResult<CompareTextData> {
    TextAgentResult::success(CompareTextData {
        equal: payload.left == payload.right,
        hunks: Vec::new(),
    })
}
