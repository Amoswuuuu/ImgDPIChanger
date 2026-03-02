use std::fs;
use std::io::{Read, Seek, SeekFrom};
use std::path::Path;

/// Read DPI from an image file. Returns (dpi_x, dpi_y).
pub fn read_dpi(path: &str) -> Result<(f64, f64), String> {
    let ext = Path::new(path)
        .extension()
        .and_then(|e| e.to_str())
        .unwrap_or("")
        .to_lowercase();

    match ext.as_str() {
        "png" => read_png_dpi(path),
        "jpg" | "jpeg" => read_jpeg_dpi(path),
        "bmp" => read_bmp_dpi(path),
        "tiff" | "tif" => read_tiff_dpi(path),
        "gif" => Ok((72.0, 72.0)),
        _ => Err(format!("Unsupported format: {}", ext)),
    }
}

/// Write DPI to an image file.
pub fn write_dpi(input_path: &str, output_path: &str, target_dpi: f64) -> Result<(), String> {
    let ext = Path::new(input_path)
        .extension()
        .and_then(|e| e.to_str())
        .unwrap_or("")
        .to_lowercase();

    match ext.as_str() {
        "png" => write_png_dpi(input_path, output_path, target_dpi),
        "jpg" | "jpeg" => write_jpeg_dpi(input_path, output_path, target_dpi),
        "bmp" => write_bmp_dpi(input_path, output_path, target_dpi),
        "tiff" | "tif" => write_tiff_dpi(input_path, output_path, target_dpi),
        "gif" => {
            fs::copy(input_path, output_path).map_err(|e| e.to_string())?;
            Ok(())
        }
        _ => Err(format!("Unsupported format: {}", ext)),
    }
}

// ==================== PNG ====================

fn read_png_dpi(path: &str) -> Result<(f64, f64), String> {
    let file = fs::File::open(path).map_err(|e| e.to_string())?;
    let decoder = png::Decoder::new(file);
    let reader = decoder.read_info().map_err(|e| e.to_string())?;
    let info = reader.info();

    match info.pixel_dims {
        Some(dims) => {
            if dims.unit == png::Unit::Meter {
                let dpi_x = dims.xppu as f64 / 39.3701;
                let dpi_y = dims.yppu as f64 / 39.3701;
                Ok((round2(dpi_x), round2(dpi_y)))
            } else {
                Ok((72.0, 72.0))
            }
        }
        None => Ok((72.0, 72.0)),
    }
}

fn write_png_dpi(input_path: &str, output_path: &str, target_dpi: f64) -> Result<(), String> {
    let data = fs::read(input_path).map_err(|e| e.to_string())?;

    // Validate PNG signature
    if data.len() < 8 || &data[0..8] != b"\x89PNG\r\n\x1a\n" {
        return Err("Invalid PNG file".to_string());
    }

    let ppm = (target_dpi * 39.3701).round() as u32;

    // Build pHYs chunk: 4 bytes xppu + 4 bytes yppu + 1 byte unit(1=meter)
    let mut phys_data = Vec::with_capacity(9);
    phys_data.extend_from_slice(&ppm.to_be_bytes());
    phys_data.extend_from_slice(&ppm.to_be_bytes());
    phys_data.push(1); // unit = meter

    let phys_chunk = build_png_chunk(b"pHYs", &phys_data);

    // Parse chunks, remove existing pHYs, insert new one after IHDR
    let mut output = Vec::new();
    output.extend_from_slice(&data[0..8]); // PNG signature

    let mut pos = 8usize;
    let mut inserted = false;

    while pos + 8 <= data.len() {
        let chunk_len = u32::from_be_bytes([data[pos], data[pos + 1], data[pos + 2], data[pos + 3]]) as usize;
        let chunk_type = &data[pos + 4..pos + 8];
        let total_chunk_size = 4 + 4 + chunk_len + 4; // length + type + data + crc

        if pos + total_chunk_size > data.len() {
            break;
        }

        if chunk_type == b"pHYs" {
            // Skip existing pHYs
            pos += total_chunk_size;
            continue;
        }

        // Copy this chunk
        output.extend_from_slice(&data[pos..pos + total_chunk_size]);

        // Insert pHYs right after IHDR
        if chunk_type == b"IHDR" && !inserted {
            output.extend_from_slice(&phys_chunk);
            inserted = true;
        }

        pos += total_chunk_size;
    }

    fs::write(output_path, &output).map_err(|e| e.to_string())?;
    Ok(())
}

