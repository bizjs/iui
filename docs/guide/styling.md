# 样式定制

@bizjs/iui 提供了三层样式定制系统，让你可以灵活地定制组件外观。

## 三层定制系统

### 1. CSS 变量（全局主题）

最底层，影响所有组件的基础样式。

```css
:root {
  --primary: 221.2 83.2% 53.3%;
  --radius: 0.5rem;
}
```

### 2. styles prop（内联样式）

中间层，使用 React CSSProperties 对象定制单个组件。

```tsx
<Button 
  styles={{
    root: { borderRadius: '12px' },
    content: { fontWeight: 600 }
  }}
/>
```

### 3. classNames prop（Tailwind 类）

最上层，使用 Tailwind CSS 类名进行精细控制。

```tsx
<Button 
  classNames={{
    root: 'rounded-xl shadow-lg',
    content: 'font-semibold'
  }}
/>
```

## 使用 styles prop

[`styles`](../../src/components/Button/types.ts) prop 接受一个对象，包含组件各部分的 CSSProperties。

### Button 组件

```tsx
import { Button } from '@bizjs/iui'

<Button 
  buttonType="primary"
  styles={{
    root: {
      borderRadius: '20px',
      padding: '12px 32px',
      fontSize: '16px',
      fontWeight: 600,
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
    },
    content: {
      letterSpacing: '0.5px',
    },
    icon: {
      width: '20px',
      height: '20px',
    }
  }}
  icon={<Icon />}
>
  Custom Button
</Button>
```

### 优点

- 类型安全（TypeScript 支持）
- 动态值（可以使用 JavaScript 表达式）
- 优先级高（内联样式）

### 缺点

- 不支持伪类（如 `:hover`）
- 不支持媒体查询
- 代码较冗长

## 使用 classNames prop

[`classNames`](../../src/components/Button/types.ts) prop 接受一个对象，包含组件各部分的类名字符串。

### Button 组件

```tsx
import { Button } from '@bizjs/iui'

<Button 
  buttonType="primary"
  classNames={{
    root: 'rounded-2xl px-8 text-lg font-semibold shadow-lg hover:shadow-xl transition-all',
    content: 'tracking-wide',
    icon: 'w-5 h-5'
  }}
  icon={<Icon />}
>
  Custom Button
</Button>
```

### 优点

- 支持伪类和媒体查询
- 简洁的语法
- 完整的 Tailwind CSS 功能

### 缺点

- 需要了解 Tailwind CSS
- 类名冲突需要注意优先级

## 混合使用

可以同时使用 [`styles`](../../src/components/Button/types.ts) 和 [`classNames`](../../src/components/Button/types.ts)：

```tsx
<Button 
  buttonType="primary"
  styles={{
    root: { minWidth: 120 }  // 动态最小宽度
  }}
  classNames={{
    root: 'rounded-xl shadow-lg hover:shadow-xl'  // Tailwind 类
  }}
>
  Mixed Styles
</Button>
```

## 使用 className prop

对于简单的样式覆盖，可以直接使用 `className` prop：

```tsx
<Button 
  buttonType="primary"
  className="rounded-full px-8 shadow-2xl"
>
  Simple Override
</Button>
```

## 响应式设计

使用 Tailwind CSS 的响应式前缀：

```tsx
<Button 
  classNames={{
    root: 'w-full md:w-auto px-4 md:px-8',
    content: 'text-sm md:text-base'
  }}
>
  Responsive Button
</Button>
```

## 暗色模式

使用 `dark:` 前缀：

```tsx
<Button 
  classNames={{
    root: 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white'
  }}
>
  Dark Mode Button
</Button>
```

## 动画和过渡

### 使用 Tailwind 动画

```tsx
<Button 
  classNames={{
    root: 'transition-all duration-300 hover:scale-105',
    icon: 'animate-spin'
  }}
  icon={<LoadingIcon />}
>
  Animated Button
</Button>
```

### 使用 CSS 动画

```css
/* styles/animations.css */
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

.pulse-animation {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}
```

