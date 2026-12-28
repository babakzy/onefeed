import { Moon, Sun } from 'lucide-react'

import { useTheme } from '../lib/theme'

export function ThemeToggle({ withLabel = false }: { withLabel?: boolean }) {
  const { theme, toggleTheme } = useTheme()
  const next = theme === 'dark' ? 'light' : 'dark'
  const Icon = theme === 'dark' ? Sun : Moon
  const label = theme === 'dark' ? 'Light mode' : 'Dark mode'
  const ariaLabel = `Switch to ${next} theme`

  if (withLabel) {
    return (
      <button
        type="button"
        onClick={toggleTheme}
        className="inline-flex w-full items-center gap-2.5 rounded-full px-3 py-[11px] text-left text-[15px] font-medium text-ink hover:bg-wash"
        aria-label={ariaLabel}
        title={ariaLabel}
      >
        <Icon size={16} strokeWidth={2} />
        {label}
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="icon-btn"
      aria-label={ariaLabel}
      title={ariaLabel}
    >
      <Icon size={16} strokeWidth={2} />
    </button>
  )
}
