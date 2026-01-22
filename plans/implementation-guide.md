# @bizjs/iui 实施指南

## 第一阶段：项目初始化

### 1. 创建 package.json

```json
{
  "name": "@bizjs/iui",
  "version": "0.1.0",
  "description": "Ant-like UI component library based on shadcn/ui and Tailwind CSS v4",
  "type": "module",
  "main": "./dist/index.cjs",
  "module": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "exports": {
    ".": {
      "import": "./dist/index.js",
      "require": "./dist/index.cjs",
      "types": "./dist/index.d.ts"
    },
    "./primitives": {
      "import": "./dist/primitives.js",
      "require": "./dist/primitives.cjs",
      "types": "./dist/primitives.d.ts"
    },
    "./styles": "./dist/styles.css"
  },
  "files": [
    "dist"
  ],
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "docs:dev": "vitepress dev docs",
    "docs:build": "vitepress build docs",
    "ui": "shadcn",
    "lint": "eslint . --ext ts,tsx",
    "format": "prettier --write \"src/**/*.{ts,tsx}\""
  },
  "peerDependencies": {
    "react": "^18.0.0",
    "react-dom": "^18.0.0"
  },
  "dependencies": {
    "class-variance-authority": "^0.7.0",
    "clsx": "^2.1.0",
    "tailwind-merge": "^2.2.0"
  },
  "devDependencies": {
    "@types/react": "^18.2.0",
    "@types/react-dom": "^18.2.0",
    "@typescript-eslint/eslint-plugin": "^6.0.0",
    "@typescript-eslint/parser": "^6.0.0",
    "@vitejs/plugin-react": "^4.2.0",
    "autoprefixer": "^10.4.0",
    "eslint": "^8.0.0",
    "prettier": "^3.0.0",
    "@types/node": "^22.0.0",
    "react": "^18.3.0",
    "react-dom": "^18.3.0",
    "shadcn": "^2.1.0",
    "tailwindcss": "^4.0.0",
    "typescript": "^5.6.0",
    "vite": "^7.0.0",
    "vite-plugin-dts": "^4.0.0",
    "vitepress": "^1.5.0"
  }
}
```

### 2. TypeScript 配置

**tsconfig.json**:
```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

**tsconfig.node.json**:
```json
{
  "compilerOptions": {
    "composite": true,
    "skipLibCheck": true,
    "module": "ESNext",
    "moduleResolution": "bundler",
    "allowSyntheticDefaultImports": true
  },
  "include": ["vite.config.ts"]
}
```

### 3. Vite 配置

**vite.config.ts**:
```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'
import dts from 'vite-plugin-dts'

export default defineConfig({
  plugins: [
    react(),
    dts({
      insertTypesEntry: true,
      include: ['src'],
    }),
  ],
  resolve: {
    alias: {
      '@': resolve(__dirname, './src'),
    },
  },
  build: {
    lib: {
      entry: {
        index: resolve(__dirname, 'src/index.ts'),
        primitives: resolve(__dirname, 'src/primitives/index.ts'),
      },
      formats: ['es', 'cjs'],
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'react/jsx-runtime'],
      output: {
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM',
        },
      },
    },
  },
})
```

## 第二阶段：Tailwind CSS v4 集成

### 1. Tailwind 配置

**tailwind.config.ts**:
```typescript
import type { Config } from 'tailwindcss'