```tsx
<Button className="pulse-animation">
  Pulsing Button
</Button>
```

## 使用 cn 工具函数

[`cn`](../../src/utils/cn.ts) 函数用于合并类名：

```tsx
import { Button, cn } from '@bizjs/iui'

<Button 
  className={cn(
    'bg-gradient-to-r from-purple-500 to-pink-500',
    'hover:from-purple-600 hover:to-pink-600',
    'text-white border-none shadow-lg',
    isActive && 'ring-2 ring-purple-300'
  )}
>
  Gradient Button
</Button>
```

## 完整示例

### 自定义主题按钮

```tsx
import { Button } from '@bizjs/iui'
import { Heart } from 'lucide-react'

function LikeButton({ liked, onLike }: { liked: boolean; onLike: () => void }) {
  return (
    <Button
      buttonType={liked ? 'primary' : 'default'}
      icon={<Heart />}
      onClick={onLike}
      styles={{
        root: {
          borderRadius: '24px',
          padding: '8px 20px',
        }
      }}
      classNames={{
        root: cn(
          'transition-all duration-300',
          liked && 'bg-gradient-to-r from-pink-500 to-red-500 border-none',
          liked && 'hover:from-pink-600 hover:to-red-600',
          liked && 'shadow-lg shadow-pink-500/50'
        ),
        icon: cn(
          'transition-transform duration-300',
          liked && 'fill-current scale-110'
        )
      }}
    >
      {liked ? 'Liked' : 'Like'}
    </Button>
  )
}
```

### 渐变按钮

```tsx
function GradientButton() {
  return (
    <Button
      classNames={{
        root: cn(
          'bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500',
          'hover:from-blue-600 hover:via-purple-600 hover:to-pink-600',
          'text-white border-none shadow-xl',
          'transition-all duration-300',
          'hover:shadow-2xl hover:scale-105'
        )
      }}
    >
      Gradient Button
    </Button>
  )
}
```

### 玻璃态按钮

```tsx
function GlassButton() {
  return (
    <Button
      classNames={{
        root: cn(
          'bg-white/10 backdrop-blur-lg',
          'border border-white/20',
          'text-white shadow-xl',
          'hover:bg-white/20',
          'transition-all duration-300'
        )
      }}
    >
      Glass Button
    </Button>
  )
}
```

### 霓虹按钮

```tsx
function NeonButton() {
  return (
    <Button
      classNames={{
        root: cn(
          'bg-transparent border-2 border-cyan-500',
          'text-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.5)]',
          'hover:bg-cyan-500 hover:text-white',
          'hover:shadow-[0_0_20px_rgba(6,182,212,0.8)]',
          'transition-all duration-300'
        )
      }}
    >
      Neon Button
    </Button>
  )
}
```

## 使用 Primitives 深度定制

如果需要完全控制，使用 shadcn 原始组件：

```tsx
import { Button } from '@bizjs/iui/primitives'
import { cn } from '@bizjs/iui'

<Button 
  variant="outline"
  className={cn(
    'relative overflow-hidden',
    'before:absolute before:inset-0',
    'before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent',
    'before:translate-x-[-200%] hover:before:translate-x-[200%]',
    'before:transition-transform before:duration-700'
  )}
>
  Shimmer Button
</Button>
```

## 最佳实践

1. **优先使用 classNames**: 对于大多数场景，Tailwind 类名更灵活
2. **styles 用于动态值**: 当需要 JavaScript 计算的值时使用 styles
3. **保持一致性**: 在项目中统一样式定制方式
4. **避免过度定制**: 尽量使用组件的默认样式
5. **使用 cn 函数**: 合并类名时使用 cn 避免冲突

## 样式优先级

从低到高：

1. CSS 变量（全局）
2. 组件默认样式
3. `className` prop
4. `classNames` prop
5. `styles` prop（最高）

## 相关资源

- [主题定制](/guide/theming) - 学习如何定制主题
- [Tailwind CSS 文档](https://tailwindcss.com/docs) - Tailwind CSS 官方文档
- [组件文档](/components/button) - 查看所有组件的样式选项
