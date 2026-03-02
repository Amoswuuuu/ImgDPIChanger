# 📦 ImgDPIChanger - Project Information

## 🎯 Project Overview

ImgDPIChanger is a lightweight, cross-platform desktop application for batch modifying image DPI (Dots Per Inch) metadata. Built with modern web technologies (React + TypeScript) and Rust, it provides a fast and intuitive user experience.

## 🏗️ Architecture

```
┌─────────────────────────────────────────┐
│           Frontend (React)              │
│  ┌─────────────────────────────────┐   │
│  │  UI Components (TSX)            │   │
│  │  - TopBar, FileList, Settings   │   │
│  │  - StatusBar, Dialogs           │   │
│  └─────────────────────────────────┘   │
│  ┌─────────────────────────────────┐   │
│  │  State Management (Zustand)     │   │
│  │  - Images, Options, Progress    │   │
│  └─────────────────────────────────┘   │
│  ┌─────────────────────────────────┐   │
│  │  i18n (i18next)                 │   │
│  │  - English, Chinese             │   │
│  └─────────────────────────────────┘   │
└─────────────────────────────────────────┘
                    ↕ Tauri IPC
┌─────────────────────────────────────────┐
│           Backend (Rust)                │
│  ┌─────────────────────────────────┐   │
│  │  Commands (Tauri)               │   │
│  │  - load_image_info              │   │
│  │  - process_images               │   │
│  └─────────────────────────────────┘   │
│  ┌─────────────────────────────────┐   │
│  │  DPI Module                     │   │
│  │  - read_dpi, write_dpi          │   │
│  │  - PNG, JPEG, TIFF support      │   │
│  └─────────────────────────────────┘   │
│  ┌─────────────────────────────────┐   │
│  │  File Operations                │   │
│  │  - Rename, Backup, Timestamps   │   │
│  └─────────────────────────────────┘   │
└─────────────────────────────────────────┘
```

## 📁 Directory Structure

```
tauri-app/
├── src/                          # Frontend source code
│   ├── components/               # React components
│   │   ├── TopBar.tsx           # App header with title and language switcher
│   │   ├── FileList.tsx         # Image list table
│   │   ├── SettingsPanel.tsx    # Right sidebar settings
│   │   ├── DpiSettings.tsx      # DPI configuration
│   │   ├── OutputSettings.tsx   # Output options
│   │   ├── TimestampSettings.tsx # Timestamp options
│   │   ├── StatusBar.tsx        # Bottom status bar
│   │   ├── AboutDialog.tsx      # About dialog
│   │   └── ImagePreview.tsx     # Image preview (future)
│   ├── stores/                  # State management
│   │   └── useAppStore.ts       # Main Zustand store
│   ├── i18n/                    # Internationalization
│   │   ├── index.ts             # i18next configuration
│   │   ├── en-US.json           # English translations
│   │   └── zh-CN.json           # Chinese translations
│   ├── lib/                     # Utilities
│   │   ├── tauri.ts             # Tauri API wrappers
│   │   └── utils.ts             # Helper functions
│   ├── App.tsx                  # Main app component
│   ├── main.tsx                 # React entry point
│   └── index.css                # Global styles
├── src-tauri/                   # Backend source code
│   ├── src/
│   │   ├── main.rs              # Rust entry point
│   │   ├── lib.rs               # Library exports
│   │   ├── commands.rs          # Tauri command handlers
│   │   ├── dpi.rs               # DPI read/write logic
│   │   ├── file_ops.rs          # File operations
│   │   └── models.rs            # Data structures
│   ├── icons/                   # App icons
│   ├── capabilities/            # Tauri permissions
│   │   └── default.json         # Permission configuration
│   ├── Cargo.toml               # Rust dependencies
│   └── tauri.conf.json          # Tauri configuration
├── public/                      # Static assets
├── docs/                        # Documentation
├── .github/                     # GitHub workflows
│   └── workflows/
│       └── build.yml            # CI/CD pipeline
├── package.json                 # Node.js dependencies
├── tsconfig.json                # TypeScript configuration
├── vite.config.ts               # Vite configuration
├── tailwind.config.js           # Tailwind CSS configuration
├── README.md                    # English README
├── README_zh-CN.md              # Chinese README
├── CONTRIBUTING.md              # Contribution guide
├── CHANGELOG.md                 # Version history
├── LICENSE                      # MIT License
└── RELEASE_CHECKLIST.md         # Release checklist
```

## 🔧 Key Technologies

### Frontend
- **React 19**: UI framework
- **TypeScript 5.8**: Type safety
- **Tailwind CSS 4**: Styling
- **Zustand**: State management
- **i18next**: Internationalization
- **Vite 7**: Build tool

### Backend
- **Rust 1.80+**: System programming language
- **Tauri 2.0**: Desktop app framework
- **image crate**: Image processing
- **img-parts crate**: Image metadata manipulation
- **serde**: Serialization/deserialization

## 🎨 Design Principles

1. **Simplicity**: Clean, intuitive interface
2. **Performance**: Fast startup and processing
3. **Cross-platform**: Works on Windows, macOS, Linux
4. **Lightweight**: Small binary size (~8 MB)
5. **Modern**: Latest web technologies
6. **Accessible**: Multi-language support

## 🔄 Data Flow

```
User Action (Drag/Click)
    ↓
React Component
    ↓
Zustand Store (addFiles)
    ↓
Tauri Command (load_image_info)
    ↓
Rust Backend (read DPI)
    ↓
Return ImageInfo
    ↓
Update Store State
    ↓
Re-render UI
```

## 🚀 Build Process

```
npm run tauri build
    ↓
1. Vite builds frontend (dist/)
    ↓
2. Cargo builds Rust backend (target/release/)
    ↓
3. Tauri bundles app
    ↓
4. Output: .exe, .dmg, .deb, .AppImage
```

## 📊 Performance Metrics

| Metric | Target | Actual |
|--------|--------|--------|
| Binary Size | < 10 MB | ~8 MB |
| Startup Time | < 1s | ~0.5s |
| Memory Usage | < 50 MB | ~40 MB |
| DPI Processing | > 100 images/s | ~150 images/s |

## 🔐 Security

- **Sandboxed**: Tauri's security model
- **Permissions**: Minimal required permissions
- **No telemetry**: No data collection
- **Open source**: Transparent code

## 🌍 Internationalization

Currently supported languages:
- English (en-US)
- Chinese Simplified (zh-CN)

To add a new language:
1. Create `src/i18n/[lang-code].json`
2. Add translations
3. Register in `src/i18n/index.ts`

## 🧪 Testing Strategy

- **Manual testing**: All features tested before release
- **Cross-platform**: Test on Windows, macOS, Linux
- **Edge cases**: Large files, special characters, etc.
- **Performance**: Batch processing stress tests

## 📈 Future Roadmap

- [ ] Image preview
- [ ] Batch resize
- [ ] Format conversion
- [ ] Watermarking
- [ ] Command-line interface
- [ ] Plugin system
- [ ] Cloud sync (optional)

## 🤝 Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

## 📄 License

MIT License - see [LICENSE](LICENSE) for details.

---

**Last Updated**: 2026-03-03  
**Version**: 2.0.0  
**Maintainer**: Amos
