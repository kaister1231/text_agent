mod json;

use crate::commands::format::{FormatTextPayload, TextFormat};
use crate::models::Diagnostic;

#[derive(Debug)]
pub struct FormatFailure {
    pub code: String,
    pub message: String,
    pub diagnostics: Vec<Diagnostic>,
}

impl FormatFailure {
    pub fn unsupported(format_name: &str) -> Self {
        Self {
            code: "format_not_implemented".to_string(),
            message: format!("{format_name} formatting is not implemented yet"),
            diagnostics: Vec::new(),
        }
    }
}

pub fn format_text(payload: &FormatTextPayload) -> Result<String, FormatFailure> {
    match payload.format {
        TextFormat::Json => json::format_json(payload),
        TextFormat::Yaml => Err(FormatFailure::unsupported("YAML")),
        TextFormat::Toml => Err(FormatFailure::unsupported("TOML")),
        TextFormat::Xml => Err(FormatFailure::unsupported("XML")),
        TextFormat::Properties => Err(FormatFailure::unsupported("properties")),
    }
}
