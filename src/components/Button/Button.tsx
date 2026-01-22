import * as React from 'react'
import { Button as PrimitiveButton } from '@/primitives/index'
import { cn } from '@/utils/cn'
import type { ButtonProps } from './types'

const buttonTypeToVariantMap = {
  primary: 'default',
  default: 'outline',
  dashed: 'outline',
  text: 'ghost',
  link: 'link',
} as const

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ 
    buttonType = 'default',
    danger = false,
    loading = false,
    icon,
    block = false,
    styles,
    classNames,
    className,
    style,
    children,
    disabled,
    ...props 
  }, ref) => {
    const variant = danger ? 'destructive' : buttonTypeToVariantMap[buttonType]
    
    return (
      <PrimitiveButton
        ref={ref}
        variant={variant}
        disabled={disabled || loading}
        className={cn(
          buttonType === 'dashed' && 'border-dashed',
          block && 'w-full',
          classNames?.root,
          className
        )}
        style={{ ...styles?.root, ...style }}
        {...props}
      >
        {loading && (
          <span 
            className={cn('animate-spin', classNames?.icon)}
            style={styles?.icon}
          >
            ⏳
          </span>
        )}
        {icon && !loading && (
          <span 
            className={classNames?.icon}
            style={styles?.icon}
          >
            {icon}
          </span>
        )}
        <span 
          className={classNames?.content}
          style={styles?.content}
        >
          {children}
        </span>
      </PrimitiveButton>
    )
  }
)
Button.displayName = 'Button'
