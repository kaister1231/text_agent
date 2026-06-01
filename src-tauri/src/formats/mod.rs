mod json;

use crate::commands::format::{FormatTextPayload, TextFormat};

pub fn format_text(payload: &FormatTextPayload) -> Result<String, String> {
    match payload.format {
        TextFormat::Json => json::format_json(payload),
        TextFormat::Yaml => Err("YAML formatting is not implemented yet".to_string()),
        TextFormat::Toml => Err("TOML formatting is not implemented yet".to_string()),
        TextFormat::Xml => Err("XML formatting is not implemented yet".to_string()),
        TextFormat::Properties => Err("properties formatting is not implemented yet".to_string()),
    }
}
