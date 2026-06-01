mod commands;
mod formats;
mod models;

pub fn run() {
    tauri::Builder::default()
        .invoke_handler(tauri::generate_handler![
            commands::format::format_text,
            commands::jq::run_jq,
            commands::diff::compare_text
        ])
        .run(tauri::generate_context!())
        .expect("error while running text agent");
}