export default {
  darkMode: ['class'],
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
    },
  },
  plugins: [],
} satisfies Config
```

### 2. 全局样式

**src/styles/globals.css**:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 222.2 84% 4.9%;
    --card: 0 0% 100%;
    --card-foreground: 222.2 84% 4.9%;
    --popover: 0 0% 100%;
    --popover-foreground: 222.2 84% 4.9%;
    --primary: 221.2 83.2% 53.3%;
    --primary-foreground: 210 40% 98%;
    --secondary: 210 40% 96.1%;
    --secondary-foreground: 222.2 47.4% 11.2%;
    --muted: 210 40% 96.1%;
    --muted-foreground: 215.4 16.3% 46.9%;
    --accent: 210 40% 96.1%;
    --accent-foreground: 222.2 47.4% 11.2%;
    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 210 40% 98%;
    --border: 214.3 31.8% 91.4%;
    --input: 214.3 31.8% 91.4%;
    --ring: 221.2 83.2% 53.3%;
    --radius: 0.5rem;
  }

  .dark {
    --background: 222.2 84% 4.9%;
    --foreground: 210 40% 98%;
    --card: 222.2 84% 4.9%;
    --card-foreground: 210 40% 98%;
    --popover: 222.2 84% 4.9%;
    --popover-foreground: 210 40% 98%;
    --primary: 217.2 91.2% 59.8%;
    --primary-foreground: 222.2 47.4% 11.2%;
    --secondary: 217.2 32.6% 17.5%;
    --secondary-foreground: 210 40% 98%;
    --muted: 217.2 32.6% 17.5%;
    --muted-foreground: 215 20.2% 65.1%;
    --accent: 217.2 32.6% 17.5%;
    --accent-foreground: 210 40% 98%;
    --destructive: 0 62.8% 30.6%;
    --destructive-foreground: 210 40% 98%;
    --border: 217.2 32.6% 17.5%;
    --input: 217.2 32.6% 17.5%;
    --ring: 224.3 76.3% 48%;
  }
}

@layer base {
  * {
    @apply border-border;
  }
  body {
    @apply bg-background text-foreground;
  }
}
```

## 第三阶段：shadcn/ui 集成

### 1. shadcn 配置

**components.json**:
```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "default",
  "rsc": false,
  "tsx": true,
  "tailwind": {
    "config": "tailwind.config.ts",
    "css": "src/styles/globals.css",
    "baseColor": "slate",
    "cssVariables": true
  },
  "aliases": {
    "components": "@/primitives",
    "utils": "@/utils"
  }
}
```

### 2. 工具函数

**src/utils/cn.ts**:
```typescript
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
```

## 第四阶段：组件开发

### 1. 使用 shadcn CLI 安装 Primitive 组件

**重要原则**: primitives/ 目录中的组件必须使用 shadcn CLI 直接安装，**不允许做任何修改**。

```bash
# 方式 1: 使用 pnpm script（推荐）
pnpm ui add button
pnpm ui add input
pnpm ui add card
pnpm ui add select
pnpm ui add checkbox
# 根据需要继续安装其他组件...
```

```bash
# 方式 2: 使用 pnpx
pnpx shadcn@latest add button
```

shadcn CLI 会自动将组件安装到 `src/primitives/` 目录（根据 components.json 配置）。

**注意**:
- 这些组件保持 shadcn 原始代码，不做任何修改
- 保留完整的定制能力和 API
- 用户可以直接使用这些原始组件进行深度定制

### 2. Ant-like 封装组件示例

**src/components/Button/types.ts**:
```typescript
import type { ButtonProps as PrimitiveButtonProps } from '@/primitives/button'

export interface ButtonProps extends Omit<PrimitiveButtonProps, 'variant'> {
  type?: 'primary' | 'default' | 'dashed' | 'text' | 'link'
  danger?: boolean
  loading?: boolean
  icon?: React.ReactNode
  block?: boolean
}
```

**src/components/Button/Button.tsx**:
```typescript
import * as React from 'react'
import { Button as PrimitiveButton } from '@/primitives/button'
import { cn } from '@/utils/cn'
import type { ButtonProps } from './types'

const typeToVariantMap = {
  primary: 'default',
  default: 'outline',
  dashed: 'outline',
  text: 'ghost',
  link: 'link',
} as const

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ 
    type = 'default',
    danger = false,
    loading = false,
    icon,
    block = false,
    className,
    children,
    disabled,
    ...props 
  }, ref) => {
    const variant = danger ? 'destructive' : typeToVariantMap[type]
    
    return (
      <PrimitiveButton
        ref={ref}
        variant={variant}
        disabled={disabled || loading}
        className={cn(
          type === 'dashed' && 'border-dashed',
          block && 'w-full',
          className
        )}
        {...props}
      >
        {loading && <span className="mr-2 animate-spin">⏳</span>}
        {icon && <span className="mr-2">{icon}</span>}
        {children}
      </PrimitiveButton>
    )
  }
)
Button.displayName = 'Button'
```

