# 🤝 Contributing to ImgDPIChanger

Thank you for your interest in contributing to ImgDPIChanger! 🎉

[English](#english) | [中文](#中文)

---

## English

### Ways to Contribute

- 🐛 Report bugs
- 💡 Suggest new features
- 📝 Improve documentation
- 🔧 Submit code fixes
- 🌍 Add translations
- ⭐ Star the project

### Getting Started

1. **Fork the repository**
   ```bash
   # Click the "Fork" button on GitHub
   ```

2. **Clone your fork**
   ```bash
   git clone https://github.com/YOUR_USERNAME/ImgDPIChanger.git
   cd ImgDPIChanger/tauri-app
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Create a branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

5. **Make your changes**
   - Write clean, readable code
   - Follow the existing code style
   - Add comments where necessary
   - Test your changes thoroughly

6. **Commit your changes**
   ```bash
   git add .
   git commit -m "feat: add amazing feature"
   ```

7. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

8. **Open a Pull Request**
   - Go to the original repository
   - Click "New Pull Request"
   - Describe your changes clearly

### Commit Message Guidelines

We follow [Conventional Commits](https://www.conventionalcommits.org/):

- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation changes
- `style:` - Code style changes (formatting, etc.)
- `refactor:` - Code refactoring
- `test:` - Adding or updating tests
- `chore:` - Maintenance tasks

Examples:
```
feat: add batch rename feature
fix: resolve drag-drop duplicate issue
docs: update README with new screenshots
```

### Code Style

#### TypeScript/React
- Use functional components with hooks
- Use TypeScript for type safety
- Follow ESLint rules
- Use meaningful variable names

#### Rust
- Follow Rust naming conventions
- Use `cargo fmt` for formatting
- Use `cargo clippy` for linting
- Add documentation comments for public APIs

### Project Structure

```
tauri-app/
├── src/                    # React frontend
│   ├── components/         # React components
│   ├── stores/            # Zustand state management
│   ├── i18n/              # Internationalization
│   └── lib/               # Utility functions
├── src-tauri/             # Rust backend
│   ├── src/
│   │   ├── commands.rs    # Tauri commands
│   │   ├── dpi.rs         # DPI processing
│   │   ├── file_ops.rs    # File operations
│   │   └── models.rs      # Data models
│   └── Cargo.toml
└── package.json
```

### Testing

Before submitting a PR:

1. **Test the application**
   ```bash
   npm run tauri dev
   ```

2. **Test all features**
   - Drag & drop files
   - Add files/folders via buttons
   - Process images with different settings
   - Test both English and Chinese UI

3. **Check for errors**
   - Open DevTools (F12)
   - Look for console errors
   - Test edge cases

### Adding Translations

To add a new language:

1. Create translation files:
   ```
   src/i18n/[language-code].json
   src-tauri/Resources/Languages/Strings.[language-code].xaml
   ```

2. Update `src/i18n/index.ts`:
   ```typescript
   import newLang from './[language-code].json';
   
   i18n.addResourceBundle('[language-code]', 'translation', newLang);
   ```

3. Test the new language in the UI

### Reporting Bugs

When reporting bugs, please include:

- **Description**: Clear description of the issue
- **Steps to Reproduce**: How to trigger the bug
- **Expected Behavior**: What should happen
- **Actual Behavior**: What actually happens
- **Environment**: OS, version, etc.
- **Screenshots**: If applicable
- **Console Logs**: Any error messages

### Suggesting Features

When suggesting features:

- **Use Case**: Why is this feature needed?
- **Description**: What should it do?
- **Mockups**: Visual examples (if applicable)
- **Alternatives**: Other solutions you've considered

### Questions?

Feel free to:
- Open an issue for discussion
- Check existing issues and PRs
- Read the [QA document](../docs/QA.md)

---

## 中文

### 贡献方式

- 🐛 报告 Bug
- 💡 提出新功能建议
- 📝 改进文档
- 🔧 提交代码修复
- 🌍 添加翻译
- ⭐ 给项目加星

### 开始贡献

1. **Fork 仓库**
   ```bash
   # 在 GitHub 上点击 "Fork" 按钮
   ```

2. **克隆你的 Fork**
   ```bash
   git clone https://github.com/YOUR_USERNAME/ImgDPIChanger.git
   cd ImgDPIChanger/tauri-app
   ```

3. **安装依赖**
   ```bash
   npm install
   ```

4. **创建分支**
   ```bash
   git checkout -b feature/your-feature-name
   ```

5. **进行修改**
   - 编写清晰、可读的代码
   - 遵循现有代码风格
   - 在必要处添加注释
   - 充分测试你的修改

6. **提交修改**
   ```bash
   git add .
   git commit -m "feat: 添加某个功能"
   ```

7. **推送到你的 Fork**
   ```bash
   git push origin feature/your-feature-name
   ```

8. **开启 Pull Request**
   - 访问原仓库
   - 点击 "New Pull Request"
   - 清晰描述你的修改

### 提交信息规范

我们遵循 [约定式提交](https://www.conventionalcommits.org/zh-hans/):

- `feat:` - 新功能
- `fix:` - Bug 修复
- `docs:` - 文档修改
- `style:` - 代码格式修改
- `refactor:` - 代码重构
- `test:` - 添加或更新测试
- `chore:` - 维护任务

示例：
```
feat: 添加批量重命名功能
fix: 修复拖拽重复问题
docs: 更新 README 截图
```

### 代码风格

#### TypeScript/React
- 使用函数式组件和 Hooks
- 使用 TypeScript 保证类型安全
- 遵循 ESLint 规则
- 使用有意义的变量名

#### Rust
- 遵循 Rust 命名规范
- 使用 `cargo fmt` 格式化代码
- 使用 `cargo clippy` 检查代码
- 为公共 API 添加文档注释

### 项目结构

```
tauri-app/
├── src/                    # React 前端
│   ├── components/         # React 组件
│   ├── stores/            # Zustand 状态管理
│   ├── i18n/              # 国际化
│   └── lib/               # 工具函数
├── src-tauri/             # Rust 后端
│   ├── src/
│   │   ├── commands.rs    # Tauri 命令
│   │   ├── dpi.rs         # DPI 处理
│   │   ├── file_ops.rs    # 文件操作
│   │   └── models.rs      # 数据模型
│   └── Cargo.toml
└── package.json
```

### 测试

提交 PR 前：

1. **测试应用**
   ```bash
   npm run tauri dev
   ```

2. **测试所有功能**
   - 拖拽文件
   - 通过按钮添加文件/文件夹
   - 使用不同设置处理图片
   - 测试中英文界面

3. **检查错误**
   - 打开开发者工具（F12）
   - 查看控制台错误
   - 测试边界情况

### 添加翻译

添加新语言：

1. 创建翻译文件：
   ```
   src/i18n/[语言代码].json
   src-tauri/Resources/Languages/Strings.[语言代码].xaml
   ```

2. 更新 `src/i18n/index.ts`：
   ```typescript
   import newLang from './[语言代码].json';
   
   i18n.addResourceBundle('[语言代码]', 'translation', newLang);
   ```

3. 在界面中测试新语言

### 报告 Bug

报告 Bug 时请包含：

- **描述**: 清晰的问题描述
- **重现步骤**: 如何触发 Bug
- **期望行为**: 应该发生什么
- **实际行为**: 实际发生了什么
- **环境**: 操作系统、版本等
- **截图**: 如果适用
- **控制台日志**: 任何错误信息

### 功能建议

提出功能建议时：

- **使用场景**: 为什么需要这个功能？
- **描述**: 它应该做什么？
- **原型图**: 视觉示例（如果适用）
- **替代方案**: 你考虑过的其他解决方案

### 有疑问？

欢迎：
- 开启 Issue 讨论
- 查看现有的 Issues 和 PRs
- 阅读 [QA 文档](../docs/QA.md)

---

<div align="center">

**Thank you for contributing! 感谢你的贡献！** 🙏

</div>
