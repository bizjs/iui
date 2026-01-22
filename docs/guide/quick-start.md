# 快速开始

本教程将带你快速上手 @bizjs/iui，从安装到创建第一个应用。

## 创建新项目

### 使用 Vite 创建 React 项目

```bash
pnpm create vite my-app --template react-ts
cd my-app
pnpm install
```

### 安装 @bizjs/iui

```bash
pnpm add @bizjs/iui
```

### 安装 Tailwind CSS v4

```bash
pnpm add -D tailwindcss@next @tailwindcss/vite@next
```

## 配置项目

### 1. 配置 Vite

编辑 [`vite.config.ts`](../../vite.config.ts):

```ts
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

### 2. 配置 Tailwind CSS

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
} satisfies Config
```

### 3. 导入样式

编辑 `src/main.tsx`:

```tsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import '@bizjs/iui/styles'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
```

## 创建第一个组件

编辑 `src/App.tsx`:

```tsx
import { Button } from '@bizjs/iui'

function App() {
  const handleClick = () => {
    alert('Hello @bizjs/iui!')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-gray-900">
          Welcome to @bizjs/iui
        </h1>
        <p className="text-gray-600">
          A modern component library built with shadcn/ui and Tailwind CSS v4
        </p>
        <div className="flex gap-2 justify-center">
          <Button buttonType="primary" onClick={handleClick}>
            Get Started
          </Button>
          <Button buttonType="default">
            Learn More
          </Button>
        </div>
      </div>
    </div>
  )
}

export default App
```

## 运行项目

```bash
pnpm dev
```

打开浏览器访问 `http://localhost:5173`，你应该能看到一个简单的欢迎页面。

## 添加更多组件

### 创建登录表单

创建 `src/components/LoginForm.tsx`:

```tsx
import { Button } from '@bizjs/iui'
import { useState } from 'react'

export function LoginForm() {
  const [loading, setLoading] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    // 模拟 API 调用
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    console.log('Login:', { email, password })
    setLoading(false)
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Email
        </label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md"
          placeholder="your@email.com"
          required
        />
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Password
        </label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md"
          placeholder="••••••••"
          required
        />
      </div>
      
      <div className="flex gap-2">
        <Button 
          buttonType="primary" 
          type="submit"
          loading={loading}
          block
        >
          Login
        </Button>
        <Button 
          buttonType="default" 
          type="button"
          disabled={loading}
        >
          Cancel
        </Button>
      </div>
    </form>
  )
}
```

在 `src/App.tsx` 中使用：

```tsx
import { LoginForm } from './components/LoginForm'

function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white p-8 rounded-lg shadow-lg">
        <h1 className="text-2xl font-bold text-center mb-6">
          Login
        </h1>
        <LoginForm />
      </div>
    </div>
  )
}

export default App
```

## 添加暗色模式

### 创建主题切换器

创建 `src/components/ThemeToggle.tsx`:

```tsx
import { Button, useTheme } from '@bizjs/iui'
import { Moon, Sun } from 'lucide-react'

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()

  return (
    <Button
      buttonType="default"
      icon={theme === 'dark' ? <Sun /> : <Moon />}
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
      classNames={{
        root: 'fixed top-4 right-4'
      }}
    >
      {theme === 'dark' ? 'Light' : 'Dark'}
    </Button>
  )
}
```

在 `src/App.tsx` 中使用：

```tsx
import { LoginForm } from './components/LoginForm'
import { ThemeToggle } from './components/ThemeToggle'

function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <ThemeToggle />
      <div className="bg-card p-8 rounded-lg shadow-lg border">
        <h1 className="text-2xl font-bold text-center mb-6 text-foreground">
          Login
        </h1>
        <LoginForm />
      </div>
    </div>
  )
}

export default App
```

## 使用 Primitives

如果需要更深度的定制，可以使用 shadcn 原始组件：

```tsx
import { Button } from '@bizjs/iui/primitives'

function CustomButton() {
  return (
    <Button 
      variant="outline" 
      size="lg"
      className="bg-gradient-to-r from-purple-500 to-pink-500 text-white border-none"
    >
      Custom Primitive Button
    </Button>
  )
}
```

## 样式定制

### 使用 styles prop

```tsx
<Button 
  buttonType="primary"
  styles={{
    root: { 
      borderRadius: '20px',
      padding: '12px 32px',
      fontSize: '16px'
    }
  }}
>
  Custom Styles
</Button>
```

### 使用 classNames prop

```tsx
<Button 
  buttonType="primary"
  classNames={{
    root: 'rounded-full px-8 text-lg shadow-xl hover:shadow-2xl'
  }}
>
  Custom Classes
</Button>
```

## 下一步

现在你已经掌握了基础用法，可以继续学习：

- [组件文档](/components/button) - 查看所有可用组件
- [主题定制](/guide/theming) - 自定义主题颜色
- [样式定制](/guide/styling) - 深入了解样式定制系统
- [安装指南](/guide/installation) - 详细的配置说明

## 示例项目

查看完整的示例项目：

- [基础示例](https://github.com/bizjs/iui/tree/main/examples/basic)
- [暗色模式示例](https://github.com/bizjs/iui/tree/main/examples/dark-mode)
- [表单示例](https://github.com/bizjs/iui/tree/main/examples/forms)
