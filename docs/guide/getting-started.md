# Getting Started

欢迎使用 @bizjs/iui！这是一个基于 shadcn/ui 和 Tailwind CSS v4 的 ant-like 风格组件库。

## 特性

- 🎨 **双层导出策略**: Primitives（shadcn 原始组件）+ Components（ant-like 封装组件）
- 🎯 **灵活的样式定制**: 支持 `styles` 和 `classNames` props
- 🌗 **暗色模式**: 内置暗色模式支持，基于 CSS 变量
- 📦 **TypeScript**: 完整的 TypeScript 支持，严格模式
- ⚡ **现代技术栈**: Vite 7.x + Tailwind CSS v4 + React 18+

## 安装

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

## 基础使用

### 1. 导入样式

在你的应用入口文件中导入样式：

```tsx
// main.tsx 或 App.tsx
import '@bizjs/iui/styles'
```

### 2. 使用组件

```tsx
import { Button } from '@bizjs/iui'

function App() {
  return (
    <div>
      <Button buttonType="primary">
        Primary Button
      </Button>
      <Button buttonType="default">
        Default Button
      </Button>
    </div>
  )
}
```

### 3. 使用主题

```tsx
import { Button, useTheme } from '@bizjs/iui'

function App() {
  const { theme, setTheme } = useTheme()
  
  return (
    <div>
      <Button 
        onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      >
        Toggle Theme
      </Button>
    </div>
  )
}
```

## 两种使用方式

### 方式 1: 使用 ant-like 组件（推荐）

适合大多数场景，提供简洁的 API：

```tsx
import { Button } from '@bizjs/iui'

<Button 
  buttonType="primary"
  danger
  loading={isLoading}
  icon={<Icon />}
>
  Submit
</Button>
```

### 方式 2: 使用 Primitives（深度定制）

当需要完全控制时，使用 shadcn 原始组件：

```tsx
import { Button } from '@bizjs/iui/primitives'

<Button 
  variant="default"
  size="lg"
  className="custom-class"
>
  Custom Button
</Button>
```

## 样式定制

### 使用 styles prop

```tsx
<Button 
  buttonType="primary"
  styles={{
    root: { borderWidth: 2, borderRadius: '12px' },
    content: { fontWeight: 600 },
    icon: { opacity: 0.85 }
  }}
  icon={<Icon />}
>
  Custom Styles
</Button>
```

### 使用 classNames prop

```tsx
<Button 
  buttonType="primary"
  classNames={{
    root: 'shadow-lg hover:shadow-xl transition-all',
    content: 'font-bold',
    icon: 'animate-spin'
  }}
  icon={<Icon />}
>
  Custom Classes
</Button>
```

### 混合使用

```tsx
<Button 
  buttonType="primary"
  styles={{ root: { minWidth: 120 } }}
  classNames={{ root: 'shadow-lg' }}
>
  Mixed Styles
</Button>
```

## 下一步

- [安装指南](/guide/installation) - 详细的安装和配置说明
- [快速开始](/guide/quick-start) - 快速上手教程
- [组件文档](/components/button) - 查看所有组件
- [主题定制](/guide/theming) - 学习如何定制主题

## 需要帮助？

- [GitHub Issues](https://github.com/bizjs/iui/issues)
- [GitHub Discussions](https://github.com/bizjs/iui/discussions)
