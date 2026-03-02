use std::fs;
use std::path::{Path, PathBuf};

use crate::models::ProcessOptions;

/// Generate the output file path based on options (rename pattern, output folder, etc.)
pub fn generate_output_path(source_path: &str, options: &ProcessOptions) -> String {
    let source = Path::new(source_path);
    let directory = if options.output_to_folder && !options.output_folder_path.is_empty() {
        PathBuf::from(&options.output_folder_path)
    } else {
        source.parent().unwrap_or(Path::new(".")).to_path_buf()
    };

    let filename = source
        .file_stem()
        .and_then(|s| s.to_str())
        .unwrap_or("output");
    let extension = source
        .extension()
        .and_then(|s| s.to_str())
        .unwrap_or("png");

    let new_filename = if options.enable_renaming && !options.overwrite_original {
        let pattern = if options.rename_pattern.is_empty() {
            "{filename}{suffix}".to_string()
        } else {
            options.rename_pattern.clone()
        };

        let now = chrono::Local::now();
        pattern
            .replace("{filename}", filename)
            .replace("{suffix}", &options.suffix)
            .replace("{prefix}", &options.prefix)
            .replace("{date}", &now.format("%Y%m%d").to_string())
            .replace("{time}", &now.format("%H%M%S").to_string())
    } else {
        filename.to_string()
    };

    directory
        .join(format!("{}.{}", new_filename, extension))
        .to_string_lossy()
        .to_string()
}

/// Set file timestamps (creation, modification, access).
pub fn set_timestamps(
    path: &str,
    creation: Option<&str>,
    modification: Option<&str>,
    access: Option<&str>,
) -> Result<(), String> {
    use filetime::FileTime;

    if let Some(mod_str) = modification {
        if let Ok(dt) = chrono::NaiveDateTime::parse_from_str(mod_str, "%Y-%m-%dT%H:%M:%S") {
            let ft = FileTime::from_unix_time(dt.and_utc().timestamp(), 0);
            filetime::set_file_mtime(path, ft).map_err(|e| e.to_string())?;
        }
    }

    if let Some(acc_str) = access {
        if let Ok(dt) = chrono::NaiveDateTime::parse_from_str(acc_str, "%Y-%m-%dT%H:%M:%S") {
            let ft = FileTime::from_unix_time(dt.and_utc().timestamp(), 0);
            filetime::set_file_atime(path, ft).map_err(|e| e.to_string())?;
        }
    }

    // Note: creation time is platform-specific.
    // filetime crate's set_file_handle_times only supports atime/mtime.
    // Creation time modification is not supported in this version.
    #[cfg(target_os = "windows")]
    if let Some(_cre_str) = creation {
        // Creation time setting requires Windows-specific APIs beyond filetime crate.
        // This is a known limitation - most use cases only need mtime/atime.
    }

    Ok(())
}

/// Create a backup of a file (.bak)
pub fn create_backup(path: &str) -> Result<(), String> {
    let backup_path = format!("{}.bak", path);
    if Path::new(&backup_path).exists() {
        fs::remove_file(&backup_path).map_err(|e| e.to_string())?;
    }
    fs::copy(path, &backup_path).map_err(|e| e.to_string())?;
    Ok(())
}

/// Format file size in human-readable form
pub fn format_file_size(bytes: u64) -> String {
    let suffixes = ["B", "KB", "MB", "GB"];
    let mut size = bytes as f64;
    let mut idx = 0;
    while (size / 1024.0).round() >= 1.0 && idx < suffixes.len() - 1 {
        size /= 1024.0;
        idx += 1;
    }
    format!("{:.1}{}", size, suffixes[idx])
}

/// Write a log entry to process_log.csv
pub fn write_log(
    log_path: &str,
    file_path: &str,
    status: &str,
    message: &str,
    original_dpi: &str,
    new_dpi: &str,
) -> Result<(), String> {
    use std::io::Write;

    let exists = Path::new(log_path).exists();
    let mut file = fs::OpenOptions::new()
        .create(true)
        .append(true)
        .open(log_path)
        .map_err(|e| e.to_string())?;

    if !exists {
        writeln!(file, "Timestamp,FilePath,Status,Message,OriginalDPI,NewDPI")
            .map_err(|e| e.to_string())?;
    }

    let now = chrono::Local::now().format("%Y-%m-%d %H:%M:%S").to_string();
    writeln!(
        file,
        "{},{},{},{},{},{}",
        now,
        csv_escape(file_path),
        status,
        csv_escape(message),
        original_dpi,
        new_dpi
    )
    .map_err(|e| e.to_string())?;

    Ok(())
}

fn csv_escape(s: &str) -> String {
    if s.contains(',') || s.contains('"') || s.contains('\n') {
        format!("\"{}\"", s.replace('"', "\"\""))
    } else {
        s.to_string()
    }
}
