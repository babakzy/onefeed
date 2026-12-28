import { Link } from '@tanstack/react-router'

export function Logo({ to = '/' }: { to?: '/' | '/demo' }) {
  return (
    <Link to={to} className="inline-flex items-center gap-2.5 no-underline">
      <span
        aria-hidden="true"
        className="inline-flex h-8 w-8 items-center justify-center rounded-[10px] bg-leaf shadow-[0_1px_0_rgb(16_22_18_/_0.08)]"
      >
        <span className="h-2.5 w-2.5 rounded-full border-[2.5px] border-white" />
      </span>
      <span className="text-[18px] leading-[22px] font-bold tracking-[-0.03em] text-ink">
        onefeed
      </span>
    </Link>
  )
}