/// Build a PNG chunk with proper CRC
fn build_png_chunk(chunk_type: &[u8; 4], data: &[u8]) -> Vec<u8> {
    let mut chunk = Vec::new();
    chunk.extend_from_slice(&(data.len() as u32).to_be_bytes()); // length
    chunk.extend_from_slice(chunk_type); // type
    chunk.extend_from_slice(data); // data

    // CRC32 over type + data
    let crc = png_crc32(chunk_type, data);
    chunk.extend_from_slice(&crc.to_be_bytes());
    chunk
}

/// Compute CRC32 for PNG chunk (over type + data)
fn png_crc32(chunk_type: &[u8], data: &[u8]) -> u32 {
    let mut crc: u32 = 0xFFFFFFFF;
    for &byte in chunk_type.iter().chain(data.iter()) {
        let idx = ((crc ^ byte as u32) & 0xFF) as usize;
        crc = CRC_TABLE[idx] ^ (crc >> 8);
    }
    crc ^ 0xFFFFFFFF
}

static CRC_TABLE: [u32; 256] = {
    let mut table = [0u32; 256];
    let mut n = 0usize;
    while n < 256 {
        let mut c = n as u32;
        let mut k = 0;
        while k < 8 {
            if c & 1 != 0 {
                c = 0xEDB88320 ^ (c >> 1);
            } else {
                c >>= 1;
            }
            k += 1;
        }
        table[n] = c;
        n += 1;
    }
    table
};

// ==================== JPEG ====================

fn read_jpeg_dpi(path: &str) -> Result<(f64, f64), String> {
    let data = fs::read(path).map_err(|e| e.to_string())?;

    if let Some((dpi_x, dpi_y)) = read_jfif_density(&data) {
        if dpi_x > 0.0 && dpi_y > 0.0 {
            return Ok((round2(dpi_x), round2(dpi_y)));
        }
    }

    Ok((72.0, 72.0))
}

fn read_jfif_density(data: &[u8]) -> Option<(f64, f64)> {
    let mut i = 0;
    while i + 1 < data.len() {
        if data[i] == 0xFF && data[i + 1] == 0xE0 {
            if i + 4 + 5 <= data.len() {
                let marker_start = i + 4;
                if &data[marker_start..marker_start + 5] == b"JFIF\0" {
                    let unit_offset = marker_start + 7;
                    if unit_offset + 5 <= data.len() {
                        let unit = data[unit_offset];
                        let x_density =
                            u16::from_be_bytes([data[unit_offset + 1], data[unit_offset + 2]]);
                        let y_density =
                            u16::from_be_bytes([data[unit_offset + 3], data[unit_offset + 4]]);

                        match unit {
                            1 => return Some((x_density as f64, y_density as f64)),
                            2 => return Some((x_density as f64 * 2.54, y_density as f64 * 2.54)),
                            _ => return Some((72.0, 72.0)),
                        }
                    }
                }
            }
            break;
        }
        i += 1;
    }
    None
}

fn write_jpeg_dpi(input_path: &str, output_path: &str, target_dpi: f64) -> Result<(), String> {
    let mut data = fs::read(input_path).map_err(|e| e.to_string())?;
    let dpi_u16 = target_dpi.round() as u16;

    let mut i = 0;
    let mut modified = false;
    while i + 1 < data.len() {
        if data[i] == 0xFF && data[i + 1] == 0xE0 {
            let marker_start = i + 4;
            if marker_start + 12 <= data.len() && &data[marker_start..marker_start + 5] == b"JFIF\0"
            {
                let unit_offset = marker_start + 7;
                if unit_offset + 5 <= data.len() {
                    data[unit_offset] = 1;
                    let x_bytes = dpi_u16.to_be_bytes();
                    data[unit_offset + 1] = x_bytes[0];
                    data[unit_offset + 2] = x_bytes[1];
                    data[unit_offset + 3] = x_bytes[0];
                    data[unit_offset + 4] = x_bytes[1];
                    modified = true;
                }
            }
            break;
        }
        i += 1;
    }

    if !modified {
        if data.len() >= 2 && data[0] == 0xFF && data[1] == 0xD8 {
            let dpi_bytes = dpi_u16.to_be_bytes();
            let mut jfif = vec![
                0xFF, 0xE0,
                0x00, 0x10,
                b'J', b'F', b'I', b'F', 0x00,
                0x01, 0x02,
                0x01,
                dpi_bytes[0], dpi_bytes[1],
                dpi_bytes[0], dpi_bytes[1],
                0x00, 0x00,
            ];
            let rest = data[2..].to_vec();
            data.truncate(2);
            data.append(&mut jfif);
            data.extend_from_slice(&rest);
        }
    }

    fs::write(output_path, &data).map_err(|e| e.to_string())?;
    Ok(())
}

