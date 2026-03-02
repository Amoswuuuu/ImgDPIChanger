import { invoke } from "@tauri-apps/api/core";

export interface ImageInfo {
  file_path: string;
  file_name: string;
  original_dpi_x: number;
  original_dpi_y: number;
  new_dpi: number | null;
  size: string;
  status: "Ready" | "Processing" | "Success" | "Error" | "Skipped";
  message: string;
}

export interface ProcessOptions {
  enable_dpi_change: boolean;
  target_dpi: number;
  enable_time_change: boolean;
  creation_time: string | null;
  modification_time: string | null;
  access_time: string | null;
  output_to_folder: boolean;
  output_folder_path: string;
  overwrite_original: boolean;
  create_backup: boolean;
  enable_renaming: boolean;
  suffix: string;
  prefix: string;
  rename_pattern: string;
  enable_logging: boolean;
}

export interface ProcessResult {
  file_path: string;
  status: "Ready" | "Processing" | "Success" | "Error" | "Skipped";
  message: string;
  new_dpi: number | null;
}

export async function loadImageInfo(path: string): Promise<ImageInfo> {
  return invoke<ImageInfo>("load_image_info", { path });
}

export async function processImages(
  paths: string[],
  options: ProcessOptions
): Promise<ProcessResult[]> {
  return invoke<ProcessResult[]>("process_images", { paths, options });
}
