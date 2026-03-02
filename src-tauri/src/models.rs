use serde::{Deserialize, Serialize};

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq)]
pub enum ProcessStatus {
    Ready,
    Processing,
    Success,
    Error,
    Skipped,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ImageInfo {
    pub file_path: String,
    pub file_name: String,
    pub original_dpi_x: f64,
    pub original_dpi_y: f64,
    pub new_dpi: Option<f64>,
    pub size: String,
    pub status: ProcessStatus,
    pub message: String,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ProcessOptions {
    pub enable_dpi_change: bool,
    pub target_dpi: f64,
    pub enable_time_change: bool,
    pub creation_time: Option<String>,
    pub modification_time: Option<String>,
    pub access_time: Option<String>,
    pub output_to_folder: bool,
    pub output_folder_path: String,
    pub overwrite_original: bool,
    pub create_backup: bool,
    pub enable_renaming: bool,
    pub suffix: String,
    pub prefix: String,
    pub rename_pattern: String,
    pub enable_logging: bool,
}

#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct ProcessResult {
    pub file_path: String,
    pub status: ProcessStatus,
    pub message: String,
    pub new_dpi: Option<f64>,
}
