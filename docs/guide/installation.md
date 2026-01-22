# 安装

本指南将帮助你在项目中安装和配置 @bizjs/iui。

## 前置要求

- Node.js 18+ 或更高版本
- React 18+ 或更高版本
- 支持的包管理器：pnpm、npm 或 yarn

## 安装组件库

### 使用 pnpm（推荐）

```bash
pnpm add @bizjs/iui
```

### 使用 npm

```bash
npm install @bizjs/iui
```

### 使用 yarn

```bash
yarn add @bizjs/iui
```

## 配置 Tailwind CSS

@bizjs/iui 基于 Tailwind CSS v4 构建。如果你的项目还没有配置 Tailwind CSS，请按照以下步骤操作：

### 1. 安装 Tailwind CSS

```bash
pnpm add -D tailwindcss@next @tailwindcss/vite@next
```

### 2. 创建 Tailwind 配置文件

创建 [`tailwind.config.ts`](../../tailwind.config.ts):

```ts
import type { Config } from 'tailwindcss'

export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
    './node_modules/@bizjs/iui/**/*.{js,ts,jsx,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {},
  },
  plugins: [],
} satisfies Config
```

### 3. 配置 Vite

在 [`vite.config.ts`](../../vite.config.ts) 中添加 Tailwind CSS 插件：

```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
})
```

### 4. 导入样式

在你的应用入口文件（如 `main.tsx` 或 `App.tsx`）中导入样式：

```tsx
import '@bizjs/iui/styles'
```

## 配置 CSS 变量（可选）

如果你想自定义主题颜色，可以在你的全局 CSS 文件中覆盖 CSS 变量：

```css
:root {
  --background: 0 0% 100%;
  --foreground: 222.2 84% 4.9%;
  --primary: 221.2 83.2% 53.3%;
  --primary-foreground: 210 40% 98%;
  /* ... 更多变量 */
}

.dark {
  --background: 222.2 84% 4.9%;
  --foreground: 210 40% 98%;
  --primary: 217.2 91.2% 59.8%;
  --primary-foreground: 222.2 47.4% 11.2%;
  /* ... 更多变量 */
}
```

## TypeScript 配置

确保你的 [`tsconfig.json`](../../tsconfig.json) 包含以下配置：

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "moduleResolution": "bundler",
    "jsx": "react-jsx",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "resolveJsonModule": true
  }
}
```

## 验证安装

创建一个简单的测试组件来验证安装是否成功：

```tsx
import { Button } from '@bizjs/iui'

function App() {
  return (
    <div className="p-8">
      <Button buttonType="primary">
        Hello @bizjs/iui!
      </Button>
    </div>
  )
}

export default App
```

如果按钮正确显示，说明安装成功！

## 常见问题

### 样式没有生效

1. 确保已导入 `@bizjs/iui/styles`
2. 检查 Tailwind CSS 配置中的 `content` 路径是否包含 `node_modules/@bizjs/iui/**/*.{js,ts,jsx,tsx}`
3. 确保 Vite 配置中已添加 `@tailwindcss/vite` 插件

### TypeScript 类型错误

1. 确保安装了 `@types/react` 和 `@types/react-dom`
2. 检查 `tsconfig.json` 中的 `moduleResolution` 是否设置为 `bundler` 或 `node16`

### 暗色模式不工作

1. 确保 Tailwind 配置中的 `darkMode` 设置为 `'class'`
2. 检查是否在根元素上添加了 `dark` 类名

## 下一步

- [快速开始](/guide/quick-start) - 学习如何使用组件
- [主题定制](/guide/theming) - 自定义主题颜色
- [样式定制](/guide/styling) - 学习样式定制系统
