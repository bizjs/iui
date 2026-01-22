# 主题定制

@bizjs/iui 使用 CSS 变量系统，让你可以轻松定制主题颜色和样式。

## 默认主题

组件库内置了浅色和深色两套主题，基于 shadcn/ui 的设计系统。

## CSS 变量

所有主题颜色都通过 CSS 变量定义，你可以在全局样式中覆盖它们。

### 颜色变量

```css
:root {
  /* 背景色 */
  --background: 0 0% 100%;
  --foreground: 222.2 84% 4.9%;

  /* 卡片 */
  --card: 0 0% 100%;
  --card-foreground: 222.2 84% 4.9%;

  /* 弹出层 */
  --popover: 0 0% 100%;
  --popover-foreground: 222.2 84% 4.9%;

  /* 主色 */
  --primary: 221.2 83.2% 53.3%;
  --primary-foreground: 210 40% 98%;

  /* 次要色 */
  --secondary: 210 40% 96.1%;
  --secondary-foreground: 222.2 47.4% 11.2%;

  /* 静音色 */
  --muted: 210 40% 96.1%;
  --muted-foreground: 215.4 16.3% 46.9%;

  /* 强调色 */
  --accent: 210 40% 96.1%;
  --accent-foreground: 222.2 47.4% 11.2%;

  /* 破坏性操作 */
  --destructive: 0 84.2% 60.2%;
  --destructive-foreground: 210 40% 98%;

  /* 边框 */
  --border: 214.3 31.8% 91.4%;
  --input: 214.3 31.8% 91.4%;
  --ring: 221.2 83.2% 53.3%;

  /* 圆角 */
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
```

## 自定义主题

### 方法 1: 覆盖 CSS 变量

在你的全局 CSS 文件中覆盖变量：

```css
/* src/styles/theme.css */
:root {
  /* 自定义主色为紫色 */
  --primary: 270 91% 65%;
  --primary-foreground: 0 0% 100%;

  /* 自定义圆角 */
  --radius: 0.75rem;
}

.dark {
  --primary: 270 91% 70%;
  --primary-foreground: 0 0% 100%;
}
```

然后在入口文件导入：

```tsx
import '@bizjs/iui/styles'
import './styles/theme.css'
```

### 方法 2: 使用 Tailwind 配置

在 [`tailwind.config.ts`](../../tailwind.config.ts) 中扩展主题：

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
    extend: {
      colors: {
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        // 添加自定义颜色
        brand: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          500: '#0ea5e9',
          900: '#0c4a6e',
        },
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
    },
  },
} satisfies Config
```

## 预设主题

### 蓝色主题

```css
:root {
  --primary: 221.2 83.2% 53.3%;
  --primary-foreground: 210 40% 98%;
}
```

### 紫色主题

```css
:root {
  --primary: 270 91% 65%;
  --primary-foreground: 0 0% 100%;
}
```

### 绿色主题

```css
:root {
  --primary: 142 76% 36%;
  --primary-foreground: 0 0% 100%;
}
```

### 橙色主题

```css
:root {
  --primary: 24 95% 53%;
  --primary-foreground: 0 0% 100%;
}
```

## 暗色模式

### 使用 useTheme Hook

```tsx
import { useTheme } from '@bizjs/iui'

function ThemeToggle() {
  const { theme, setTheme } = useTheme()

  return (
    <button onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
      Toggle Theme
    </button>
  )
}
```

### 手动切换

```tsx
// 切换到暗色模式
document.documentElement.classList.add('dark')

// 切换到浅色模式
document.documentElement.classList.remove('dark')
```

### 系统主题

```tsx
import { useTheme } from '@bizjs/iui'

function App() {
  const { setTheme } = useTheme()

  // 使用系统主题
  setTheme('system')

  return <div>...</div>
}
```

## 完整示例

### 创建主题切换器

```tsx
import { Button, useTheme } from '@bizjs/iui'
import { Moon, Sun, Monitor } from 'lucide-react'

export function ThemeSelector() {
  const { theme, setTheme } = useTheme()

  return (
    <div className="flex gap-2">
      <Button
        buttonType={theme === 'light' ? 'primary' : 'default'}
        icon={<Sun />}
        onClick={() => setTheme('light')}
      >
        Light
      </Button>
      <Button
        buttonType={theme === 'dark' ? 'primary' : 'default'}
        icon={<Moon />}
        onClick={() => setTheme('dark')}
      >
        Dark
      </Button>
      <Button
        buttonType={theme === 'system' ? 'primary' : 'default'}
        icon={<Monitor />}
        onClick={() => setTheme('system')}
      >
        System
      </Button>
    </div>
  )
}
```

### 创建主题配置面板

```tsx
import { useState } from 'react'
import { Button } from '@bizjs/iui'

const themes = [
  { name: 'Blue', primary: '221.2 83.2% 53.3%' },
  { name: 'Purple', primary: '270 91% 65%' },
  { name: 'Green', primary: '142 76% 36%' },
  { name: 'Orange', primary: '24 95% 53%' },
]

export function ThemeCustomizer() {
  const [selectedTheme, setSelectedTheme] = useState(themes[0])

  const applyTheme = (theme: typeof themes[0]) => {
    document.documentElement.style.setProperty('--primary', theme.primary)
    setSelectedTheme(theme)
  }

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold">Choose Theme</h3>
      <div className="grid grid-cols-2 gap-2">
        {themes.map((theme) => (
          <Button
            key={theme.name}
            buttonType={selectedTheme.name === theme.name ? 'primary' : 'default'}
            onClick={() => applyTheme(theme)}
          >
            {theme.name}
          </Button>
        ))}
      </div>
    </div>
  )
}
```

## 最佳实践

1. **使用 CSS 变量**: 保持主题的一致性和可维护性
2. **提供暗色模式**: 现代应用应该支持暗色模式
3. **尊重系统偏好**: 默认使用系统主题设置
4. **测试对比度**: 确保文字和背景有足够的对比度
5. **保存用户偏好**: 将主题选择保存到 localStorage

## 相关资源

- [样式定制](/guide/styling) - 学习如何定制组件样式
- [Tailwind CSS 文档](https://tailwindcss.com/docs) - Tailwind CSS 官方文档
- [shadcn/ui 主题](https://ui.shadcn.com/themes) - shadcn/ui 主题生成器
