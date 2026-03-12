import type { ButtonHTMLAttributes, ReactNode } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  children: ReactNode
  fullWidth?: boolean
}

export function Button({
  variant = 'primary',
  size = 'md',
  children,
  fullWidth = false,
  style,
  ...props
}: ButtonProps) {
  const base: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    fontWeight: 600,
    borderRadius: 'var(--radius-md)',
    transition: 'opacity var(--transition-fast), transform var(--transition-fast)',
    cursor: props.disabled ? 'not-allowed' : 'pointer',
    opacity: props.disabled ? 0.5 : 1,
    width: fullWidth ? '100%' : undefined,
    minHeight: 'var(--touch-target)',
    touchAction: 'manipulation',
    WebkitTapHighlightColor: 'transparent',
  }

  const sizes: Record<string, React.CSSProperties> = {
    sm: { fontSize: '13px', padding: '8px 14px', minHeight: '36px' },
    md: { fontSize: '15px', padding: '10px 20px', minHeight: 'var(--touch-target)' },
    lg: { fontSize: '17px', padding: '14px 28px', minHeight: '52px' },
  }

  const variants: Record<string, React.CSSProperties> = {
    primary: {
      background: 'var(--color-accent)',
      color: '#fff',
    },
    secondary: {
      background: 'var(--color-surface-2)',
      color: 'var(--color-text)',
      border: '1px solid rgba(255,255,255,0.1)',
    },
    ghost: {
      background: 'transparent',
      color: 'var(--color-text)',
    },
    danger: {
      background: 'var(--color-error)',
      color: '#fff',
    },
  }

  return (
    <button
      {...props}
      style={{ ...base, ...sizes[size], ...variants[variant], ...style }}
    >
      {children}
    </button>
  )
}
