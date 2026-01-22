# @bizjs/iui 定制化指南

## 样式定制的三个层级

### 层级 1: CSS 变量（全局主题）

修改 CSS 变量来定制全局主题：

```css
/* 在你的项目中 */
:root {
  /* 主色调 */
  --primary: 221.2 83.2% 53.3%;
  --primary-foreground: 210 40% 98%;
  
  /* 背景色 */
  --background: 0 0% 100%;
  --foreground: 222.2 84% 4.9%;
  
  /* 边框和输入 */
  --border: 214.3 31.8% 91.4%;
  --input: 214.3 31.8% 91.4%;
  
  /* 圆角 */
  --radius: 0.5rem;
}

.dark {
  --primary: 217.2 91.2% 59.8%;
  --background: 222.2 84% 4.9%;
  --foreground: 210 40% 98%;
}
```

### 层级 2: Tailwind 配置（项目级）

修改 `tailwind.config.ts` 来定制项目级样式：

```typescript
import type { Config } from 'tailwindcss'

export default {
  theme: {
    extend: {
      colors: {
        // 添加自定义颜色
        brand: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          // ...
          900: '#0c4a6e',
        },
      },
      borderRadius: {
        // 自定义圆角
        'card': '12px',
        'button': '8px',
      },
      spacing: {
        // 自定义间距
        '18': '4.5rem',
      },
    },
  },
} satisfies Config
```

### 层级 3: 组件级定制

#### 方式 1: 使用 styles prop

```tsx
import { Button } from '@bizjs/iui'

const customStyles: ButtonProps['styles'] = {
  root: {
    borderWidth: 2,
    borderStyle: 'dashed',
    borderRadius: '12px',
    padding: '12px 24px',
    fontSize: '16px',
    fontWeight: 600,
  },
  content: {
    letterSpacing: '0.5px',
  },
  icon: {
    width: '20px',
    height: '20px',
  }
}

<Button styles={customStyles}>Custom Button</Button>
```

#### 方式 2: 使用 classNames prop

```tsx
import { Button } from '@bizjs/iui'

<Button 
  classNames={{
    root: 'rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300',
    content: 'font-bold tracking-wide',
    icon: 'w-5 h-5'
  }}
>
  Custom Button
</Button>
```

#### 方式 3: 使用 className prop

```tsx
import { Button } from '@bizjs/iui'
import { cn } from '@bizjs/iui'

<Button 
  className={cn(
    'bg-gradient-to-r from-purple-500 to-pink-500',
    'hover:from-purple-600 hover:to-pink-600',
    'text-white border-none',
    'shadow-lg hover:shadow-xl'
  )}
>
  Gradient Button
</Button>
```

## 创建自定义主题

### 方案 1: 扩展 CSS 变量

```css
/* custom-theme.css */
@import '@bizjs/iui/styles';

/* 自定义主题 */
.theme-ocean {
  --primary: 199 89% 48%;
  --primary-foreground: 0 0% 100%;
  --secondary: 173 58% 39%;
  --accent: 43 96% 56%;
}

.theme-forest {
  --primary: 142 71% 45%;
  --primary-foreground: 0 0% 100%;
  --secondary: 84 81% 44%;
  --accent: 45 93% 47%;
}
```

```tsx
// 使用自定义主题
<div className="theme-ocean">
  <Button buttonType="primary">Ocean Theme</Button>
</div>

<div className="theme-forest">
  <Button buttonType="primary">Forest Theme</Button>
</div>
```

### 方案 2: 创建主题配置

```typescript
// themes.ts
export const themes = {
  ocean: {
    primary: '199 89% 48%',
    secondary: '173 58% 39%',
    accent: '43 96% 56%',
  },
  forest: {
    primary: '142 71% 45%',
    secondary: '84 81% 44%',
    accent: '45 93% 47%',
  },
  sunset: {
    primary: '14 91% 51%',
    secondary: '340 82% 52%',
    accent: '45 93% 47%',
  },
}

// ThemeProvider.tsx
import { useEffect } from 'react'

export function ThemeProvider({ theme, children }: { theme: keyof typeof themes, children: React.ReactNode }) {
  useEffect(() => {
    const root = document.documentElement
    const themeColors = themes[theme]
    
    Object.entries(themeColors).forEach(([key, value]) => {
      root.style.setProperty(`--${key}`, value)
    })
  }, [theme])
  
  return <>{children}</>
}
```

## 创建自定义组件变体

### 方案 1: 包装现有组件