// ==================== BMP ====================

fn read_bmp_dpi(path: &str) -> Result<(f64, f64), String> {
    let mut file = fs::File::open(path).map_err(|e| e.to_string())?;
    let mut header = [0u8; 54];
    file.read_exact(&mut header).map_err(|e| e.to_string())?;

    let xppm = u32::from_le_bytes([header[38], header[39], header[40], header[41]]);
    let yppm = u32::from_le_bytes([header[42], header[43], header[44], header[45]]);

    if xppm == 0 || yppm == 0 {
        return Ok((96.0, 96.0));
    }

    let dpi_x = xppm as f64 / 39.3701;
    let dpi_y = yppm as f64 / 39.3701;
    Ok((round2(dpi_x), round2(dpi_y)))
}

fn write_bmp_dpi(input_path: &str, output_path: &str, target_dpi: f64) -> Result<(), String> {
    let mut data = fs::read(input_path).map_err(|e| e.to_string())?;

    if data.len() < 54 {
        return Err("Invalid BMP file".to_string());
    }

    let ppm = (target_dpi * 39.3701).round() as u32;
    let ppm_bytes = ppm.to_le_bytes();

    data[38..42].copy_from_slice(&ppm_bytes);
    data[42..46].copy_from_slice(&ppm_bytes);

    fs::write(output_path, &data).map_err(|e| e.to_string())?;
    Ok(())
}

// ==================== TIFF ====================

fn read_tiff_dpi(path: &str) -> Result<(f64, f64), String> {
    let file = fs::File::open(path).map_err(|e| e.to_string())?;
    let mut buf_reader = std::io::BufReader::new(file);

    let mut header = [0u8; 8];
    buf_reader.read_exact(&mut header).map_err(|e| e.to_string())?;

    let big_endian = &header[0..2] == b"MM";

    let read_u16 = |bytes: &[u8]| -> u16 {
        if big_endian { u16::from_be_bytes([bytes[0], bytes[1]]) }
        else { u16::from_le_bytes([bytes[0], bytes[1]]) }
    };

    let read_u32 = |bytes: &[u8]| -> u32 {
        if big_endian { u32::from_be_bytes([bytes[0], bytes[1], bytes[2], bytes[3]]) }
        else { u32::from_le_bytes([bytes[0], bytes[1], bytes[2], bytes[3]]) }
    };

    let ifd_offset = read_u32(&header[4..8]);
    buf_reader.seek(SeekFrom::Start(ifd_offset as u64)).map_err(|e| e.to_string())?;

    let mut count_buf = [0u8; 2];
    buf_reader.read_exact(&mut count_buf).map_err(|e| e.to_string())?;
    let entry_count = read_u16(&count_buf);

    let mut x_res: Option<f64> = None;
    let mut y_res: Option<f64> = None;
    let mut res_unit: u16 = 2;

    for _ in 0..entry_count {
        let mut entry = [0u8; 12];
        buf_reader.read_exact(&mut entry).map_err(|e| e.to_string())?;

        let tag = read_u16(&entry[0..2]);
        let field_type = read_u16(&entry[2..4]);
        let value_offset = read_u32(&entry[8..12]);

        match tag {
            282 | 283 => {
                if field_type == 5 {
                    let pos = buf_reader.stream_position().map_err(|e| e.to_string())?;
                    buf_reader.seek(SeekFrom::Start(value_offset as u64)).map_err(|e| e.to_string())?;
                    let mut rat = [0u8; 8];
                    buf_reader.read_exact(&mut rat).map_err(|e| e.to_string())?;
                    let num = read_u32(&rat[0..4]);
                    let den = read_u32(&rat[4..8]);
                    if den > 0 {
                        let val = num as f64 / den as f64;
                        if tag == 282 { x_res = Some(val); } else { y_res = Some(val); }
                    }
                    buf_reader.seek(SeekFrom::Start(pos)).map_err(|e| e.to_string())?;
                }
            }
            296 => { res_unit = value_offset as u16; }
            _ => {}
        }
    }

    let (dpi_x, dpi_y) = match (x_res, y_res) {
        (Some(x), Some(y)) => {
            if res_unit == 3 { (x * 2.54, y * 2.54) } else { (x, y) }
        }
        _ => (72.0, 72.0),
    };

    Ok((round2(dpi_x), round2(dpi_y)))
}

