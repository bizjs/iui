---
layout: home

hero:
  name: "@bizjs/iui"
  text: "Ant-like UI Components"
  tagline: Based on shadcn/ui and Tailwind CSS v4
  actions:
    - theme: brand
      text: Get Started
      link: /guide/getting-started
    - theme: alt
      text: View on GitHub
      link: https://github.com/bizjs/iui

features:
  - icon: 🎨
    title: Dual Export Strategy
    details: Primitives (shadcn原始组件) + Components (ant-like封装组件)，平衡易用性和灵活性
  
  - icon: 🎯
    title: Flexible Styling
    details: 支持 styles 和 classNames props，可以使用内联样式或 Tailwind 类名进行定制
  
  - icon: 🌗
    title: Dark Mode
    details: 内置暗色模式支持，基于 CSS 变量系统，轻松切换主题
  
  - icon: 📦
    title: TypeScript
    details: 完整的 TypeScript 支持，严格模式，提供优秀的类型推导
  
  - icon: ⚡
    title: Modern Stack
    details: Vite 7.x + Tailwind CSS v4 + React 18+，现代化的开发体验
  
  - icon: 🔧
    title: Highly Customizable
    details: 保留 shadcn 和 Tailwind 的完整定制能力，三层样式定制系统
---

## Quick Start

### Installation

```bash
pnpm add @bizjs/iui
```

### Usage

```tsx
import { Button } from '@bizjs/iui'
import '@bizjs/iui/styles'

function App() {
  return (
    <Button buttonType="primary">
      Click me
    </Button>
  )
}
```

### Customization

```tsx
<Button 
  buttonType="primary"
  styles={{ root: { borderWidth: 2 } }}
  classNames={{ root: 'shadow-lg' }}
  icon={<Icon />}
>
  Custom Button
</Button>
```

## Why @bizjs/iui?

- **🎨 Best of Both Worlds**: 结合 shadcn 的灵活性和 Ant Design 的易用性
- **🎯 Developer Friendly**: 简洁的 API，完整的 TypeScript 支持
- **🌗 Theme System**: 强大的主题系统，支持暗色模式
- **📦 Tree Shakable**: 按需导入，优化打包体积
- **🔧 Fully Customizable**: 三层样式定制系统，满足各种需求

## Community

- [GitHub](https://github.com/bizjs/iui)
- [Issues](https://github.com/bizjs/iui/issues)
- [Discussions](https://github.com/bizjs/iui/discussions)
