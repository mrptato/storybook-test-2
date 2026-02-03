interface AvatarProps {
  src?: string
  alt?: string
  size?: 'sm' | 'md' | 'lg'
  fallback?: string
}

const sizeMap = {
  sm: 32,
  md: 40,
  lg: 56,
}

export const Avatar = ({ src, alt = '', size = 'md', fallback }: AvatarProps) => {
  const dimension = sizeMap[size]
  const initials = fallback?.slice(0, 2).toUpperCase() || '?'

  const baseStyle = {
    width: dimension,
    height: dimension,
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    backgroundColor: '#e5e7eb',
    color: '#374151',
    fontWeight: 500,
    fontSize: dimension * 0.4,
  }

  if (src) {
    return (
      <img
        src={src}
        alt={alt}
        style={{
          ...baseStyle,
          objectFit: 'cover',
        }}
      />
    )
  }

  return <div style={baseStyle}>{initials}</div>
}
