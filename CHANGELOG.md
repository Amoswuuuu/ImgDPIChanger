# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.0.0] - 2026-03-03

### 🎉 Major Rewrite

Complete rewrite from WPF to Tauri + React + Rust for cross-platform support.

### ✨ Added

- **Cross-platform support**: Windows, macOS, and Linux
- **Modern UI**: React-based interface with Tailwind CSS
- **Drag & Drop**: Drag images directly into the window
- **Batch processing**: Process multiple images at once
- **Folder support**: Add entire folders of images
- **Multi-language**: English and Chinese (中文) interface
- **DPI modification**: Change DPI for JPEG, PNG, BMP, GIF, TIFF formats
- **File renaming**: Flexible naming patterns with prefix/suffix
- **Output options**: Overwrite or save to new folder
- **Backup support**: Create backups before overwriting
- **Timestamp control**: Modify file creation/modification/access times
- **CSV logging**: Optional logging for batch operations
- **Real-time progress**: Live status updates during processing

### 🚀 Performance

- **Smaller size**: ~8 MB (vs ~15 MB WPF version)
- **Faster startup**: ~0.5s (vs ~1.5s WPF version)
- **Lower memory**: ~40 MB (vs ~80 MB WPF version)

### 🛠️ Technical Stack

- Frontend: React 19 + TypeScript + Tailwind CSS
- Backend: Rust + Tauri 2.0
- State Management: Zustand
- Internationalization: i18next
- Image Processing: Rust `image` crate + `img-parts`

### 🐛 Fixed

- Fixed drag-drop duplicate file issue caused by React.StrictMode
- Improved file path handling for cross-platform compatibility
- Optimized batch state updates for better performance

### 📝 Documentation

- Added comprehensive README in English and Chinese
- Added CONTRIBUTING guide
- Added QA document with debugging process
- Added MIT License

---

## [1.1.0] - 2025-01-15 (WPF Version)

### Added
- Material Design UI
- Multi-language support (English/Chinese)
- Batch DPI modification
- File timestamp modification
- CSV logging

### Changed
- Migrated from .NET Framework 4.8 to .NET 8.0

---

## [1.0.0] - 2025-01-15 (WPF Version)

### Added
- Initial release
- Basic DPI modification for images
- Windows-only WPF application

---

[2.0.0]: https://github.com/Amoswuuuu/ImgDPIChanger/releases/tag/v2.0.0
[1.1.0]: https://github.com/Amoswuuuu/ImgDPIChanger/releases/tag/v1.1.0
[1.0.0]: https://github.com/Amoswuuuu/ImgDPIChanger/releases/tag/v1.0.0
