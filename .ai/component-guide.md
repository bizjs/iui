# @bizjs/iui 组件使用指南

## 快速导入

```typescript
// 导入 ant-like 封装组件（推荐）
import { Button } from '@bizjs/iui'
import '@bizjs/iui/styles'

// 导入 shadcn 原始组件（深度定制）
import { Button as PrimitiveButton } from '@bizjs/iui/primitives'

// 导入 hooks
import { useTheme } from '@bizjs/iui'

// 导入工具函数
import { cn } from '@bizjs/iui'
```

## 组件列表

### 基础组件

#### Button 按钮

**ant-like 封装组件**:
```tsx
import { Button } from '@bizjs/iui'

// 基础用法
<Button buttonType="primary">Primary Button</Button>
<Button buttonType="default">Default Button</Button>
<Button buttonType="dashed">Dashed Button</Button>
<Button buttonType="text">Text Button</Button>
<Button buttonType="link">Link Button</Button>

// 危险按钮
<Button danger>Danger Button</Button>
<Button buttonType="primary" danger>Primary Danger</Button>

// 加载状态
<Button loading>Loading...</Button>

// 带图标
<Button icon={<Icon />}>With Icon</Button>

// 块级按钮
<Button block>Block Button</Button>

// 样式定制 - 使用 styles
<Button 
  buttonType="primary"
  styles={{
    root: { borderWidth: 2, borderStyle: 'dashed' },
    content: { fontStyle: 'italic' },
    icon: { opacity: 0.85 }
  }}
  icon={<Icon />}
>
  Custom Styles
</Button>

// 样式定制 - 使用 classNames
<Button 
  buttonType="default"
  classNames={{
    root: 'bg-black text-white border-none hover:bg-gray-800',
    icon: 'text-white/90'
  }}
  icon={<Icon />}
>
  Custom Classes
</Button>

// 混合使用
<Button 
  buttonType="primary"
  styles={{ root: { minWidth: 120 } }}
  classNames={{ root: 'shadow-lg hover:shadow-xl' }}
>
  Mixed Styles
</Button>
```

**shadcn 原始组件**:
```tsx
import { Button } from '@bizjs/iui/primitives'

<Button variant="default">Default</Button>
<Button variant="destructive">Destructive</Button>
<Button variant="outline">Outline</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="link">Link</Button>

<Button size="default">Default Size</Button>
<Button size="sm">Small</Button>
<Button size="lg">Large</Button>
<Button size="icon">Icon</Button>
```

## 样式定制

### 方式 1: 使用 styles prop（内联样式）

适合动态样式、精确数值控制：

```tsx
const buttonStyles: ButtonProps['styles'] = {
  root: { 
    borderWidth: 2, 
    borderStyle: 'dashed',
    minWidth: 120 
  },
  content: { 
    fontStyle: 'italic',
    fontSize: '16px' 
  },
  icon: { 
    opacity: 0.85,
    marginRight: 8 
  }
}

<Button styles={buttonStyles} icon={<Icon />}>
  Styled Button
</Button>
```

### 方式 2: 使用 classNames prop（Tailwind 类名）

适合静态样式、响应式设计：

```tsx
<Button 
  classNames={{
    root: 'bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600',
    content: 'font-bold text-lg',
    icon: 'animate-spin'
  }}
  icon={<Icon />}
>
  Gradient Button
</Button>

// 响应式设计
<Button 
  classNames={{
    root: 'w-full md:w-auto px-4 md:px-8',
    content: 'text-sm md:text-base'
  }}
>
  Responsive Button
</Button>
```

### 方式 3: 混合使用

```tsx
<Button 
  styles={{
    root: { minWidth: 120 },  // 精确控制
    icon: { marginRight: 8 }
  }}
  classNames={{
    root: 'shadow-lg hover:shadow-xl transition-all',  // Tailwind 动画
    content: 'font-semibold'
  }}
  icon={<Icon />}
>
  Mixed Styles
</Button>
```

## 主题系统

### 使用 useTheme Hook

```tsx
import { useTheme } from '@bizjs/iui'

function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  
  return (
    <Button 
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
    >
      Toggle Theme
    </Button>
  )
}
```

### CSS 变量定制

在你的项目中覆盖 CSS 变量：

```css
:root {
  --primary: 221.2 83.2% 53.3%;
  --primary-foreground: 210 40% 98%;
  --radius: 0.5rem;
}

.dark {
  --primary: 217.2 91.2% 59.8%;
  --primary-foreground: 222.2 47.4% 11.2%;
}
```

## 工具函数

### cn() - 类名合并

```tsx
import { cn } from '@bizjs/iui'

<Button 
  className={cn(
    'base-class',
    isActive && 'active-class',
    'hover:bg-blue-500'
  )}
>
  Button
</Button>
```

## 常见使用场景

### 场景 1: 表单提交按钮

```tsx
<Button 
  buttonType="primary" 
  loading={isSubmitting}
  disabled={!isValid}
  type="submit"
>
  Submit
</Button>
```

### 场景 2: 带图标的操作按钮

```tsx
<Button 
  buttonType="default"
  icon={<DeleteIcon />}
  danger
  onClick={handleDelete}
>
  Delete
</Button>
```

### 场景 3: 响应式按钮组

```tsx
<div className="flex flex-col md:flex-row gap-2">
  <Button block className="md:w-auto">Button 1</Button>
  <Button block className="md:w-auto">Button 2</Button>
  <Button block className="md:w-auto">Button 3</Button>
</div>
```

### 场景 4: 自定义主题按钮

```tsx
<Button 
  classNames={{
    root: 'bg-gradient-to-r from-pink-500 to-yellow-500 text-white border-none hover:from-pink-600 hover:to-yellow-600'
  }}
>
  Custom Theme
</Button>
```

## TypeScript 类型

```typescript
import type { ButtonProps } from '@bizjs/iui'

// 定义样式
const styles: ButtonProps['styles'] = {
  root: { borderWidth: 2 },
  content: { fontWeight: 600 }
}

// 定义类名
const classNames: ButtonProps['classNames'] = {
  root: 'shadow-lg',
  content: 'font-bold'
}

// 组件 props
const buttonProps: ButtonProps = {
  buttonType: 'primary',
  danger: false,
  loading: false,
  icon: <Icon />,
  block: false,
  styles,
  classNames
}
```

## 最佳实践

1. **优先使用 ant-like 组件**：简单场景使用封装组件
2. **需要深度定制时使用 primitives**：完全控制样式和行为
3. **动态样式用 styles**：运行时计算的样式
4. **静态样式用 classNames**：Tailwind 类名，支持响应式
5. **保持类型安全**：使用 TypeScript 类型定义