**src/components/Button/index.ts**:
```typescript
export { Button } from './Button'
export type { ButtonProps } from './types'
```

## 第五阶段：主题系统

### 1. Theme Hook

**src/hooks/use-theme.ts**:
```typescript
import { useEffect, useState } from 'react'

type Theme = 'light' | 'dark' | 'system'

export function useTheme() {
  const [theme, setTheme] = useState<Theme>('system')

  useEffect(() => {
    const root = window.document.documentElement
    root.classList.remove('light', 'dark')

    if (theme === 'system') {
      const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light'
      root.classList.add(systemTheme)
      return
    }

    root.classList.add(theme)
  }, [theme])

  return { theme, setTheme }
}
```

## 第六阶段：导出配置

### 1. Primitives 导出

**src/primitives/index.ts**:
```typescript
export { Button, buttonVariants } from './button'
export type { ButtonProps } from './button'
// 其他 primitive 组件...
```

### 2. Components 导出

**src/components/index.ts**:
```typescript
export { Button } from './Button'
export type { ButtonProps } from './Button'
// 其他封装组件...
```

### 3. 主入口

**src/index.ts**:
```typescript
// 导出封装组件（默认导出）
export * from './components'

// 导出 hooks
export { useTheme } from './hooks/use-theme'

// 导出工具函数
export { cn } from './utils/cn'

// 导出样式
import './styles/globals.css'
```

## 第七阶段：VitePress 文档

### 1. VitePress 配置

**docs/.vitepress/config.ts**:
```typescript
import { defineConfig } from 'vitepress'

export default defineConfig({
  title: '@bizjs/iui',
  description: 'Ant-like UI component library',
  themeConfig: {
    nav: [
      { text: 'Guide', link: '/guide/getting-started' },
      { text: 'Components', link: '/components/' },
    ],
    sidebar: {
      '/guide/': [
        {
          text: 'Introduction',
          items: [
            { text: 'Getting Started', link: '/guide/getting-started' },
            { text: 'Installation', link: '/guide/installation' },
            { text: 'Theming', link: '/guide/theming' },
          ],
        },
      ],
      '/components/': [
        {
          text: 'Primitives',
          items: [
            { text: 'Button', link: '/components/primitives/button' },
          ],
        },
        {
          text: 'Ant-like Components',
          items: [
            { text: 'Button', link: '/components/button' },
          ],
        },
      ],
    },
  },
})
```

## 第八阶段：AI 提示文件

### 1. 组件使用指南

**`.ai/component-guide.md`**:
```markdown
# @bizjs/iui 组件使用指南

## 快速导入

```typescript
// 导入 ant-like 封装组件
import { Button } from '@bizjs/iui'

// 导入 shadcn 原始组件
import { Button as PrimitiveButton } from '@bizjs/iui/primitives'

// 导入样式
import '@bizjs/iui/styles'
```

## 组件分类

### 基础组件
- Button: 按钮组件
- Input: 输入框组件
- Card: 卡片组件

### 表单组件
- Form: 表单容器
- Select: 选择器
- Checkbox: 复选框

## 常见使用场景

### 场景 1: 基础按钮
```tsx
<Button type="primary">Primary Button</Button>
<Button type="default">Default Button</Button>
<Button danger>Danger Button</Button>
```

### 场景 2: 加载状态
```tsx
<Button loading>Loading...</Button>
```

### 场景 3: 自定义样式
```tsx
<Button className="custom-class">Custom Button</Button>
```
```

## 开发规范

### 1. 命名规范
- 组件文件：PascalCase (Button.tsx)
- 工具函数：camelCase (cn.ts)
- 类型文件：types.ts

### 2. 导出规范
- Primitives: 导出原始组件和类型
- Components: 导出封装组件和类型
- 主入口: 默认导出封装组件

### 3. 样式规范
- 使用 Tailwind CSS 类名
- 使用 CSS 变量支持主题
- 使用 cn() 函数合并类名

### 4. 类型规范
- 严格 TypeScript 模式
- 导出所有公共类型
- 使用 React.forwardRef 支持 ref
