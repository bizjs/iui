# 组件样式定制指南

## 复合组件的样式定制

### 问题场景

像 Card 这种复合组件，shadcn 通常会导出多个子组件：
```typescript
// shadcn Card 组件结构
export { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter }
```

如何在 Components 层封装时保留对内部子组件的样式定制能力？

## 推荐方案：styles + classNames Props

### 设计理念

提供 `styles` 和 `classNames` 两种定制方式，同时支持内联样式和 Tailwind 类名，满足不同场景需求。

### 类型定义

**src/components/Card/types.ts**:
```typescript
import type { CardProps as PrimitiveCardProps } from '@/primitives/card'
import type { CSSProperties } from 'react'

export interface CardProps extends PrimitiveCardProps {
  // ant-like 特性
  bordered?: boolean
  hoverable?: boolean
  loading?: boolean
  
  // 样式定制方式 1: 内联样式（推荐用于动态样式）
  styles?: {
    root?: CSSProperties
    header?: CSSProperties
    title?: CSSProperties
    description?: CSSProperties
    content?: CSSProperties
    footer?: CSSProperties
  }
  
  // 样式定制方式 2: Tailwind 类名（推荐用于静态样式）
  classNames?: {
    root?: string
    header?: string
    title?: string
    description?: string
    content?: string
    footer?: string
  }
  
  // 简化的内容 props
  title?: React.ReactNode
  description?: React.ReactNode
  extra?: React.ReactNode  // header 右侧额外内容
  footer?: React.ReactNode
}
```

### 组件实现

**src/components/Card/Card.tsx**:
```typescript
import * as React from 'react'
import {
  Card as PrimitiveCard,
  CardHeader as PrimitiveCardHeader,
  CardTitle as PrimitiveCardTitle,
  CardDescription as PrimitiveCardDescription,
  CardContent as PrimitiveCardContent,
  CardFooter as PrimitiveCardFooter,
} from '@/primitives/card'
import { cn } from '@/utils/cn'
import type { CardProps } from './types'

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ 
    bordered = true, 
    hoverable = false,
    loading = false,
    styles,
    classNames,
    title,
    description,
    extra,
    footer,
    className,
    style,
    children,
    ...props 
  }, ref) => {
    // 如果提供了 title/description/footer，使用简化模式
    const hasSimplifiedProps = title || description || footer
    
    if (hasSimplifiedProps) {
      return (
        <PrimitiveCard
          ref={ref}
          className={cn(
            !bordered && 'border-0 shadow-none',
            hoverable && 'hover:shadow-lg transition-shadow cursor-pointer',
            loading && 'opacity-60 pointer-events-none',
            classNames?.root,
            className
          )}
          style={{ ...styles?.root, ...style }}
          {...props}
        >
          {(title || description || extra) && (
            <PrimitiveCardHeader 
              className={cn('flex flex-row items-start justify-between', classNames?.header)}
              style={styles?.header}
            >
              <div className="space-y-1.5">
                {title && (
                  <PrimitiveCardTitle 
                    className={classNames?.title}
                    style={styles?.title}
                  >
                    {title}
                  </PrimitiveCardTitle>
                )}
                {description && (
                  <PrimitiveCardDescription 
                    className={classNames?.description}
                    style={styles?.description}
                  >
                    {description}
                  </PrimitiveCardDescription>
                )}
              </div>
              {extra && <div>{extra}</div>}
            </PrimitiveCardHeader>
          )}
          
          <PrimitiveCardContent 
            className={classNames?.content}
            style={styles?.content}
          >
            {children}
          </PrimitiveCardContent>
          
          {footer && (
            <PrimitiveCardFooter 
              className={classNames?.footer}
              style={styles?.footer}
            >
              {footer}
            </PrimitiveCardFooter>
          )}
        </PrimitiveCard>
      )
    }
    
    // 完全自定义模式：直接渲染 children
    return (
      <PrimitiveCard
        ref={ref}
        className={cn(
          !bordered && 'border-0 shadow-none',
          hoverable && 'hover:shadow-lg transition-shadow cursor-pointer',
          loading && 'opacity-60 pointer-events-none',
          classNames?.root,
          className
        )}
        style={{ ...styles?.root, ...style }}
        {...props}
      >
        {children}
      </PrimitiveCard>
    )
  }
)
Card.displayName = 'Card'

// 同时导出子组件，供完全自定义使用
export {
  PrimitiveCardHeader as CardHeader,
  PrimitiveCardTitle as CardTitle,
  PrimitiveCardDescription as CardDescription,
  PrimitiveCardContent as CardContent,
  PrimitiveCardFooter as CardFooter,
}
```

## 使用方式

### 方式 1: 使用 styles（内联样式）

适合动态样式、精确数值控制：

