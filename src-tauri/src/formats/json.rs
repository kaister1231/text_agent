use crate::commands::format::{FormatTextPayload, TextOperation};
use crate::formats::FormatFailure;
use crate::models::{Diagnostic, DiagnosticSeverity};

pub fn format_json(payload: &FormatTextPayload) -> Result<String, FormatFailure> {
    let value: serde_json::Value = serde_json::from_str(&payload.input).map_err(|error| {
        let line = non_zero_position(error.line());
        let column = non_zero_position(error.column());
        let message = format!("Invalid JSON: {error}");

        FormatFailure {
            code: "invalid_json".to_string(),
            message: message.clone(),
            diagnostics: vec![Diagnostic {
                message,
                line,
                column,
                severity: DiagnosticSeverity::Error,
            }],
        }
    })?;

    match payload.operation {
        TextOperation::Format => serde_json::to_string_pretty(&value).map_err(json_write_failure),
        TextOperation::Minify => serde_json::to_string(&value).map_err(json_write_failure),
    }
}

fn non_zero_position(value: usize) -> Option<usize> {
    if value == 0 {
        None
    } else {
        Some(value)
    }
}

fn json_write_failure(error: serde_json::Error) -> FormatFailure {
    FormatFailure {
        code: "json_write_failed".to_string(),
        message: error.to_string(),
        diagnostics: Vec::new(),
    }
}
