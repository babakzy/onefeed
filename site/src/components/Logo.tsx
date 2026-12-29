import { Link } from '@tanstack/react-router'

export function LogoMark({ size = 16 }: { size?: number; strokeWidth?: number }) {
  const inner = size >= 24 ? 10 : 6
  const radius = size >= 24 ? 8 : 5

  return (
    <span
      aria-hidden="true"
      className="inline-flex shrink-0 items-center justify-center bg-leaf shadow-[0_1px_0_rgb(16_22_18_/_0.08)]"
      style={{ width: size, height: size, borderRadius: radius }}
    >
      <span
        className="rounded-full border-on-leaf"
        style={{
          width: inner,
          height: inner,
          borderWidth: size >= 24 ? 2.4 : 2,
          borderStyle: 'solid',
        }}
      />
    </span>
  )
}

export function Logo({ to = '/' }: { to?: '/' | '/demo' }) {
  return (
    <Link to={to} className="inline-flex items-center gap-2.5 no-underline">
      <LogoMark size={28} />
      <span className="text-[17px] leading-[22px] font-bold tracking-[-0.03em] text-ink">
        OneFeed
      </span>
    </Link>
  )
}
