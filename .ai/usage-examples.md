# @bizjs/iui 使用示例

## 完整示例

### 示例 1: 登录表单

```tsx
import { Button, useTheme } from '@bizjs/iui'
import '@bizjs/iui/styles'
import { useState } from 'react'

function LoginForm() {
  const [loading, setLoading] = useState(false)
  const { theme, setTheme } = useTheme()
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    // 模拟 API 调用
    await new Promise(resolve => setTimeout(resolve, 2000))
    setLoading(false)
  }
  
  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-md mx-auto p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Login</h2>
        <Button 
          buttonType="text"
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        >
          Toggle Theme
        </Button>
      </div>
      
      <input 
        type="email" 
        placeholder="Email"
        className="w-full px-4 py-2 border rounded-md"
      />
      
      <input 
        type="password" 
        placeholder="Password"
        className="w-full px-4 py-2 border rounded-md"
      />
      
      <div className="flex gap-2">
        <Button 
          buttonType="primary" 
          type="submit"
          loading={loading}
          block
        >
          Login
        </Button>
        <Button buttonType="default" type="button">
          Cancel
        </Button>
      </div>
    </form>
  )
}
```

### 示例 2: 操作按钮组

```tsx
import { Button } from '@bizjs/iui'
import { EditIcon, DeleteIcon, ShareIcon } from 'lucide-react'

function ActionButtons() {
  return (
    <div className="flex gap-2">
      <Button 
        buttonType="default"
        icon={<EditIcon />}
        classNames={{
          root: 'hover:bg-blue-50 hover:border-blue-500',
          icon: 'text-blue-500'
        }}
      >
        Edit
      </Button>
      
      <Button 
        buttonType="default"
        icon={<ShareIcon />}
        classNames={{
          root: 'hover:bg-green-50 hover:border-green-500',
          icon: 'text-green-500'
        }}
      >
        Share
      </Button>
      
      <Button 
        danger
        icon={<DeleteIcon />}
      >
        Delete
      </Button>
    </div>
  )
}
```

### 示例 3: 自定义主题按钮

```tsx
import { Button } from '@bizjs/iui'

function CustomThemeButtons() {
  return (
    <div className="space-y-4">
      {/* 渐变按钮 */}
      <Button 
        classNames={{
          root: 'bg-gradient-to-r from-purple-500 to-pink-500 text-white border-none hover:from-purple-600 hover:to-pink-600'
        }}
      >
        Gradient Button
      </Button>
      
      {/* 玻璃态按钮 */}
      <Button 
        classNames={{
          root: 'bg-white/10 backdrop-blur-md border-white/20 text-white hover:bg-white/20'
        }}
      >
        Glass Button
      </Button>
      
      {/* 霓虹按钮 */}
      <Button 
        classNames={{
          root: 'bg-black text-cyan-400 border-cyan-400 hover:shadow-[0_0_20px_rgba(34,211,238,0.5)]'
        }}
      >
        Neon Button
      </Button>
      
      {/* 3D 按钮 */}
      <Button 
        styles={{
          root: {
            transform: 'translateY(0)',
            boxShadow: '0 4px 0 #1e40af',
            transition: 'all 0.1s'
          }
        }}
        classNames={{
          root: 'bg-blue-500 text-white border-none active:translate-y-1 active:shadow-none'
        }}
      >
        3D Button
      </Button>
    </div>
  )
}
```

### 示例 4: 响应式按钮布局

```tsx
import { Button } from '@bizjs/iui'

function ResponsiveButtons() {
  return (
    <div className="space-y-4">
      {/* 移动端堆叠，桌面端横向 */}
      <div className="flex flex-col md:flex-row gap-2">
        <Button block className="md:w-auto">Button 1</Button>
        <Button block className="md:w-auto">Button 2</Button>
        <Button block className="md:w-auto">Button 3</Button>
      </div>
      
      {/* 响应式大小 */}
      <Button 
        classNames={{
          root: 'w-full md:w-auto px-4 md:px-8',
          content: 'text-sm md:text-base'
        }}
      >
        Responsive Size
      </Button>
    </div>
  )
}
```

### 示例 5: 加载状态处理

```tsx
import { Button } from '@bizjs/iui'
import { useState } from 'react'

function LoadingExample() {
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  
  const handleClick = async () => {
    setLoading(true)
    setSuccess(false)
    
    try {
      await new Promise(resolve => setTimeout(resolve, 2000))
      setSuccess(true)
    } finally {
      setLoading(false)
    }
  }
  
  return (
    <div className="space-y-4">
      <Button 
        buttonType="primary"
        loading={loading}
        onClick={handleClick}
      >
        {success ? 'Success!' : 'Click Me'}
      </Button>
      
      {/* 自定义加载图标 */}
      <Button 
        buttonType="primary"
        loading={loading}
        icon={loading ? <Spinner /> : <CheckIcon />}
        onClick={handleClick}
      >
        Custom Loading
      </Button>
    </div>
  )
}
```

