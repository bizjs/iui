# Button 按钮

按钮用于触发操作。

## 基础用法

使用 `buttonType` 属性来定义按钮的类型。

```tsx
import { Button } from '@bizjs/iui'

<Button buttonType="primary">Primary</Button>
<Button buttonType="default">Default</Button>
<Button buttonType="dashed">Dashed</Button>
<Button buttonType="text">Text</Button>
<Button buttonType="link">Link</Button>
```
<demo react="./button-demos/demo1.tsx" />

## 危险按钮

使用 `danger` 属性来标记危险操作。

```tsx
<Button danger>Danger</Button>
<Button buttonType="primary" danger>Primary Danger</Button>
<Button buttonType="text" danger>Text Danger</Button>
```

## 加载状态

使用 `loading` 属性来显示加载状态。

```tsx
<Button loading>Loading</Button>
<Button buttonType="primary" loading>Loading</Button>
```

## 带图标

使用 `icon` 属性来添加图标。

```tsx
import { SearchIcon } from 'lucide-react'

<Button icon={<SearchIcon />}>Search</Button>
<Button buttonType="primary" icon={<SearchIcon />}>Search</Button>
```

## 块级按钮

使用 `block` 属性来创建块级按钮。

```tsx
<Button block>Block Button</Button>
<Button buttonType="primary" block>Primary Block</Button>
```

## 样式定制

### 使用 styles prop

```tsx
<Button 
  buttonType="primary"
  styles={{
    root: { 
      borderWidth: 2, 
      borderRadius: '12px',
      padding: '12px 24px'
    },
    content: { 
      fontWeight: 600,
      letterSpacing: '0.5px'
    },
    icon: { 
      width: '20px',
      height: '20px'
    }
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
    root: 'rounded-2xl shadow-lg hover:shadow-xl transition-all',
    content: 'font-bold tracking-wide',
    icon: 'w-5 h-5'
  }}
  icon={<Icon />}
>
  Custom Classes
</Button>
```

### 使用 className prop

```tsx
import { cn } from '@bizjs/iui'

<Button 
  className={cn(
    'bg-gradient-to-r from-purple-500 to-pink-500',
    'hover:from-purple-600 hover:to-pink-600',
    'text-white border-none shadow-lg'
  )}
>
  Gradient Button
</Button>
```

## 禁用状态

```tsx
<Button disabled>Disabled</Button>
<Button buttonType="primary" disabled>Primary Disabled</Button>
```

## 响应式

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

## API

### ButtonProps

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| buttonType | 按钮类型 | `'primary' \| 'default' \| 'dashed' \| 'text' \| 'link'` | `'default'` |
| danger | 危险按钮 | `boolean` | `false` |
| loading | 加载状态 | `boolean` | `false` |
| icon | 图标 | `React.ReactNode` | - |
| block | 块级按钮 | `boolean` | `false` |
| styles | 样式定制 | `{ root?: CSSProperties, content?: CSSProperties, icon?: CSSProperties }` | - |
| classNames | 类名定制 | `{ root?: string, content?: string, icon?: string }` | - |
| disabled | 禁用状态 | `boolean` | `false` |
| onClick | 点击事件 | `(e: React.MouseEvent) => void` | - |

继承所有 HTML button 元素的属性。

## 使用 Primitives

如果需要更深度的定制，可以使用 shadcn 原始组件：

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

## 完整示例

### 登录表单

```tsx
import { Button } from '@bizjs/iui'
import { useState } from 'react'

function LoginForm() {
  const [loading, setLoading] = useState(false)
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      // API call
      await login()
    } finally {
      setLoading(false)
    }
  }
  
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input type="email" placeholder="Email" />
      <input type="password" placeholder="Password" />
      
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

### 操作按钮组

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

## 最佳实践

1. **使用语义化的 buttonType**: 根据操作的重要性选择合适的类型
2. **危险操作使用 danger**: 删除、清空等操作应该使用 danger 属性
3. **异步操作显示 loading**: 提交表单、API 调用等应该显示加载状态
4. **合理使用图标**: 图标应该能够增强按钮的可理解性
5. **响应式设计**: 在移动端考虑使用 block 属性

## 相关组件

- Primitives Button - shadcn 原始按钮组件（使用 `@bizjs/iui/primitives` 导入）
