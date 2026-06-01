use crate::commands::format::{FormatTextPayload, TextOperation};

pub fn format_json(payload: &FormatTextPayload) -> Result<String, String> {
    let value: serde_json::Value =
        serde_json::from_str(&payload.input).map_err(|error| error.to_string())?;

    match payload.operation {
        TextOperation::Format => serde_json::to_string_pretty(&value).map_err(|error| error.to_string()),
        TextOperation::Minify => serde_json::to_string(&value).map_err(|error| error.to_string()),
    }
}
