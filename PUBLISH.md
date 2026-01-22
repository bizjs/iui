# NPM 发布指南

本项目已配置自动发布到 npm。

## 自动发布

当你创建 GitHub Release 时，会自动触发发布流程。

### 发布步骤

1. **更新版本号**
   ```bash
   # 更新 patch 版本（0.1.0 -> 0.1.1）
   pnpm version patch
   
   # 更新 minor 版本（0.1.0 -> 0.2.0）
   pnpm version minor
   
   # 更新 major 版本（0.1.0 -> 1.0.0）
   pnpm version major
   ```

2. **推送标签**
   ```bash
   git push --follow-tags
   ```

3. **创建 GitHub Release**
   - 进入仓库的 Releases 页面
   - 点击 "Create a new release"
   - 选择刚才创建的标签
   - 填写 Release 标题和说明
   - 点击 "Publish release"

4. **自动发布**
   - GitHub Actions 会自动触发发布流程
   - 构建并发布到 npm
   - 查看 Actions 标签页确认发布状态

## 配置 NPM Token

首次发布需要配置 NPM Token：

1. **获取 NPM Token**
   - 登录 [npmjs.com](https://www.npmjs.com/)
   - 进入 Account Settings > Access Tokens
   - 点击 "Generate New Token"
   - 选择 "Automation" 类型
   - 复制生成的 token

2. **添加到 GitHub Secrets**
   - 进入仓库的 Settings > Secrets and variables > Actions
   - 点击 "New repository secret"
   - Name: `NPM_TOKEN`
   - Value: 粘贴你的 npm token
   - 点击 "Add secret"

## 手动发布

如果需要手动发布：

```bash
# 登录 npm
npm login

# 构建
pnpm build

# 发布
pnpm publish --access public
```

## 发布前检查清单

- [ ] 更新版本号
- [ ] 更新 CHANGELOG.md
- [ ] 运行测试（如果有）
- [ ] 运行构建：`pnpm build`
- [ ] 检查构建产物：`ls -la dist/`
- [ ] 检查 package.json 配置
- [ ] 推送代码和标签
- [ ] 创建 GitHub Release

## package.json 配置

确保 [`package.json`](package.json) 包含以下字段：

```json
{
  "name": "@bizjs/iui",
  "version": "0.1.0",
  "description": "Ant-like UI component library based on shadcn/ui and Tailwind CSS v4",
  "main": "./dist/index.cjs",
  "module": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "import": "./dist/index.js",
      "require": "./dist/index.cjs"
    },
    "./primitives": {
      "types": "./dist/primitives.d.ts",
      "import": "./dist/primitives.js",
      "require": "./dist/primitives.cjs"
    },
    "./styles": "./dist/styles.css"
  },
  "files": [
    "dist"
  ]
}
```

## 版本管理

遵循 [语义化版本](https://semver.org/lang/zh-CN/)：

- **MAJOR** (1.0.0): 不兼容的 API 修改
- **MINOR** (0.1.0): 向下兼容的功能性新增
- **PATCH** (0.0.1): 向下兼容的问题修正

## 发布流程

```mermaid
graph LR
    A[更新版本] --> B[推送标签]
    B --> C[创建 Release]
    C --> D[触发 GitHub Actions]
    D --> E[构建项目]
    E --> F[发布到 npm]
```

## 工作流文件

GitHub Actions 工作流配置文件：[`.github/workflows/publish.yml`](.github/workflows/publish.yml)

该工作流会：
1. 检出代码
2. 设置 pnpm 和 Node.js 环境
3. 安装依赖
4. 构建项目
5. 发布到 npm

## 故障排查

### 发布失败

1. 检查 NPM_TOKEN 是否正确配置
2. 检查包名是否已被占用
3. 检查是否有权限发布到该 scope
4. 查看 Actions 日志获取详细错误信息

### 版本冲突

如果版本号已存在：
```bash
# 更新版本号
pnpm version patch

# 推送新标签
git push --follow-tags
```

### 权限问题

确保：
1. npm 账号有发布权限
2. 如果是 scoped package (@bizjs/iui)，确保 scope 存在
3. 使用 `--access public` 发布公开包

## 发布后验证

```bash
# 安装发布的包
npm install @bizjs/iui

# 检查包内容
npm view @bizjs/iui

# 检查版本
npm view @bizjs/iui version

# 检查文件列表
npm view @bizjs/iui files
```

## 相关资源

- [npm 文档](https://docs.npmjs.com/)
- [语义化版本](https://semver.org/lang/zh-CN/)
- [GitHub Actions 文档](https://docs.github.com/en/actions)
