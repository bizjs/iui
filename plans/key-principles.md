# @bizjs/iui 核心原则

## 1. Primitives 层的不可变原则

### 核心规则
**Primitives 目录中的组件必须使用 shadcn CLI 直接安装，严禁做任何修改。**

### 原因
- 保持与 shadcn 生态的完全兼容
- 用户可以获得 shadcn 的所有更新和修复
- 保留完整的定制能力和 API
- 确保文档和社区资源的可用性

### 实施方式

```bash
# 使用 pnpm script 安装组件（推荐）
pnpm ui add button
pnpm ui add input
pnpm ui add card

# 或使用 pnpx
pnpx shadcn@latest add button
```

这些组件会自动安装到 `src/primitives/` 目录（根据 [`components.json`](components.json) 配置）。

### 导出方式

**src/primitives/index.ts**:
```typescript
// 直接导出 shadcn 安装的组件，不做任何修改
export * from './button'
export * from './input'
export * from './card'
```

## 2. Components 层的封装原则

### 核心规则
**Components 层基于 Primitives 构建，提供 ant-like 风格的封装。**

### 封装策略
- 导入 Primitives 组件作为基础
- 添加 ant-like API 和默认样式
- 简化常用场景的使用
- 保持与 Primitives 的兼容性

### 示例

**src/components/Button/Button.tsx**:
```typescript
import { Button as PrimitiveButton } from '@/primitives/button'

export const Button = ({ type = 'default', danger, ...props }) => {
  // 将 ant-like API 映射到 shadcn API
  const variant = mapTypeToVariant(type, danger)
  return <PrimitiveButton variant={variant} {...props} />
}
```

## 3. 双层导出策略

### 用户使用方式

```typescript
// 方式 1: 使用 ant-like 封装组件（简单易用）
import { Button } from '@bizjs/iui'
<Button type="primary">Click me</Button>

// 方式 2: 使用 shadcn 原始组件（完全定制）
import { Button } from '@bizjs/iui/primitives'
<Button variant="default">Click me</Button>
```

### 优势
- **易用性**: Components 层提供开箱即用的体验
- **灵活性**: Primitives 层保留完整定制能力
- **兼容性**: 两层可以混合使用

## 4. 样式定制能力保留

### CSS 变量系统
所有样式通过 CSS 变量定义，用户可以完全定制：

```css
:root {
  --primary: 221.2 83.2% 53.3%;
  --radius: 0.5rem;
  /* 用户可以覆盖任何变量 */
}
```

### Tailwind 类名覆盖
用户可以通过 className 覆盖任何样式：

```tsx
<Button className="bg-red-500 hover:bg-red-600">
  Custom Style
</Button>
```

### 主题配置
用户可以修改 [`tailwind.config.ts`](tailwind.config.ts) 来定制整体主题。

## 5. 构建和导出配置

### Package.json 导出

```json
{
  "exports": {
    ".": {
      "import": "./dist/index.js",
      "types": "./dist/index.d.ts"
    },
    "./primitives": {
      "import": "./dist/primitives.js",
      "types": "./dist/primitives.d.ts"
    },
    "./styles": "./dist/styles.css"
  }
}
```

### Vite 构建配置

```typescript
{
  build: {
    lib: {
      entry: {
        index: 'src/index.ts',        // Components 层
        primitives: 'src/primitives/index.ts'  // Primitives 层
      }
    }
  }
}
```

## 6. TypeScript 类型系统

### 严格模式
- 启用所有 TypeScript 严格检查
- 导出所有公共类型
- 使用 React.forwardRef 支持 ref

### 类型导出示例

```typescript
// Primitives 层：导出 shadcn 原始类型
export type { ButtonProps } from './button'

// Components 层：扩展类型
export interface ButtonProps extends Omit<PrimitiveButtonProps, 'variant'> {
  type?: 'primary' | 'default' | 'dashed'
  danger?: boolean
}
```

## 7. 文档和 AI 友好性

### 文档结构
- **Guide**: 快速开始、安装、主题配置
- **Primitives**: shadcn 原始组件文档
- **Components**: ant-like 封装组件文档

### AI 提示文件
在 `.ai/` 目录提供：
- 组件使用指南
- 常见场景示例
- 定制化方法

## 8. 开发工作流

### 添加新组件的流程

1. **安装 Primitive 组件**
   ```bash
   pnpm ui add [component-name]
   ```

2. **在 primitives/index.ts 中导出**
   ```typescript
   export * from './[component-name]'
   ```

3. **创建 Components 封装**
   ```
   src/components/[ComponentName]/
   ├── index.ts
   ├── [ComponentName].tsx
   └── types.ts
   ```

4. **在 components/index.ts 中导出**
   ```typescript
   export * from './[ComponentName]'
   ```

5. **编写文档**
   - `docs/components/primitives/[component-name].md`
   - `docs/components/[component-name].md`

## 9. 质量保证

### 代码规范
- ESLint + Prettier 自动格式化
- 严格 TypeScript 类型检查
- 统一的命名规范

### 测试策略
- 组件功能测试
- 类型检查测试
- 构建产物验证

### 版本管理
- 语义化版本控制
- 变更日志维护
- 向后兼容性保证

## 10. 关键决策总结

| 决策点 | 选择 | 原因 |
|--------|------|------|
| Primitives 处理 | shadcn CLI 安装，不修改 | 保持生态兼容性 |
| 封装策略 | 双层导出 | 平衡易用性和灵活性 |
| 样式方案 | CSS 变量 + Tailwind | 支持深度定制 |
| 构建工具 | Vite | 快速开发体验 |
| 文档方案 | VitePress | 与 Vite 生态集成 |
| 包结构 | 单包多入口 | 简化依赖管理 |
| TypeScript | 严格模式 | 类型安全保证 |
| 主题系统 | CSS 变量 | 支持暗色模式 |
