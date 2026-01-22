import type { ButtonProps as PrimitiveButtonProps } from '@/primitives/index'
import type { CSSProperties } from 'react'

export interface ButtonProps extends Omit<PrimitiveButtonProps, 'variant'> {
  // Ant-like API
  buttonType?: 'primary' | 'default' | 'dashed' | 'text' | 'link'
  danger?: boolean
  loading?: boolean
  icon?: React.ReactNode
  block?: boolean
  
  // Style customization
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