```tsx
import { Card } from '@bizjs/iui'

// 基础用法
const styles: CardProps['styles'] = {
  root: { borderWidth: 2, borderStyle: 'dashed' },
  header: { backgroundColor: '#f0f9ff', padding: '24px' },
  title: { fontSize: '20px', fontWeight: 600 },
  content: { padding: '32px' },
}

<Card 
  title="卡片标题"
  styles={styles}
>
  卡片内容
</Card>

// 动态样式
const dynamicStyles: CardProps['styles'] = {
  root: { 
    borderColor: isActive ? '#3b82f6' : '#e5e7eb',
    transform: isHovered ? 'scale(1.02)' : 'scale(1)',
  },
  content: { 
    opacity: loading ? 0.5 : 1,
  },
}

<Card title="动态样式" styles={dynamicStyles}>
  内容
</Card>
```

### 方式 2: 使用 classNames（Tailwind 类名）

适合静态样式、响应式设计：

```tsx
import { Card } from '@bizjs/iui'

// 基础用法
<Card 
  title="卡片标题"
  classNames={{
    root: 'shadow-2xl rounded-2xl',
    header: 'bg-blue-50 border-b',
    title: 'text-blue-600 text-xl',
    content: 'p-8',
    footer: 'bg-gray-50'
  }}
  footer={<Button>操作</Button>}
>
  卡片内容
</Card>

// 响应式设计
<Card 
  title="响应式卡片"
  classNames={{
    root: 'w-full md:w-1/2 lg:w-1/3',
    content: 'p-4 md:p-6 lg:p-8',
  }}
>
  内容
</Card>
```

### 方式 3: 混合使用

```tsx
<Card 
  title="混合样式"
  styles={{
    root: { borderWidth: 2 },  // 精确控制
    content: { minHeight: 200 },
  }}
  classNames={{
    root: 'shadow-lg hover:shadow-xl',  // Tailwind 响应式
    header: 'bg-gradient-to-r from-blue-500 to-purple-500',
    title: 'text-white',
  }}
>
  内容
</Card>
```

### 方式 4: 完全自定义模式

```tsx
import { Card, CardHeader, CardTitle, CardContent } from '@bizjs/iui'

<Card hoverable>
  <CardHeader className="bg-gradient-to-r from-blue-500 to-purple-500">
    <CardTitle className="text-white text-2xl">自定义标题</CardTitle>
  </CardHeader>
  <CardContent className="p-8">
    <div className="grid grid-cols-2 gap-4">
      {/* 复杂的自定义布局 */}
    </div>
  </CardContent>
</Card>
```

## Button 组件示例

### 类型定义

**src/components/Button/types.ts**:
```typescript
import type { ButtonProps as PrimitiveButtonProps } from '@/primitives/button'
import type { CSSProperties } from 'react'

export interface ButtonProps extends Omit<PrimitiveButtonProps, 'variant'> {
  type?: 'primary' | 'default' | 'dashed' | 'text' | 'link'
  danger?: boolean
  loading?: boolean
  icon?: React.ReactNode
  block?: boolean
  
  // 样式定制
  styles?: {
    root?: CSSProperties
    content?: CSSProperties
    icon?: CSSProperties
  }
  
  classNames?: {
    root?: string
    content?: string
    icon?: string
  }
}
```

### 使用示例

```tsx
// 使用 styles
const buttonStyles: ButtonProps['styles'] = {
  root: { borderWidth: 2, borderStyle: 'dashed' },
  content: { fontStyle: 'italic' },
  icon: { opacity: 0.85 },
}

<Button type="primary" styles={buttonStyles} icon={<Icon />}>
  按钮文本
</Button>

// 使用 classNames
<Button 
  type="primary"
  classNames={{
    root: 'rounded-full shadow-lg',
    content: 'font-bold',
    icon: 'animate-spin',
  }}
  icon={<Icon />}
>
  按钮文本
</Button>
```

## 方案优势

### 1. 类型安全

```typescript
const styles: CardProps['styles'] = {
  root: { borderWidth: 2 },  // ✅ TypeScript 智能提示
  header: { padding: '24px' },
  // invalid: { color: 'red' }  // ❌ 类型错误
}
```

### 2. 灵活性高

- `styles`: 适合动态样式、精确数值
- `classNames`: 适合静态样式、Tailwind 工具类
- 可以混合使用

### 3. 简洁易用

```tsx
// 90% 的场景
<Card title="标题">内容</Card>

// 需要定制时
<Card 
  title="标题"
  styles={{ content: { padding: 32 } }}
>
  内容
</Card>
```

### 4. 渐进增强

