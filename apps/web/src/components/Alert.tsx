import { ReactNode } from 'react'

interface AlertProps {
  variant?: 'info' | 'success' | 'warning' | 'error'
  title?: string
  children: ReactNode
}

const variantStyles = {
  info: {
    backgroundColor: '#eff6ff',
    borderColor: '#3b82f6',
    color: '#1e40af',
  },
  success: {
    backgroundColor: '#f0fdf4',
    borderColor: '#22c55e',
    color: '#166534',
  },
  warning: {
    backgroundColor: '#fefce8',
    borderColor: '#eab308',
    color: '#854d0e',
  },
  error: {
    backgroundColor: '#fef2f2',
    borderColor: '#ef4444',
    color: '#991b1b',
  },
}

export const Alert = ({ variant = 'info', title, children }: AlertProps) => {
  const styles = variantStyles[variant]

  return (
    <div
      role="alert"
      style={{
        padding: '12px 16px',
        borderRadius: '8px',
        borderLeft: `4px solid ${styles.borderColor}`,
        backgroundColor: styles.backgroundColor,
        color: styles.color,
      }}
    >
      {title && (
        <div style={{ fontWeight: 600, marginBottom: '4px' }}>{title}</div>
      )}
      <div style={{ fontSize: '14px' }}>{children}</div>
    </div>
  )
}
