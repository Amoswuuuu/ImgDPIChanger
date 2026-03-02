# 🔨 ImgDPIChanger 构建指南

本指南介绍如何为 ImgDPIChanger 构建不同平台的 release 版本。

## 📋 目录

- [本地构建](#本地构建)
- [GitHub Actions 自动构建](#github-actions-自动构建)
- [支持的平台](#支持的平台)
- [构建产物说明](#构建产物说明)
- [故障排除](#故障排除)

## 🏠 本地构建

### 前置要求

- [Node.js](https://nodejs.org/) (v18 或更高版本)
- [Rust](https://www.rust-lang.org/) (最新稳定版)
- [Tauri CLI](https://tauri.app/v1/guides/getting-started/prerequisites)

### Windows 构建

```powershell
# 使用 PowerShell 脚本
./build-release.ps1 -Version "v2.0.0"

# 清理构建
./build-release.ps1 -Version "v2.0.0" -Clean
```

### macOS/Linux 构建

```bash
# 使用 Bash 脚本
./build-release.sh --version "v2.0.0"

# 清理构建
./build-release.sh --version "v2.0.0" --clean
```

### 手动构建

```bash
# 安装依赖
npm install

# 构建前端
npm run build

# 构建 Tauri 应用
npm run tauri build
```

## 🚀 GitHub Actions 自动构建

### 触发构建

#### 方法 1: 创建 Git Tag
```bash
# 创建并推送标签
git tag v2.0.0
git push origin v2.0.0
```

#### 方法 2: 手动触发
1. 访问 GitHub 仓库的 Actions 页面
2. 选择 "Release Build" 工作流
3. 点击 "Run workflow" 按钮
4. 选择分支并运行

### 工作流特性

- ✅ **多平台并行构建**: Windows, macOS (Intel + Apple Silicon), Linux
- ✅ **自动发布**: 创建 GitHub Release 并上传构建产物
- ✅ **智能命名**: 按照 i18n 风格自动重命名文件
- ✅ **构建缓存**: 使用 Rust 和 Node.js 缓存加速构建

### 构建矩阵

| 平台 | 架构 | 目标 | 产物格式 |
|------|------|------|----------|
| Windows | x64 | `x86_64-pc-windows-msvc` | `.msi`, `.exe` (setup), `.exe` (portable) |
| macOS | x64 | `x86_64-apple-darwin` | `.dmg`, `.app.tar.gz` |
| macOS | ARM64 | `aarch64-apple-darwin` | `.dmg`, `.app.tar.gz` |
| Linux | x64 | `x86_64-unknown-linux-gnu` | `.deb`, `.rpm`, `.AppImage` |

## 🎯 支持的平台

### ✅ 完全支持

- **Windows 10/11** (x64)
- **macOS 10.15+** (Intel)
- **macOS 11.0+** (Apple Silicon)
- **Ubuntu 20.04+** (x64)
- **Debian 10+** (x64)
- **CentOS 8+** (x64)
- **Fedora 35+** (x64)

### ⚠️ 实验性支持

- **Arch Linux** (x64)
- **openSUSE** (x64)
- **其他 Linux 发行版** (可能需要额外依赖)

## 📦 构建产物说明

### Windows

- **`.msi`**: Windows Installer 包
  - 推荐给大多数用户
  - 自动创建快捷方式
  - 支持程序卸载

- **`-setup.exe`**: NSIS 安装程序
  - 体积更小
  - 快速安装
  - 适合批量部署

- **`-portable.exe`**: 便携版
  - 绿色软件，无需安装
  - 适合临时使用
  - 可放在 U 盘中

### macOS

- **`.dmg`**: macOS 磁盘映像
  - 标准 macOS 安装格式
  - 拖拽安装
  - 推荐给普通用户

- **`.app.tar.gz`**: 应用程序包
  - 压缩的应用程序
  - 适合开发者
  - 需要手动解压

### Linux

- **`.deb`**: Debian 包
  - 适用于 Ubuntu, Debian 等
  - 使用 `dpkg -i` 安装
  - 自动处理依赖

- **`.rpm`**: RPM 包
  - 适用于 CentOS, Fedora 等
  - 使用 `rpm -i` 安装
  - 自动处理依赖

- **`.AppImage`**: 通用 Linux 应用
  - 无需安装，直接运行
  - 兼容大多数 Linux 发行版
  - 便携性最好

- **`-portable`**: Linux 二进制
  - 原生二进制文件
  - 最小体积
  - 需要手动安装依赖

## 🔧 故障排除

### 常见问题

#### 1. Rust 编译错误
```bash
# 更新 Rust 工具链
rustup update

# 清理缓存
cargo clean
```

#### 2. Node.js 依赖问题
```bash
# 清理 node_modules
rm -rf node_modules package-lock.json
npm install
```

#### 3. Tauri 构建失败
```bash
# 更新 Tauri CLI
npm install -g @tauri-apps/cli@latest

# 检查 Tauri 配置
npm run tauri info
```

#### 4. Linux 系统依赖缺失
```bash
# Ubuntu/Debian
sudo apt-get update
sudo apt-get install -y libwebkit2gtk-4.0-dev libwebkit2gtk-4.1-dev libappindicator3-dev librsvg2-dev patchelf

# CentOS/RHEL/Fedora
sudo dnf install webkit2gtk4.0-devel libappindicator-gtk3-devel librsvg2-devel patchelf

# Arch Linux
sudo pacman -S webkit2gtk libappindicator-gtk3 librsvg patchelf
```

### 性能优化

#### 1. 启用 Rust 缓存
```bash
# 设置环境变量
export CARGO_TARGET_DIR=target
export CARGO_INCREMENTAL=1
```

#### 2. 并行构建
```bash
# 设置并行任务数
export CARGO_BUILD_JOBS=4
```

#### 3. 优化构建大小
```toml
# Cargo.toml
[profile.release]
opt-level = "s"  # 优化大小
lto = true       # 链接时优化
codegen-units = 1
panic = "abort"
strip = true     # 移除调试符号
```

## 📊 构建时间参考

| 平台 | 首次构建 | 增量构建 | 产物大小 |
|------|----------|----------|----------|
| Windows | ~5-8 分钟 | ~2-3 分钟 | 8-12 MB |
| macOS | ~6-10 分钟 | ~2-4 分钟 | 10-15 MB |
| Linux | ~4-7 分钟 | ~1-3 分钟 | 15-20 MB |

## 🤝 贡献构建脚本

如果您改进了构建脚本或添加了新平台支持，欢迎提交 PR：

1. Fork 仓库
2. 创建特性分支
3. 测试构建脚本
4. 提交 Pull Request

## 📞 获取帮助

如果遇到构建问题：

1. 查看 [GitHub Issues](https://github.com/Amoswuuuu/ImgDPIChanger/issues)
2. 创建新的 Issue 并提供详细信息
3. 联系维护者: amoswu@88.com

---

**Happy Building! 🎉**