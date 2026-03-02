mod commands;
mod dpi;
mod file_ops;
mod models;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_fs::init())
        .invoke_handler(tauri::generate_handler![
            commands::load_image_info,
            commands::process_images,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
