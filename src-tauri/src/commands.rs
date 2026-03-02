use std::fs;
use std::path::Path;

use crate::dpi;
use crate::file_ops;
use crate::models::{ImageInfo, ProcessOptions, ProcessResult, ProcessStatus};

#[tauri::command]
pub fn load_image_info(path: String) -> Result<ImageInfo, String> {
    if !Path::new(&path).exists() {
        return Err(format!("File not found: {}", path));
    }

    let file_name = Path::new(&path)
        .file_name()
        .and_then(|n| n.to_str())
        .unwrap_or("unknown")
        .to_string();

    let metadata = fs::metadata(&path).map_err(|e| e.to_string())?;
    let size = file_ops::format_file_size(metadata.len());

    let (dpi_x, dpi_y) = match dpi::read_dpi(&path) {
        Ok(d) => d,
        Err(_) => (72.0, 72.0),
    };

    Ok(ImageInfo {
        file_path: path,
        file_name,
        original_dpi_x: dpi_x,
        original_dpi_y: dpi_y,
        new_dpi: None,
        size,
        status: ProcessStatus::Ready,
        message: String::new(),
    })
}

#[tauri::command]
pub fn process_images(
    paths: Vec<String>,
    options: ProcessOptions,
) -> Vec<ProcessResult> {
    let log_path = if options.enable_logging {
        let exe_dir = std::env::current_exe()
            .ok()
            .and_then(|p| p.parent().map(|d| d.to_path_buf()))
            .unwrap_or_else(|| std::env::current_dir().unwrap_or_default());
        Some(exe_dir.join("process_log.csv").to_string_lossy().to_string())
    } else {
        None
    };

    paths
        .iter()
        .map(|path| process_single_image(path, &options, log_path.as_deref()))
        .collect()
}

fn process_single_image(
    path: &str,
    options: &ProcessOptions,
    log_path: Option<&str>,
) -> ProcessResult {
    let make_result = |status: ProcessStatus, msg: String, new_dpi: Option<f64>| -> ProcessResult {
        // Log if enabled
        if let Some(lp) = log_path {
            let original_dpi = match dpi::read_dpi(path) {
                Ok((x, y)) => format!("{}x{}", x, y),
                Err(_) => "unknown".to_string(),
            };
            let new_dpi_str = new_dpi.map(|d| d.to_string()).unwrap_or_default();
            let _ = file_ops::write_log(
                lp,
                path,
                &format!("{:?}", status),
                &msg,
                &original_dpi,
                &new_dpi_str,
            );
        }
        ProcessResult {
            file_path: path.to_string(),
            status,
            message: msg,
            new_dpi,
        }
    };

    // Generate output path
    let target_path = file_ops::generate_output_path(path, options);

    // Ensure output directory exists
    if let Some(parent) = Path::new(&target_path).parent() {
        if !parent.exists() {
            if let Err(e) = fs::create_dir_all(parent) {
                return make_result(ProcessStatus::Error, e.to_string(), None);
            }
        }
    }

    // Create backup if overwriting
    if options.overwrite_original && options.create_backup {
        if let Err(e) = file_ops::create_backup(path) {
            return make_result(
                ProcessStatus::Error,
                format!("Backup failed: {}", e),
                None,
            );
        }
    }

    // Process DPI change
    if options.enable_dpi_change {
        if let Err(e) = dpi::write_dpi(path, &target_path, options.target_dpi) {
            return make_result(ProcessStatus::Error, format!("DPI change failed: {}", e), None);
        }
    } else {
        // Just copy if no DPI change
        if path != target_path {
            if let Err(e) = fs::copy(path, &target_path) {
                return make_result(ProcessStatus::Error, format!("Copy failed: {}", e), None);
            }
        }
    }

    // Set timestamps
    if options.enable_time_change {
        if let Err(e) = file_ops::set_timestamps(
            &target_path,
            options.creation_time.as_deref(),
            options.modification_time.as_deref(),
            options.access_time.as_deref(),
        ) {
            return make_result(
                ProcessStatus::Error,
                format!("Timestamp change failed: {}", e),
                Some(options.target_dpi),
            );
        }
    }

    make_result(
        ProcessStatus::Success,
        "Success".to_string(),
        if options.enable_dpi_change {
            Some(options.target_dpi)
        } else {
            None
        },
    )
}
