# @bizjs/iui 组件库架构规划

## 项目概述

@bizjs/iui 是一个基于 shadcn/ui 和 Tailwind CSS v4 的 ant-like 风格组件库，提供两层组件导出：
- **Primitives**: 原始 shadcn 组件，保留完整定制能力
- **Components**: 封装的 ant-like 风格组件，开箱即用

## 技术栈

- **包管理**: pnpm
- **构建工具**: Vite (库模式)
- **UI 框架**: React 18+
- **样式方案**: Tailwind CSS v4 + shadcn/ui
- **类型系统**: TypeScript (严格模式)
- **文档站**: VitePress
- **代码规范**: ESLint + Prettier

## 项目结构

```
iui/
├── src/
│   ├── primitives/          # shadcn 原始组件
│   │   ├── button.tsx
│   │   ├── input.tsx
│   │   ├── card.tsx
│   │   └── index.ts
│   ├── components/          # ant-like 封装组件
│   │   ├── Button/
│   │   │   ├── index.tsx
│   │   │   ├── Button.tsx
│   │   │   └── types.ts
│   │   ├── Input/
│   │   └── index.ts
│   ├── styles/              # 样式系统
│   │   ├── globals.css
│   │   ├── themes.css
│   │   └── variables.css
│   ├── hooks/               # 共享 hooks
│   │   ├── use-theme.ts
│   │   └── index.ts
│   ├── utils/               # 工具函数
│   │   ├── cn.ts
│   │   └── index.ts
│   └── index.ts             # 主入口
├── docs/                    # VitePress 文档站
│   ├── .vitepress/
│   ├── guide/
│   ├── components/
│   └── index.md
├── .ai/                     # AI 友好提示文件
│   ├── component-guide.md
│   ├── usage-examples.md
│   └── customization.md
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.ts
├── components.json          # shadcn 配置
└── README.md
```

## 架构设计

### 1. 双层导出策略

```mermaid
graph TB
    A[IUI 组件库] --> B[Primitives 层]
    A --> C[Components 层]
    B --> D[shadcn 原始组件]
    B --> E[完整定制能力]
    C --> F[ant-like 封装]
    C --> G[开箱即用]
    D --> H[用户项目]
    F --> H
```

### 2. 组件导出方式

```typescript
// 用户可以这样导入
import { Button } from 'iui'                    // ant-like 封装组件
import { Button as PrimitiveButton } from 'iui/primitives'  // shadcn 原始组件
```

### 3. 样式定制层级

```mermaid
graph LR
    A[Tailwind CSS v4] --> B[CSS 变量系统]
    B --> C[shadcn 主题]
    C --> D[Primitives 组件]
    C --> E[Components 组件]
    D --> F[用户定制]
    E --> F
```

## 核心功能设计

### 1. 主题系统

**CSS 变量架构**:
```css
:root {
  --background: 0 0% 100%;
  --foreground: 222.2 84% 4.9%;
  --primary: 221.2 83.2% 53.3%;
  /* ... */
}

.dark {
  --background: 222.2 84% 4.9%;
  --foreground: 210 40% 98%;
  /* ... */
}
```

**主题切换 Hook**:
```typescript
const { theme, setTheme } = useTheme()
```

### 2. 组件封装原则

**Primitives 层**:
- 直接使用 shadcn 组件
- 保留所有原始 props
- 最小化封装
- 完整类型导出

**Components 层**:
- 基于 Primitives 构建
- 添加 ant-like 默认样式
- 简化 API
- 预设常用配置

### 3. TypeScript 类型系统

```typescript
// primitives/button.tsx
export interface PrimitiveButtonProps 
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'destructive' | 'outline' | 'ghost'
  size?: 'default' | 'sm' | 'lg' | 'icon'
}

// components/Button/types.ts
export interface ButtonProps extends PrimitiveButtonProps {
  type?: 'primary' | 'default' | 'dashed' | 'text' | 'link'
  danger?: boolean
  loading?: boolean
  icon?: React.ReactNode
}
```

## AI 友好提示文件设计

### `.ai/component-guide.md`
- 组件列表和分类
- 每个组件的核心功能
- 常见使用场景

### `.ai/usage-examples.md`
- 完整代码示例
- 最佳实践
- 常见组合模式

### `.ai/customization.md`
- 样式定制方法
- 主题配置指南
- Tailwind 类名覆盖

## 构建配置

### Vite 库模式配置

```typescript
// vite.config.ts
export default defineConfig({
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

### Package.json 导出配置

```json
{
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
  }
}
```

## 示例组件实现

### Button 组件对比

**Primitive Button** (src/primitives/button.tsx):
```typescript
import { cn } from '@/utils/cn'

export const Button = ({ className, variant = 'default', ...props }) => {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center rounded-md',
        variants[variant],
        className
      )}
      {...props}
    />
  )
}
```

**Ant-like Button** (src/components/Button/Button.tsx):
```typescript
import { Button as PrimitiveButton } from '@/primitives/button'

export const Button = ({ 
  type = 'default',
  danger,
  loading,
  icon,
  children,
  ...props 
}) => {
  const variant = mapTypeToVariant(type, danger)
  
  return (
    <PrimitiveButton variant={variant} {...props}>
      {loading && <Spinner />}
      {icon}
      {children}
    </PrimitiveButton>
  )
}
```

## 文档站结构

```
docs/
├── guide/
│   ├── getting-started.md
│   ├── installation.md
│   ├── theming.md
│   └── customization.md
├── components/
│   ├── primitives/
│   │   ├── button.md
│   │   └── input.md
│   └── ant-like/
│       ├── button.md
│       └── input.md
└── examples/
    ├── forms.md
    └── layouts.md
```

## 开发流程

1. **初始化阶段**: 搭建项目基础结构
2. **集成阶段**: 配置 shadcn + Tailwind CSS v4
3. **开发阶段**: 实现 Primitives 和 Components
4. **文档阶段**: 编写文档和示例
5. **优化阶段**: 性能优化和类型完善

## 质量保证

- **类型安全**: 严格 TypeScript 模式
- **代码规范**: ESLint + Prettier
- **样式一致**: Tailwind CSS 约束
- **文档完整**: VitePress + AI 提示文件
- **可定制性**: 保留 shadcn 和 Tailwind 定制能力

## 关键决策

1. **单包结构**: 简化依赖管理，统一版本控制
2. **双层导出**: 平衡易用性和灵活性
3. **CSS 变量**: 支持主题切换和深度定制
4. **Vite 构建**: 快速开发体验和优化的产物
5. **VitePress 文档**: 与 Vite 生态集成，支持组件预览
