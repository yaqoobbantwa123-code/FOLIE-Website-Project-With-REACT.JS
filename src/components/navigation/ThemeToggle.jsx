import { Moon, Sun } from 'lucide-react'
import { useThemeStore } from '@/store/themeStore'
import { cn } from '@/utils/helpers'

export default function ThemeToggle({ className, showLabel = false }) {
  const theme = useThemeStore((state) => state.theme)
  const toggle = useThemeStore((state) => state.toggle)
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={toggle}
      className={cn(
        'focus-ring folio-press group inline-flex h-10 items-center gap-2 text-ink transition-colors duration-300 hover:text-accent',
        showLabel ? 'px-1' : 'w-10 justify-center',
        className,
      )}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Light mode' : 'Dark mode'}
    >
      {isDark ? <Sun className="h-[1.05rem] w-[1.05rem]" aria-hidden="true" /> : <Moon className="h-[1.05rem] w-[1.05rem]" aria-hidden="true" />}
      {showLabel && (
        <span className="font-sans text-[0.66rem] font-semibold uppercase tracking-[0.14em]">
          {isDark ? 'Light' : 'Dark'}
        </span>
      )}
    </button>
  )
}