### 示例 6: 按钮组合

```tsx
import { Button } from '@bizjs/iui'

function ButtonGroup() {
  return (
    <div className="inline-flex rounded-md shadow-sm" role="group">
      <Button 
        buttonType="default"
        classNames={{
          root: 'rounded-r-none border-r-0'
        }}
      >
        Left
      </Button>
      <Button 
        buttonType="default"
        classNames={{
          root: 'rounded-none border-r-0'
        }}
      >
        Middle
      </Button>
      <Button 
        buttonType="default"
        classNames={{
          root: 'rounded-l-none'
        }}
      >
        Right
      </Button>
    </div>
  )
}
```

### 示例 7: 图标按钮

```tsx
import { Button } from '@bizjs/iui'
import { Button as PrimitiveButton } from '@bizjs/iui/primitives'
import { SearchIcon, HeartIcon, BellIcon } from 'lucide-react'

function IconButtons() {
  return (
    <div className="flex gap-2">
      {/* 使用 primitive 的 icon size */}
      <PrimitiveButton size="icon" variant="outline">
        <SearchIcon />
      </PrimitiveButton>
      
      <PrimitiveButton size="icon" variant="outline">
        <HeartIcon />
      </PrimitiveButton>
      
      <PrimitiveButton size="icon" variant="outline">
        <BellIcon />
      </PrimitiveButton>
      
      {/* 或使用 ant-like 组件 */}
      <Button 
        icon={<SearchIcon />}
        classNames={{
          root: 'w-10 h-10 p-0'
        }}
      />
    </div>
  )
}
```

### 示例 8: 条件样式

```tsx
import { Button } from '@bizjs/iui'
import { cn } from '@bizjs/iui'

function ConditionalButton({ isActive, isPremium }: { isActive: boolean, isPremium: boolean }) {
  return (
    <Button 
      buttonType={isActive ? 'primary' : 'default'}
      classNames={{
        root: cn(
          'transition-all',
          isActive && 'ring-2 ring-blue-500',
          isPremium && 'bg-gradient-to-r from-yellow-400 to-orange-500'
        )
      }}
    >
      {isActive ? 'Active' : 'Inactive'}
    </Button>
  )
}
```

## 与其他库集成

### 与 React Hook Form 集成

```tsx
import { Button } from '@bizjs/iui'
import { useForm } from 'react-hook-form'

function FormExample() {
  const { register, handleSubmit, formState: { isSubmitting, isValid } } = useForm()
  
  const onSubmit = async (data: any) => {
    await new Promise(resolve => setTimeout(resolve, 1000))
    console.log(data)
  }
  
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <input {...register('email', { required: true })} />
      <input {...register('password', { required: true })} />
      
      <Button 
        buttonType="primary"
        type="submit"
        loading={isSubmitting}
        disabled={!isValid}
        block
      >
        Submit
      </Button>
    </form>
  )
}
```

### 与 Framer Motion 集成

```tsx
import { Button } from '@bizjs/iui'
import { motion } from 'framer-motion'

function AnimatedButton() {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <Button buttonType="primary">
        Animated Button
      </Button>
    </motion.div>
  )
}
```

## 性能优化

### 使用 React.memo

```tsx
import { Button } from '@bizjs/iui'
import { memo } from 'react'

const MemoizedButton = memo(({ onClick, children }: any) => {
  return (
    <Button buttonType="primary" onClick={onClick}>
      {children}
    </Button>
  )
})
```

### 避免内联对象

```tsx
import { Button } from '@bizjs/iui'
import { useMemo } from 'react'

function OptimizedButton() {
  // ❌ 不好：每次渲染都创建新对象
  return (
    <Button styles={{ root: { minWidth: 120 } }}>
      Button
    </Button>
  )
  
  // ✅ 好：使用 useMemo 或提取到组件外
  const styles = useMemo(() => ({
    root: { minWidth: 120 }
  }), [])
  
  return (
    <Button styles={styles}>
      Button
    </Button>
  )
}
```

## 常见问题

### Q: 如何修改按钮的默认样式？

A: 使用 `classNames` 或 `styles` prop：

```tsx
<Button 
  classNames={{ root: 'bg-custom-color' }}
  styles={{ root: { padding: '12px 24px' } }}
>
  Custom Button
</Button>
```

### Q: 如何创建自定义按钮变体？

A: 使用 primitives 并自定义样式：

```tsx
import { Button } from '@bizjs/iui/primitives'

<Button 
  variant="outline"
  className="bg-purple-500 text-white hover:bg-purple-600"
>
  Custom Variant
</Button>
```

### Q: 如何处理异步操作？

A: 使用 `loading` prop：

```tsx
const [loading, setLoading] = useState(false)

const handleClick = async () => {
  setLoading(true)
  try {
    await apiCall()
  } finally {
    setLoading(false)
  }
}

<Button loading={loading} onClick={handleClick}>
  Submit
</Button>
```
