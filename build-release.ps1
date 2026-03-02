# ImgDPIChanger Release Build Script
# 用于构建当前平台的 release 版本

param(
    [string]$Version = "v2.0.0",
    [switch]$Clean = $false
)

Write-Host "🚀 ImgDPIChanger Release Build Script" -ForegroundColor Green
Write-Host "Version: $Version" -ForegroundColor Yellow

# 清理之前的构建
if ($Clean) {
    Write-Host "🧹 Cleaning previous builds..." -ForegroundColor Yellow
    if (Test-Path "src-tauri/target") {
        Remove-Item -Recurse -Force "src-tauri/target"
    }
    if (Test-Path "dist") {
        Remove-Item -Recurse -Force "dist"
    }
    if (Test-Path "releases") {
        Remove-Item -Recurse -Force "releases"
    }
}

# 创建发布目录
Write-Host "📁 Creating release directory..." -ForegroundColor Yellow
New-Item -ItemType Directory -Path "releases/$Version" -Force | Out-Null

# 安装依赖
Write-Host "📦 Installing dependencies..." -ForegroundColor Yellow
npm install

# 构建前端
Write-Host "🔨 Building frontend..." -ForegroundColor Yellow
npm run build

# 构建 Tauri 应用
Write-Host "🔨 Building Tauri application..." -ForegroundColor Yellow
npm run tauri build

# 检测当前平台
$platform = ""
$arch = ""
if ($IsWindows -or $env:OS -eq "Windows_NT") {
    $platform = "windows"
    $arch = "x64"
} elseif ($IsMacOS) {
    $platform = "macos"
    if ((uname -m) -eq "arm64") {
        $arch = "aarch64"
    } else {
        $arch = "x64"
    }
} elseif ($IsLinux) {
    $platform = "linux"
    $arch = "x64"
} else {
    Write-Error "Unsupported platform"
    exit 1
}

Write-Host "🖥️  Detected platform: $platform-$arch" -ForegroundColor Cyan

# 复制和重命名构建文件
Write-Host "📋 Copying and renaming build artifacts..." -ForegroundColor Yellow

if ($platform -eq "windows") {
    # Windows 构建文件
    $msiFile = Get-ChildItem "src-tauri/target/release/bundle/msi/*.msi" | Select-Object -First 1
    if ($msiFile) {
        Copy-Item $msiFile.FullName "releases/$Version/ImgDPIChanger-$Version-windows-$arch.msi"
        Write-Host "✅ Created: ImgDPIChanger-$Version-windows-$arch.msi" -ForegroundColor Green
    }
    
    $setupFile = Get-ChildItem "src-tauri/target/release/bundle/nsis/*-setup.exe" | Select-Object -First 1
    if ($setupFile) {
        Copy-Item $setupFile.FullName "releases/$Version/ImgDPIChanger-$Version-windows-$arch-setup.exe"
        Write-Host "✅ Created: ImgDPIChanger-$Version-windows-$arch-setup.exe" -ForegroundColor Green
    }
    
    $exeFile = "src-tauri/target/release/tauri-app.exe"
    if (Test-Path $exeFile) {
        Copy-Item $exeFile "releases/$Version/ImgDPIChanger-$Version-windows-$arch-portable.exe"
        Write-Host "✅ Created: ImgDPIChanger-$Version-windows-$arch-portable.exe" -ForegroundColor Green
    }
} elseif ($platform -eq "macos") {
    # macOS 构建文件
    $dmgFile = Get-ChildItem "src-tauri/target/release/bundle/dmg/*.dmg" | Select-Object -First 1
    if ($dmgFile) {
        Copy-Item $dmgFile.FullName "releases/$Version/ImgDPIChanger-$Version-macos-$arch.dmg"
        Write-Host "✅ Created: ImgDPIChanger-$Version-macos-$arch.dmg" -ForegroundColor Green
    }
    
    $appFile = Get-ChildItem "src-tauri/target/release/bundle/macos/*.app.tar.gz" | Select-Object -First 1
    if ($appFile) {
        Copy-Item $appFile.FullName "releases/$Version/ImgDPIChanger-$Version-macos-$arch.app.tar.gz"
        Write-Host "✅ Created: ImgDPIChanger-$Version-macos-$arch.app.tar.gz" -ForegroundColor Green
    }
} elseif ($platform -eq "linux") {
    # Linux 构建文件
    $debFile = Get-ChildItem "src-tauri/target/release/bundle/deb/*.deb" | Select-Object -First 1
    if ($debFile) {
        Copy-Item $debFile.FullName "releases/$Version/ImgDPIChanger-$Version-linux-$arch.deb"
        Write-Host "✅ Created: ImgDPIChanger-$Version-linux-$arch.deb" -ForegroundColor Green
    }
    
    $rpmFile = Get-ChildItem "src-tauri/target/release/bundle/rpm/*.rpm" | Select-Object -First 1
    if ($rpmFile) {
        Copy-Item $rpmFile.FullName "releases/$Version/ImgDPIChanger-$Version-linux-$arch.rpm"
        Write-Host "✅ Created: ImgDPIChanger-$Version-linux-$arch.rpm" -ForegroundColor Green
    }
    
    $appImageFile = Get-ChildItem "src-tauri/target/release/bundle/appimage/*.AppImage" | Select-Object -First 1
    if ($appImageFile) {
        Copy-Item $appImageFile.FullName "releases/$Version/ImgDPIChanger-$Version-linux-$arch.AppImage"
        Write-Host "✅ Created: ImgDPIChanger-$Version-linux-$arch.AppImage" -ForegroundColor Green
    }
    
    $binaryFile = "src-tauri/target/release/tauri-app"
    if (Test-Path $binaryFile) {
        Copy-Item $binaryFile "releases/$Version/ImgDPIChanger-$Version-linux-$arch-portable"
        Write-Host "✅ Created: ImgDPIChanger-$Version-linux-$arch-portable" -ForegroundColor Green
    }
}

# 显示构建结果
Write-Host "`n🎉 Build completed successfully!" -ForegroundColor Green
Write-Host "📁 Release files are located in: releases/$Version/" -ForegroundColor Cyan

$releaseFiles = Get-ChildItem "releases/$Version/"
if ($releaseFiles) {
    Write-Host "`n📋 Generated files:" -ForegroundColor Yellow
    foreach ($file in $releaseFiles) {
        $size = [math]::Round($file.Length / 1MB, 2)
        Write-Host "   • $($file.Name) ($size MB)" -ForegroundColor White
    }
} else {
    Write-Host "⚠️  No release files found!" -ForegroundColor Red
}

Write-Host "`n💡 Tips:" -ForegroundColor Cyan
Write-Host "   • Use -Clean to clean previous builds" -ForegroundColor White
Write-Host "   • Use -Version to specify a different version" -ForegroundColor White
Write-Host "   • For multi-platform builds, use GitHub Actions" -ForegroundColor White