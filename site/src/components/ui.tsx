import type { ButtonHTMLAttributes, ReactNode } from 'react'

export function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(' ')
}

export function Button({
  variant = 'primary',
  className,
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost' | 'dark'
}) {
  return (
    <button
      className={cx('btn', `btn-${variant}`, className)}
      {...props}
    >
      {children}
    </button>
  )
}

export function Avatar({
  src,
  name,
  size = 32,
  shape = 'circle',
}: {
  src?: string | null
  name: string
  size?: number
  shape?: 'circle' | 'square'
}) {
  const radius = shape === 'circle' ? '999px' : '8px'
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')

  if (src) {
    return (
      <img
        src={src}
        alt=""
        width={size}
        height={size}
        className="inline-block shrink-0 bg-wash object-cover align-middle"
        style={{ width: size, height: size, borderRadius: radius, verticalAlign: 'middle' }}
      />
    )
  }

  return (
    <span
      aria-hidden="true"
      className="inline-flex shrink-0 items-center justify-center bg-leaf-soft align-middle text-[11px] font-bold text-ink-soft"
      style={{ width: size, height: size, borderRadius: radius, verticalAlign: 'middle' }}
    >
      {initials}
    </span>
  )
}

export function CompanyMark({
  src,
  name,
  size = 28,
}: {
  src?: string | null
  name: string
  size?: number
}) {
  if (src) {
    return (
      <span
        className="inline-flex shrink-0 items-center justify-center overflow-hidden rounded-[6px] bg-white align-middle ring-1 ring-line"
        style={{ width: size, height: size, verticalAlign: 'middle' }}
      >
        <img
          src={src}
          alt=""
          width={size}
          height={size}
          className="h-full w-full object-contain"
        />
      </span>
    )
  }

  return (
    <span
      aria-hidden="true"
      className="inline-flex shrink-0 items-center justify-center rounded-[6px] bg-ink-soft align-middle text-[12px] font-extrabold text-white"
      style={{ width: size, height: size, verticalAlign: 'middle' }}
    >
      {name.slice(0, 1)}
    </span>
  )
}

export function IconButton({
  label,
  active,
  tone = 'default',
  onClick,
  children,
}: {
  label: string
  active?: boolean
  tone?: 'default' | 'leaf'
  onClick?: () => void
  children: ReactNode
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className={cx(
        'inline-flex h-8 w-8 items-center justify-center rounded-full border-0 bg-transparent transition-colors',
        active
          ? 'bg-leaf-soft text-leaf'
          : tone === 'leaf'
            ? 'text-leaf hover:bg-wash'
            : 'text-faint hover:bg-wash hover:text-mute',
      )}
    >
      {children}
    </button>
  )
}