```tsx
// CustomButton.tsx
import { Button, type ButtonProps } from '@bizjs/iui'

interface CustomButtonProps extends Omit<ButtonProps, 'buttonType'> {
  variant?: 'gradient' | 'glass' | 'neon'
}

export function CustomButton({ variant = 'gradient', ...props }: CustomButtonProps) {
  const variantStyles = {
    gradient: {
      root: 'bg-gradient-to-r from-purple-500 to-pink-500 text-white border-none hover:from-purple-600 hover:to-pink-600'
    },
    glass: {
      root: 'bg-white/10 backdrop-blur-md border-white/20 text-white hover:bg-white/20'
    },
    neon: {
      root: 'bg-black text-cyan-400 border-cyan-400 hover:shadow-[0_0_20px_rgba(34,211,238,0.5)]'
    }
  }
  
  return (
    <Button 
      classNames={variantStyles[variant]}
      {...props}
    />
  )
}

// 使用
<CustomButton variant="gradient">Gradient</CustomButton>
<CustomButton variant="glass">Glass</CustomButton>
<CustomButton variant="neon">Neon</CustomButton>
```

### 方案 2: 使用 Primitives 创建完全自定义的组件

```tsx
// BrandButton.tsx
import { Button as PrimitiveButton } from '@bizjs/iui/primitives'
import { cn } from '@bizjs/iui'

interface BrandButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  size?: 'sm' | 'md' | 'lg'
  variant?: 'solid' | 'outline' | 'ghost'
}

export function BrandButton({ 
  size = 'md', 
  variant = 'solid',
  className,
  ...props 
}: BrandButtonProps) {
  return (
    <PrimitiveButton
      className={cn(
        // 基础样式
        'font-semibold transition-all duration-200',
        // 尺寸
        size === 'sm' && 'h-8 px-3 text-sm',
        size === 'md' && 'h-10 px-4 text-base',
        size === 'lg' && 'h-12 px-6 text-lg',
        // 变体
        variant === 'solid' && 'bg-brand-600 text-white hover:bg-brand-700',
        variant === 'outline' && 'border-2 border-brand-600 text-brand-600 hover:bg-brand-50',
        variant === 'ghost' && 'text-brand-600 hover:bg-brand-50',
        className
      )}
      {...props}
    />
  )
}
```

## 响应式定制

### 使用 Tailwind 响应式类

```tsx
<Button 
  classNames={{
    root: cn(
      // 移动端
      'w-full px-4 py-2 text-sm',
      // 平板
      'md:w-auto md:px-6 md:py-3 md:text-base',
      // 桌面
      'lg:px-8 lg:py-4 lg:text-lg'
    )
  }}
>
  Responsive Button
</Button>
```

### 使用媒体查询

```tsx
import { Button } from '@bizjs/iui'
import { useMediaQuery } from '@/hooks/useMediaQuery'

function ResponsiveButton() {
  const isMobile = useMediaQuery('(max-width: 768px)')
  
  return (
    <Button 
      block={isMobile}
      styles={{
        root: {
          padding: isMobile ? '8px 16px' : '12px 24px'
        }
      }}
    >
      Responsive Button
    </Button>
  )
}
```

## 动画定制

### 使用 Tailwind 动画

```tsx
<Button 
  classNames={{
    root: cn(
      'transition-all duration-300',
      'hover:scale-105 hover:shadow-lg',
      'active:scale-95',
      'animate-pulse' // 或其他 Tailwind 动画
    )
  }}
>
  Animated Button
</Button>
```

### 使用 CSS 动画

```css
/* custom-animations.css */
@keyframes shimmer {
  0% { background-position: -1000px 0; }
  100% { background-position: 1000px 0; }
}

.button-shimmer {
  background: linear-gradient(
    90deg,
    #667eea 0%,
    #764ba2 50%,
    #667eea 100%
  );
  background-size: 200% auto;
  animation: shimmer 3s linear infinite;
}
```

```tsx
<Button className="button-shimmer">
  Shimmer Button
</Button>
```

### 使用 Framer Motion

```tsx
import { Button } from '@bizjs/iui'
import { motion } from 'framer-motion'

function AnimatedButton() {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: 'spring', stiffness: 400, damping: 17 }}
    >
      <Button buttonType="primary">
        Spring Animation
      </Button>
    </motion.div>
  )
}
```

## 状态定制

### 悬停状态

```tsx
<Button 
  classNames={{
    root: cn(
      'transition-all duration-200',
      'hover:bg-gradient-to-r hover:from-blue-500 hover:to-purple-500',
      'hover:text-white hover:border-transparent',
      'hover:shadow-lg hover:-translate-y-0.5'
    )
  }}
>
  Hover Effect
</Button>
```