fn write_tiff_dpi(input_path: &str, output_path: &str, target_dpi: f64) -> Result<(), String> {
    let img = image::open(input_path).map_err(|e| e.to_string())?;
    let mut output_file = fs::File::create(output_path).map_err(|e| e.to_string())?;
    let dpi_u32 = target_dpi.round() as u32;
    let color_type = img.color();

    let encoder = image::codecs::tiff::TiffEncoder::new(&mut output_file);

    match color_type {
        image::ColorType::Rgba8 => {
            let rgba = img.to_rgba8();
            let (w, h) = rgba.dimensions();
            encoder.encode(&rgba, w, h, color_type.into())
                .map_err(|e: image::ImageError| e.to_string())?;
        }
        _ => {
            let rgb = img.to_rgb8();
            let (w, h) = rgb.dimensions();
            encoder.encode(&rgb, w, h, image::ExtendedColorType::Rgb8)
                .map_err(|e: image::ImageError| e.to_string())?;
        }
    }

    drop(output_file);

    // Patch the resolution tags in the written file
    let mut data = fs::read(output_path).map_err(|e| e.to_string())?;
    patch_tiff_resolution(&mut data, dpi_u32)?;
    fs::write(output_path, &data).map_err(|e| e.to_string())?;

    Ok(())
}

fn patch_tiff_resolution(data: &mut Vec<u8>, dpi: u32) -> Result<(), String> {
    if data.len() < 8 {
        return Err("Invalid TIFF data".to_string());
    }

    let big_endian = &data[0..2] == b"MM";

    let read_u16 = |d: &[u8]| -> u16 {
        if big_endian { u16::from_be_bytes([d[0], d[1]]) }
        else { u16::from_le_bytes([d[0], d[1]]) }
    };

    let read_u32 = |d: &[u8]| -> u32 {
        if big_endian { u32::from_be_bytes([d[0], d[1], d[2], d[3]]) }
        else { u32::from_le_bytes([d[0], d[1], d[2], d[3]]) }
    };

    let write_u32 = |d: &mut [u8], val: u32| {
        let bytes = if big_endian { val.to_be_bytes() } else { val.to_le_bytes() };
        d[0..4].copy_from_slice(&bytes);
    };

    let write_u16 = |d: &mut [u8], val: u16| {
        let bytes = if big_endian { val.to_be_bytes() } else { val.to_le_bytes() };
        d[0..2].copy_from_slice(&bytes);
    };

    let ifd_offset = read_u32(&data[4..8]) as usize;
    if ifd_offset + 2 > data.len() {
        return Err("Invalid IFD offset".to_string());
    }

    let entry_count = read_u16(&data[ifd_offset..ifd_offset + 2]) as usize;
    let entries_start = ifd_offset + 2;

    for i in 0..entry_count {
        let offset = entries_start + i * 12;
        if offset + 12 > data.len() { break; }

        let tag = read_u16(&data[offset..offset + 2]);

        match tag {
            282 | 283 => {
                let value_offset = read_u32(&data[offset + 8..offset + 12]) as usize;
                if value_offset + 8 <= data.len() {
                    write_u32(&mut data[value_offset..value_offset + 4], dpi);
                    write_u32(&mut data[value_offset + 4..value_offset + 8], 1);
                }
            }
            296 => {
                write_u16(&mut data[offset + 8..offset + 10], 2);
            }
            _ => {}
        }
    }

    Ok(())
}

fn round2(val: f64) -> f64 {
    (val * 100.0).round() / 100.0
}
