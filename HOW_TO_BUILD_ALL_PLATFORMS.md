# 🌍 如何构建所有平台的安装包

## ⚠️ 重要说明

由于你当前在 **Windows** 系统上，无法直接交叉编译到 macOS 和 Linux 平台。这是因为：

- **macOS** 需要 Xcode 和 macOS 系统环境
- **Linux** 需要 GTK、WebKit 等系统库

## 🚀 推荐方案：使用 GitHub Actions

GitHub Actions 会在云端的 Windows、macOS 和 Linux 虚拟机上分别构建，这是最简单可靠的方法。

### 步骤 1: 初始化 Git 仓库并推送到 GitHub

```bash
# 在项目根目录（ImgDPIChanger）执行
cd E:\Code\ImgDPIChanger

# 初始化 Git 仓库
git init

# 添加所有文件
git add .

# 提交
git commit -m "feat: Initial commit - ImgDPIChanger v2.0.0"

# 添加远程仓库（替换为你的仓库地址）
git remote add origin https://github.com/Amoswuuuu/ImgDPIChanger.git

# 推送到 GitHub
git branch -M main
git push -u origin main
```

### 步骤 2: 创建版本标签触发构建

```bash
# 创建版本标签
git tag v2.0.0

# 推送标签到 GitHub（这会自动触发构建）
git push origin v2.0.0
```

### 步骤 3: 等待构建完成

1. 访问你的 GitHub 仓库
2. 点击 "Actions" 标签
3. 查看 "Release Build" 工作流的运行状态
4. 等待约 15-20 分钟，所有平台构建完成

### 步骤 4: 下载构建产物

构建完成后，你会在以下位置找到所有平台的安装包：

1. **GitHub Releases 页面**（自动创建）
   - 访问：`https://github.com/Amoswuuuu/ImgDPIChanger/releases`
   - 所有平台的安装包会自动上传

2. **GitHub Actions Artifacts**
   - 在 Actions 页面点击构建任务
   - 下载各个平台的 artifacts

## 📦 预期的构建产物

### Windows (x64) - ✅ 已完成
- `ImgDPIChanger-v2.0.0-windows-x64.msi`
- `ImgDPIChanger-v2.0.0-windows-x64-setup.exe`
- `ImgDPIChanger-v2.0.0-windows-x64-portable.exe`

### macOS (Intel) - 🔄 需要 GitHub Actions
- `ImgDPIChanger-v2.0.0-macos-x64.dmg`
- `ImgDPIChanger-v2.0.0-macos-x64.app.tar.gz`

### macOS (Apple Silicon) - 🔄 需要 GitHub Actions
- `ImgDPIChanger-v2.0.0-macos-aarch64.dmg`
- `ImgDPIChanger-v2.0.0-macos-aarch64.app.tar.gz`

### Linux (x64) - 🔄 需要 GitHub Actions
- `ImgDPIChanger-v2.0.0-linux-x64.deb`
- `ImgDPIChanger-v2.0.0-linux-x64.rpm`
- `ImgDPIChanger-v2.0.0-linux-x64.AppImage`
- `ImgDPIChanger-v2.0.0-linux-x64-portable`

## 🔧 替代方案：手动在各平台构建

如果你有访问其他平台的权限，可以手动构建：

### 在 macOS 上构建

```bash
# 克隆仓库
git clone https://github.com/Amoswuuuu/ImgDPIChanger.git
cd ImgDPIChanger/tauri-app

# 运行构建脚本
./build-release.sh --version "v2.0.0"
```

### 在 Linux 上构建

```bash
# 安装系统依赖
sudo apt-get update
sudo apt-get install -y libwebkit2gtk-4.0-dev libwebkit2gtk-4.1-dev \
    libappindicator3-dev librsvg2-dev patchelf

# 克隆仓库
git clone https://github.com/Amoswuuuu/ImgDPIChanger.git
cd ImgDPIChanger/tauri-app

# 运行构建脚本
./build-release.sh --version "v2.0.0"
```

## 🎯 快速开始（推荐）

如果你现在就想获取所有平台的安装包，按照以下步骤操作：

### 1. 确保 GitHub Actions 工作流已提交

```bash
cd E:\Code\ImgDPIChanger

# 检查工作流文件是否存在
ls tauri-app/.github/workflows/release.yml
```

### 2. 初始化并推送到 GitHub

```bash
# 初始化 Git（如果还没有）
git init

# 添加所有文件
git add .

# 提交
git commit -m "feat: Add multi-platform build support"

# 添加远程仓库
git remote add origin https://github.com/Amoswuuuu/ImgDPIChanger.git

# 推送
git push -u origin main
```

### 3. 创建并推送标签

```bash
# 创建标签
git tag v2.0.0

# 推送标签（触发构建）
git push origin v2.0.0
```

### 4. 监控构建进度

访问：`https://github.com/Amoswuuuu/ImgDPIChanger/actions`

## 📊 构建时间预估

| 平台 | 预计时间 |
|------|----------|
| Windows | 5-8 分钟 |
| macOS (Intel) | 6-10 分钟 |
| macOS (Apple Silicon) | 6-10 分钟 |
| Linux | 4-7 分钟 |
| **总计** | **15-20 分钟** |

## ❓ 常见问题

### Q: 为什么不能在 Windows 上直接构建所有平台？

A: 因为：
- macOS 需要 Apple 的开发工具和签名
- Linux 需要特定的系统库和依赖
- 交叉编译配置非常复杂且不可靠

### Q: GitHub Actions 是免费的吗？

A: 是的，对于公开仓库，GitHub Actions 完全免费。

### Q: 如果我没有 macOS 或 Linux 机器怎么办？

A: 使用 GitHub Actions 就可以了，它会在云端的虚拟机上自动构建。

### Q: 构建失败了怎么办？

A: 
1. 检查 GitHub Actions 的日志
2. 确保所有配置文件正确
3. 查看 BUILD_GUIDE.md 中的故障排除部分

## 🆘 需要帮助？

如果遇到问题：
1. 查看 GitHub Actions 的构建日志
2. 在 GitHub Issues 中提问
3. 联系维护者：amoswu@88.com

---

**💡 提示**: 使用 GitHub Actions 是构建多平台应用的标准做法，大多数开源项目都采用这种方式。