### 激活状态

```tsx
<Button 
  classNames={{
    root: cn(
      'active:scale-95',
      'active:shadow-inner',
      'active:bg-blue-700'
    )
  }}
>
  Active Effect
</Button>
```

### 禁用状态

```tsx
<Button 
  disabled
  classNames={{
    root: 'disabled:opacity-50 disabled:cursor-not-allowed disabled:grayscale'
  }}
>
  Disabled Button
</Button>
```

### 加载状态

```tsx
<Button 
  loading
  classNames={{
    root: 'data-[loading=true]:opacity-70 data-[loading=true]:cursor-wait'
  }}
>
  Loading Button
</Button>
```

## 图标定制

### 自定义图标大小和颜色

```tsx
<Button 
  icon={<Icon />}
  classNames={{
    icon: 'w-6 h-6 text-blue-500'
  }}
>
  Custom Icon
</Button>
```

### 图标动画

```tsx
<Button 
  icon={<Icon />}
  classNames={{
    icon: 'animate-spin' // 或 'animate-bounce', 'animate-pulse'
  }}
>
  Animated Icon
</Button>
```

### 图标位置

```tsx
// 图标在右侧
<Button 
  classNames={{
    root: 'flex-row-reverse'
  }}
  icon={<Icon />}
>
  Icon Right
</Button>
```

## 最佳实践

### 1. 创建设计系统

```typescript
// design-system.ts
export const buttonStyles = {
  primary: {
    root: 'bg-blue-600 text-white hover:bg-blue-700',
  },
  secondary: {
    root: 'bg-gray-200 text-gray-900 hover:bg-gray-300',
  },
  danger: {
    root: 'bg-red-600 text-white hover:bg-red-700',
  },
}

export const buttonSizes = {
  sm: { root: 'h-8 px-3 text-sm' },
  md: { root: 'h-10 px-4 text-base' },
  lg: { root: 'h-12 px-6 text-lg' },
}
```

### 2. 使用 CSS-in-JS

```tsx
import { Button } from '@bizjs/iui'
import { css } from '@emotion/react'

const buttonStyle = css`
  background: linear-gradient(45deg, #fe6b8b 30%, #ff8e53 90%);
  border: 0;
  color: white;
  padding: 12px 24px;
  box-shadow: 0 3px 5px 2px rgba(255, 105, 135, .3);
`

<Button className={buttonStyle.toString()}>
  Emotion Button
</Button>
```

### 3. 主题切换

```tsx
import { Button, useTheme } from '@bizjs/iui'

function ThemedButton() {
  const { theme } = useTheme()
  
  return (
    <Button 
      classNames={{
        root: theme === 'dark' 
          ? 'bg-gray-800 text-white hover:bg-gray-700'
          : 'bg-white text-gray-900 hover:bg-gray-100'
      }}
    >
      Themed Button
    </Button>
  )
}
```

### 4. 可复用的样式组合

```typescript
// button-variants.ts
import { cn } from '@bizjs/iui'

export const buttonVariants = {
  gradient: (from: string, to: string) => ({
    root: cn(
      `bg-gradient-to-r from-${from} to-${to}`,
      'text-white border-none',
      `hover:from-${from}/90 hover:to-${to}/90`
    )
  }),
  
  glass: () => ({
    root: cn(
      'bg-white/10 backdrop-blur-md',
      'border-white/20',
      'hover:bg-white/20'
    )
  }),
  
  neon: (color: string) => ({
    root: cn(
      'bg-black',
      `text-${color}-400 border-${color}-400`,
      `hover:shadow-[0_0_20px_rgba(var(--${color}),0.5)]`
    )
  })
}

// 使用
<Button classNames={buttonVariants.gradient('purple-500', 'pink-500')}>
  Gradient
</Button>
```

## 调试技巧

### 1. 检查应用的类名

```tsx
<Button 
  className="debug-button"
  classNames={{
    root: 'debug-root',
    content: 'debug-content'
  }}
>
  Debug Button
</Button>
```

### 2. 使用浏览器开发工具

- 检查元素的计算样式
- 查看应用的 CSS 变量
- 测试不同的类名组合

### 3. 使用 Tailwind 的 JIT 模式

确保 `tailwind.config.ts` 中包含所有需要的内容路径：

```typescript
export default {
  content: [
    './src/**/*.{ts,tsx}',
    './node_modules/@bizjs/iui/**/*.{js,ts,jsx,tsx}', // 包含组件库
  ],
}
```
