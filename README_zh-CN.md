# 🖼️ ImgDPIChanger

<div align="center">

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Tauri](https://img.shields.io/badge/Tauri-2.0-blue.svg)](https://tauri.app/)
[![React](https://img.shields.io/badge/React-19-61DAFB.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6.svg)](https://www.typescriptlang.org/)
[![Rust](https://img.shields.io/badge/Rust-1.80+-orange.svg)](https://www.rust-lang.org/)

**一个轻量级的批量图片 DPI 修改工具 🚀**

[English](README.md) | [简体中文](README_zh-CN.md)

<img src="public/screenshot.png" alt="ImgDPIChanger 截图" width="800">

</div>

## ✨ 特性

- 🎯 **批量处理** - 一次性修改多张图片的 DPI
- 🖱️ **拖拽添加** - 直接拖拽图片到窗口即可
- 📁 **文件夹支持** - 一键添加整个文件夹的图片
- 🌍 **多语言支持** - 支持中文和英文界面
- 🎨 **现代化界面** - 基于 React 构建的简洁直观界面
- ⚡ **快速轻量** - 使用 Tauri 和 Rust 构建，性能卓越
- 🔧 **灵活配置** - 支持重命名模式、输出文件夹等多种选项
- 📝 **日志记录** - 可选的 CSV 日志记录功能
- 🕐 **时间戳控制** - 可选修改文件时间戳
- 💾 **备份支持** - 修改前可创建备份文件

## 🎯 支持的格式

- ✅ JPEG / JPG
- ✅ PNG
- ✅ BMP
- ✅ GIF
- ✅ TIFF / TIF

## 🚀 快速开始

### 下载使用

从 [Releases](https://github.com/Amoswuuuu/ImgDPIChanger/releases) 页面下载最新版本。

### 从源码构建

#### 前置要求

- [Node.js](https://nodejs.org/) (v18 或更高版本)
- [Rust](https://www.rust-lang.org/) (最新稳定版)
- [Tauri CLI](https://tauri.app/v1/guides/getting-started/prerequisites)

#### 构建步骤

```bash
# 克隆仓库
git clone https://github.com/Amoswuuuu/ImgDPIChanger.git
cd ImgDPIChanger/tauri-app

# 安装依赖
npm install

# 开发模式运行
npm run tauri dev

# 构建生产版本
npm run tauri build
```

## 📖 使用说明

### 基本流程

1. **添加图片**
   - 点击"添加文件"按钮选择图片
   - 点击"添加文件夹"按钮添加文件夹中的所有图片
   - 或者直接拖拽图片到窗口中

2. **配置设置**
   - 设置目标 DPI（默认：300）
   - 选择输出选项（覆盖原文件或输出到新文件夹）
   - 配置文件命名模式
   - 可选设置文件时间戳

3. **开始处理**
   - 点击"开始处理"按钮
   - 实时查看处理进度
   - 在状态列查看处理结果

### 高级选项

#### DPI 设置
- **目标 DPI**: 设置期望的 DPI 值（72、96、150、300、600 等）
- **启用 DPI 修改**: 开关 DPI 修改功能

#### 输出设置
- **输出到文件夹**: 将修改后的图片保存到单独的文件夹
- **覆盖原文件**: 替换原始文件（请谨慎使用！）
- **创建备份**: 覆盖前创建 `.bak` 备份文件

#### 文件命名
- **前缀**: 在文件名前添加文本
- **后缀**: 在文件名后添加文本（默认：`_changed`）
- **模式**: 使用 `{filename}`、`{prefix}`、`{suffix}` 占位符

#### 时间戳设置
- **创建时间**: 设置文件创建时间戳
- **修改时间**: 设置文件修改时间戳
- **访问时间**: 设置文件访问时间戳

## 🛠️ 技术栈

- **前端**: React 19 + TypeScript + Tailwind CSS
- **后端**: Rust + Tauri 2.0
- **状态管理**: Zustand
- **国际化**: i18next
- **图片处理**: Rust `image` crate + `img-parts`

## 🌟 为什么选择 Tauri？

与原 WPF 版本相比：

| 特性 | WPF 版本 | Tauri 版本 |
|------|----------|-----------|
| 平台支持 | 仅 Windows | Windows、macOS、Linux |
| 体积 | ~15 MB | ~8 MB |
| 启动速度 | ~1.5秒 | ~0.5秒 |
| 内存占用 | ~80 MB | ~40 MB |
| UI 框架 | XAML | React + Tailwind |
| 可定制性 | 有限 | 高度灵活 |

## 🤝 贡献

欢迎贡献！请随时提交 Pull Request。

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 📝 开源协议

本项目采用 MIT 协议 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 🙏 致谢

- [Tauri](https://tauri.app/) - 构建更小、更快、更安全的桌面应用
- [React](https://reactjs.org/) - 用于构建用户界面的 JavaScript 库
- [Rust](https://www.rust-lang.org/) - 一门赋予每个人构建可靠且高效软件能力的语言
- [image-rs](https://github.com/image-rs/image) - Rust 图片处理库

## 📧 联系方式

- GitHub: [@Amoswuuuu](https://github.com/Amoswuuuu)
- 邮箱: amoswu@88.com

---

<div align="center">

**用 ❤️ 制作 by Amos**

⭐ 如果觉得有帮助，请给个星标！

</div>