```tsx
// 简单场景：使用 props
<Card title="标题" styles={...} />

// 复杂场景：使用子组件
<Card>
  <CardHeader>...</CardHeader>
  <CardContent>...</CardContent>
</Card>
```

## 其他复合组件的应用

### Form 表单

```typescript
export interface FormProps {
  layout?: 'horizontal' | 'vertical' | 'inline'
  styles?: {
    root?: CSSProperties
    item?: CSSProperties
    label?: CSSProperties
    control?: CSSProperties
  }
  classNames?: {
    root?: string
    item?: string
    label?: string
    control?: string
  }
}

// 使用
<Form 
  layout="horizontal" 
  styles={{ label: { width: 120 } }}
  classNames={{ item: 'mb-4' }}
>
  <FormItem label="用户名">
    <Input />
  </FormItem>
</Form>
```

### Select 选择器

```typescript
export interface SelectProps {
  styles?: {
    trigger?: CSSProperties
    content?: CSSProperties
    item?: CSSProperties
  }
  classNames?: {
    trigger?: string
    content?: string
    item?: string
  }
}

// 使用
<Select 
  styles={{ trigger: { width: 256 } }}
  classNames={{ content: 'max-h-80' }}
>
  <SelectItem value="1">选项1</SelectItem>
</Select>
```

### Dialog 对话框

```typescript
export interface DialogProps {
  title?: React.ReactNode
  description?: React.ReactNode
  footer?: React.ReactNode
  styles?: {
    overlay?: CSSProperties
    content?: CSSProperties
    header?: CSSProperties
    body?: CSSProperties
    footer?: CSSProperties
  }
  classNames?: {
    overlay?: string
    content?: string
    header?: string
    body?: string
    footer?: string
  }
}

// 使用
<Dialog 
  title="确认删除"
  description="此操作不可撤销"
  footer={<Button>确认</Button>}
  styles={{ content: { maxWidth: 480 } }}
  classNames={{ overlay: 'backdrop-blur-sm' }}
>
  确定要删除这条记录吗？
</Dialog>
```

## 样式定制的三个层级

### 层级 1: CSS 变量（全局主题）

修改 `src/styles/globals.css`:
```css
:root {
  --card: 0 0% 100%;
  --card-foreground: 222.2 84% 4.9%;
  --radius: 0.5rem;
}
```

影响所有组件的基础样式。

### 层级 2: styles/classNames Props（组件级）

```tsx
<Card 
  styles={{ content: { padding: 32 } }}
  classNames={{ header: 'bg-blue-50' }}
>
  内容
</Card>
```

定制单个组件实例的子组件样式。

### 层级 3: 子组件 className/style（元素级）

```tsx
<Card>
  <CardHeader 
    className="bg-gradient-to-r from-blue-500 to-purple-500"
    style={{ padding: 24 }}
  >
    <CardTitle className="text-white">标题</CardTitle>
  </CardHeader>
</Card>
```

完全控制每个元素的样式。

## 实施建议

### 对于 @bizjs/iui 组件库

1. **所有复合组件都提供 styles 和 classNames props**
2. **提供简化的 props（title, description, footer 等）**
3. **同时导出子组件供完全自定义使用**
4. **在文档中清晰说明四种使用方式**

### 组件开发清单

- [ ] 定义 styles 和 classNames 类型
- [ ] 实现简化模式（title, description 等 props）
- [ ] 实现完全自定义模式（直接渲染 children）
- [ ] 正确合并 styles 和 classNames
- [ ] 导出子组件
- [ ] 编写使用示例
- [ ] 添加 TypeScript 类型测试

## 对比其他方案

| 方案 | 类型安全 | 灵活性 | 简洁性 | 推荐度 |
|------|----------|--------|--------|--------|
| 直接导出子组件 | ✅ 好 | ✅ 高 | ❌ 繁琐 | ⭐⭐ |
| classNames Props | ✅ 好 | ✅ 高 | ✅ 简洁 | ⭐⭐⭐⭐ |
| **styles + classNames** | ✅ 优秀 | ✅ 最高 | ✅ 简洁 | ⭐⭐⭐⭐⭐ |
| React.cloneElement | ❌ 差 | ⚠️ 中 | ⚠️ 一般 | ⭐⭐ |

## 总结

通过 **styles + classNames Props 模式**，我们实现了：

1. ✅ **类型安全**: `const styles: CardProps['styles'] = {...}`
2. ✅ **灵活定制**: 支持内联样式和 Tailwind 类名
3. ✅ **简洁 API**: `<Card title="..." styles={...} classNames={...}>`
4. ✅ **渐进增强**: 需要时可以使用子组件
5. ✅ **向后兼容**: 保留 shadcn 原始能力

这种方式既保留了 shadcn 的灵活性，又提供了 ant-like 的易用性，是复合组件封装的最佳实践。
