# GitHub Pages 部署指南

本项目已配置自动部署到 GitHub Pages。

## 自动部署

当你推送代码到 `main` 分支时，GitHub Actions 会自动构建并部署文档站点。

### 配置步骤

1. **启用 GitHub Pages**
   - 进入仓库的 Settings > Pages
   - Source 选择 "GitHub Actions"

2. **推送代码**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

3. **查看部署状态**
   - 进入仓库的 Actions 标签页
   - 查看 "Deploy VitePress site to Pages" 工作流

4. **访问站点**
   - 部署成功后，访问 `https://<username>.github.io/iui/`
   - 例如：`https://bizjs.github.io/iui/`

## 手动部署

如果需要手动部署：

```bash
# 构建文档
pnpm docs:build

# 进入构建产物目录
cd docs/.vitepress/dist

# 初始化 git 仓库
git init
git add -A
git commit -m 'deploy'

# 推送到 gh-pages 分支
git push -f git@github.com:<username>/iui.git main:gh-pages

cd -
```

## 配置说明

### Base 路径

文档站点配置了 base 路径为 `/iui/`，这是因为 GitHub Pages 的 URL 格式为 `https://<username>.github.io/<repo>/`。

如果你的仓库名不是 `iui`，需要修改 [`docs/.vitepress/config.ts`](docs/.vitepress/config.ts) 中的 `base` 配置：

```ts
export default defineConfig({
  base: '/your-repo-name/',
  // ...
})
```

### 自定义域名

如果你有自定义域名：

1. 在仓库根目录创建 `docs/public/CNAME` 文件
2. 写入你的域名，例如：`iui.example.com`
3. 在 DNS 设置中添加 CNAME 记录指向 `<username>.github.io`
4. 修改 [`docs/.vitepress/config.ts`](docs/.vitepress/config.ts)，移除或修改 `base` 配置

## 工作流文件

GitHub Actions 工作流配置文件：[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)

该工作流会：
1. 检出代码
2. 设置 pnpm 和 Node.js 环境
3. 安装依赖
4. 构建文档
5. 部署到 GitHub Pages

## 故障排查

### 部署失败

1. 检查 Actions 标签页的错误日志
2. 确保 GitHub Pages 已启用
3. 确保仓库有 Pages 写入权限

### 404 错误

1. 检查 `base` 配置是否正确
2. 确保所有链接都是相对路径
3. 清除浏览器缓存

### 样式丢失

1. 检查 `base` 配置
2. 确保静态资源路径正确
3. 查看浏览器控制台的错误信息
