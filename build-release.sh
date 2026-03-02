#!/bin/bash

# ImgDPIChanger Release Build Script
# 用于构建当前平台的 release 版本

VERSION="v2.0.0"
CLEAN=false

# 解析命令行参数
while [[ $# -gt 0 ]]; do
    case $1 in
        -v|--version)
            VERSION="$2"
            shift 2
            ;;
        -c|--clean)
            CLEAN=true
            shift
            ;;
        -h|--help)
            echo "Usage: $0 [OPTIONS]"
            echo "Options:"
            echo "  -v, --version VERSION    Set version (default: v2.0.0)"
            echo "  -c, --clean             Clean previous builds"
            echo "  -h, --help              Show this help message"
            exit 0
            ;;
        *)
            echo "Unknown option: $1"
            exit 1
            ;;
    esac
done

echo "🚀 ImgDPIChanger Release Build Script"
echo "Version: $VERSION"

# 清理之前的构建
if [ "$CLEAN" = true ]; then
    echo "🧹 Cleaning previous builds..."
    rm -rf src-tauri/target
    rm -rf dist
    rm -rf releases
fi

# 创建发布目录
echo "📁 Creating release directory..."
mkdir -p "releases/$VERSION"

# 安装依赖
echo "📦 Installing dependencies..."
npm install

# 构建前端
echo "🔨 Building frontend..."
npm run build

# 构建 Tauri 应用
echo "🔨 Building Tauri application..."
npm run tauri build

# 检测当前平台
PLATFORM=""
ARCH=""
if [[ "$OSTYPE" == "darwin"* ]]; then
    PLATFORM="macos"
    if [[ $(uname -m) == "arm64" ]]; then
        ARCH="aarch64"
    else
        ARCH="x64"
    fi
elif [[ "$OSTYPE" == "linux-gnu"* ]]; then
    PLATFORM="linux"
    ARCH="x64"
else
    echo "❌ Unsupported platform: $OSTYPE"
    exit 1
fi

echo "🖥️  Detected platform: $PLATFORM-$ARCH"

# 复制和重命名构建文件
echo "📋 Copying and renaming build artifacts..."

if [ "$PLATFORM" = "macos" ]; then
    # macOS 构建文件
    if [ -f src-tauri/target/release/bundle/dmg/ImgDPIChanger_*.dmg ]; then
        cp src-tauri/target/release/bundle/dmg/ImgDPIChanger_*.dmg "releases/$VERSION/ImgDPIChanger-$VERSION-macos-$ARCH.dmg"
        echo "✅ Created: ImgDPIChanger-$VERSION-macos-$ARCH.dmg"
    fi
    
    if [ -f src-tauri/target/release/bundle/macos/ImgDPIChanger.app.tar.gz ]; then
        cp src-tauri/target/release/bundle/macos/ImgDPIChanger.app.tar.gz "releases/$VERSION/ImgDPIChanger-$VERSION-macos-$ARCH.app.tar.gz"
        echo "✅ Created: ImgDPIChanger-$VERSION-macos-$ARCH.app.tar.gz"
    fi
    
    if [ -f src-tauri/target/release/tauri-app ]; then
        cp src-tauri/target/release/tauri-app "releases/$VERSION/ImgDPIChanger-$VERSION-macos-$ARCH-portable"
        chmod +x "releases/$VERSION/ImgDPIChanger-$VERSION-macos-$ARCH-portable"
        echo "✅ Created: ImgDPIChanger-$VERSION-macos-$ARCH-portable"
    fi
elif [ "$PLATFORM" = "linux" ]; then
    # Linux 构建文件
    if ls src-tauri/target/release/bundle/deb/imgdpichanger_*_amd64.deb 1> /dev/null 2>&1; then
        cp src-tauri/target/release/bundle/deb/imgdpichanger_*_amd64.deb "releases/$VERSION/ImgDPIChanger-$VERSION-linux-$ARCH.deb"
        echo "✅ Created: ImgDPIChanger-$VERSION-linux-$ARCH.deb"
    fi
    
    if ls src-tauri/target/release/bundle/rpm/imgdpichanger-*.x86_64.rpm 1> /dev/null 2>&1; then
        cp src-tauri/target/release/bundle/rpm/imgdpichanger-*.x86_64.rpm "releases/$VERSION/ImgDPIChanger-$VERSION-linux-$ARCH.rpm"
        echo "✅ Created: ImgDPIChanger-$VERSION-linux-$ARCH.rpm"
    fi
    
    if ls src-tauri/target/release/bundle/appimage/imgdpichanger_*_amd64.AppImage 1> /dev/null 2>&1; then
        cp src-tauri/target/release/bundle/appimage/imgdpichanger_*_amd64.AppImage "releases/$VERSION/ImgDPIChanger-$VERSION-linux-$ARCH.AppImage"
        chmod +x "releases/$VERSION/ImgDPIChanger-$VERSION-linux-$ARCH.AppImage"
        echo "✅ Created: ImgDPIChanger-$VERSION-linux-$ARCH.AppImage"
    fi
    
    if [ -f src-tauri/target/release/tauri-app ]; then
        cp src-tauri/target/release/tauri-app "releases/$VERSION/ImgDPIChanger-$VERSION-linux-$ARCH-portable"
        chmod +x "releases/$VERSION/ImgDPIChanger-$VERSION-linux-$ARCH-portable"
        echo "✅ Created: ImgDPIChanger-$VERSION-linux-$ARCH-portable"
    fi
fi

# 显示构建结果
echo ""
echo "🎉 Build completed successfully!"
echo "📁 Release files are located in: releases/$VERSION/"

if ls "releases/$VERSION/"* 1> /dev/null 2>&1; then
    echo ""
    echo "📋 Generated files:"
    for file in "releases/$VERSION/"*; do
        if [ -f "$file" ]; then
            size=$(du -h "$file" | cut -f1)
            filename=$(basename "$file")
            echo "   • $filename ($size)"
        fi
    done
else
    echo "⚠️  No release files found!"
fi

echo ""
echo "💡 Tips:"
echo "   • Use --clean to clean previous builds"
echo "   • Use --version to specify a different version"
echo "   • For multi-platform builds, use GitHub Actions"