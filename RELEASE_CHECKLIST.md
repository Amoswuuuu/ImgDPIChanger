# 🚀 ImgDPIChanger 发布清单

## 📋 发布前检查

### 代码准备
- [ ] 所有功能开发完成
- [ ] 代码审查通过
- [ ] 单元测试通过
- [ ] 集成测试通过
- [ ] 性能测试通过
- [ ] 安全扫描通过

### 版本信息
- [ ] 更新 `package.json` 版本号
- [ ] 更新 `Cargo.toml` 版本号
- [ ] 更新 `tauri.conf.json` 版本号
- [ ] 更新 `CHANGELOG.md`
- [ ] 更新 README 文档

### 构建测试
- [ ] Windows 本地构建成功
- [ ] macOS 本地构建成功 (如果有 Mac)
- [ ] Linux 本地构建成功 (如果有 Linux)
- [ ] GitHub Actions 构建成功
- [ ] 所有平台安装包测试通过

### 文档准备
- [ ] 发布说明编写完成
- [ ] 用户手册更新
- [ ] API 文档更新 (如果有)
- [ ] 构建指南更新

## 🔨 构建步骤

### 1. 本地构建 (Windows)
```powershell
# 清理构建
./build-release.ps1 -Version "v2.0.0" -Clean

# 生成校验和
./generate-checksums.ps1 -Version "v2.0.0"
```

### 2. GitHub Actions 构建
```bash
# 创建并推送标签
git tag v2.0.0
git push origin v2.0.0

# 或手动触发工作流
# 访问 GitHub Actions 页面手动运行
```

### 3. 验证构建产物
- [ ] Windows 文件完整性检查
- [ ] macOS 文件完整性检查
- [ ] Linux 文件完整性检查
- [ ] SHA256 校验和验证
- [ ] 文件大小合理性检查

## 📦 发布产物

### Windows (x64)
- [ ] `ImgDPIChanger-v2.0.0-windows-x64.msi` (MSI 安装包)
- [ ] `ImgDPIChanger-v2.0.0-windows-x64-setup.exe` (NSIS 安装程序)
- [ ] `ImgDPIChanger-v2.0.0-windows-x64-portable.exe` (便携版)

### macOS
- [ ] `ImgDPIChanger-v2.0.0-macos-x64.dmg` (Intel Mac)
- [ ] `ImgDPIChanger-v2.0.0-macos-aarch64.dmg` (Apple Silicon Mac)
- [ ] `ImgDPIChanger-v2.0.0-macos-x64.app.tar.gz` (Intel Mac 应用包)
- [ ] `ImgDPIChanger-v2.0.0-macos-aarch64.app.tar.gz` (Apple Silicon Mac 应用包)

### Linux (x64)
- [ ] `ImgDPIChanger-v2.0.0-linux-x64.deb` (Debian/Ubuntu)
- [ ] `ImgDPIChanger-v2.0.0-linux-x64.rpm` (RedHat/CentOS/Fedora)
- [ ] `ImgDPIChanger-v2.0.0-linux-x64.AppImage` (通用 Linux)
- [ ] `ImgDPIChanger-v2.0.0-linux-x64-portable` (Linux 二进制)

### 附加文件
- [ ] `RELEASE_NOTES.md` (发布说明)
- [ ] `SHA256SUMS.txt` (校验和文件)

## 🌐 发布流程

### 1. GitHub Release
- [ ] 创建新的 GitHub Release
- [ ] 设置正确的标签版本
- [ ] 上传所有构建产物
- [ ] 编写发布说明
- [ ] 设置为正式发布 (非预发布)

### 2. 文档更新
- [ ] 更新项目 README
- [ ] 更新下载链接
- [ ] 更新版本徽章
- [ ] 更新截图 (如果有界面变化)

### 3. 社区通知
- [ ] 发布 GitHub Discussions 公告
- [ ] 更新项目主页
- [ ] 社交媒体宣传 (可选)
- [ ] 技术博客文章 (可选)

## 🧪 发布后验证

### 下载测试
- [ ] 从 GitHub Releases 下载所有文件
- [ ] 验证 SHA256 校验和
- [ ] 测试各平台安装包
- [ ] 验证应用功能正常

### 用户反馈
- [ ] 监控 GitHub Issues
- [ ] 收集用户反馈
- [ ] 记录已知问题
- [ ] 准备热修复 (如果需要)

## 📊 发布指标

### 构建信息
- 构建时间: _____ 分钟
- 总文件大小: _____ MB
- 支持平台数: 3 (Windows, macOS, Linux)
- 安装包格式: 8 种

### 质量指标
- 代码覆盖率: _____%
- 静态分析评分: _____
- 性能基准: _____
- 内存使用: _____ MB

## 🔄 回滚计划

如果发现严重问题需要回滚：

1. **立即行动**
   - [ ] 将 GitHub Release 标记为预发布
   - [ ] 在发布说明中添加警告
   - [ ] 通知用户停止下载

2. **问题修复**
   - [ ] 识别并修复问题
   - [ ] 创建热修复版本
   - [ ] 重新测试所有平台

3. **重新发布**
   - [ ] 创建新的修复版本
   - [ ] 重新执行发布流程
   - [ ] 通知用户更新

## ✅ 发布完成确认

- [ ] 所有构建产物已上传
- [ ] 发布说明已发布
- [ ] 文档已更新
- [ ] 社区已通知
- [ ] 监控系统已就绪

**发布负责人**: _____________  
**发布日期**: _____________  
**版本号**: v2.0.0  

---

**🎉 恭喜！ImgDPIChanger v2.0.0 发布成功！**