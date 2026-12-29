import { useState, type ButtonHTMLAttributes, type ReactNode } from 'react'

export function cx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(' ')
}

export function Button({
  variant = 'primary',
  className,
  type = 'button',
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost' | 'dark'
}) {
  return (
    <button
      type={type}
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
  const image = useImageFailed(src)
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('')

  if (src && !image.failed) {
    return (
      <img
        ref={image.checkLoaded}
        src={src}
        alt=""
        width={size}
        height={size}
        onError={image.markFailed}
        className="avatar"
        style={{ width: size, height: size, borderRadius: radius }}
      />
    )
  }

  return (
    <span
      aria-hidden="true"
      className="inline-flex shrink-0 items-center justify-center bg-leaf-soft text-[11px] font-bold text-ink-soft"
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
  const image = useImageFailed(src)

  if (src && !image.failed) {
    return (
      <span className="mark" style={{ width: size, height: size }}>
        <img
          ref={image.checkLoaded}
          src={src}
          alt=""
          width={size}
          height={size}
          onError={image.markFailed}
        />
      </span>
    )
  }

  return (
    <span
      aria-hidden="true"
      className="inline-flex shrink-0 items-center justify-center rounded-[6px] bg-strong align-middle text-[12px] font-extrabold text-on-strong"
      style={{ width: size, height: size, verticalAlign: 'middle' }}
    >
      {name.slice(0, 1)}
    </span>
  )
}

// An image can fail before React hydrates, and then onError never runs.
// decode() rejects for an image that has already failed, so check it too.
function useImageFailed(src?: string | null) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  const failed = !src || failedSrc === src
  const markFailed = () => {
    if (src) setFailedSrc(src)
  }
  const checkLoaded = (img: HTMLImageElement | null) => {
    if (img?.complete) img.decode().catch(markFailed)
  }
  return { failed, markFailed, checkLoaded }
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
      className={cx('icon-btn', tone === 'leaf' && 'icon-btn-leaf')}
      data-active={active ? 'true' : undefined}
    >
      {children}
    </button>
  )
}

export function BarButton({
  label,
  active,
  onClick,
  children,
}: {
  label: string
  active?: boolean
  onClick?: () => void
  children: ReactNode
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="bar-btn"
      data-active={active ? 'true' : undefined}
    >
      {children}
      <span>{label}</span>
    </button>
  )
}
