# ⚡ Quick Start Guide

## 🚀 For Users

### Download and Install

1. Go to [Releases](https://github.com/yourusername/ImgDPIChanger/releases)
2. Download the installer for your platform:
   - **Windows**: `ImgDPIChanger_2.0.0_x64_en-US.msi`
   - **macOS**: `ImgDPIChanger_2.0.0_x64.dmg`
   - **Linux**: `img-dpi-changer_2.0.0_amd64.deb`
3. Run the installer
4. Launch ImgDPIChanger

### Basic Usage

1. **Add Images**: Drag & drop images or click "Add Files"
2. **Set DPI**: Enter target DPI (e.g., 300)
3. **Process**: Click "Start Processing"
4. **Done**: Check the status column for results

## 💻 For Developers

### Prerequisites

```bash
# Install Node.js (v18+)
https://nodejs.org/

# Install Rust
https://rustup.rs/

# Install Tauri CLI
cargo install tauri-cli
```

### Clone and Run

```bash
# Clone repository
git clone https://github.com/yourusername/ImgDPIChanger.git
cd ImgDPIChanger/tauri-app

# Install dependencies
npm install

# Run in development mode
npm run tauri dev

# Build for production
npm run tauri build
```

### Project Structure

```
tauri-app/
├── src/           # React frontend
├── src-tauri/     # Rust backend
├── public/        # Static assets
└── docs/          # Documentation
```

### Common Commands

```bash
# Development
npm run dev              # Start Vite dev server
npm run tauri dev        # Start Tauri app

# Build
npm run build            # Build frontend
npm run tauri build      # Build complete app

# Lint & Format
npm run lint             # ESLint
cargo fmt                # Rust format
cargo clippy             # Rust lint
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

See [CONTRIBUTING.md](CONTRIBUTING.md) for details.

## 📚 Documentation

- [README](README.md) - Project overview
- [CONTRIBUTING](CONTRIBUTING.md) - Contribution guide
- [CHANGELOG](CHANGELOG.md) - Version history
- [PROJECT_INFO](PROJECT_INFO.md) - Technical details

## 🆘 Need Help?

- 📖 Read the [README](README.md)
- 🐛 Report bugs in [Issues](https://github.com/yourusername/ImgDPIChanger/issues)
- 💬 Ask questions in [Discussions](https://github.com/yourusername/ImgDPIChanger/discussions)

---

**Happy coding! 🎉**
