import { Link, useNavigate } from 'react-router-dom'
import { LogOut, Monitor, Moon, Sun, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import SEO from '@/components/common/SEO'
import Reveal from '@/components/common/Reveal'
import { useAccountStore } from '@/store/accountStore'
import { useThemeStore } from '@/store/themeStore'
import { cn } from '@/utils/helpers'

const themes = [
  { value: 'light', label: 'Light', icon: Sun },
  { value: 'dark', label: 'Dark', icon: Moon },
]

export default function AccountSettings() {
  const navigate = useNavigate()
  const user = useAccountStore((state) => state.user)
  const logout = useAccountStore((state) => state.logout)
  const updateProfile = useAccountStore((state) => state.updateProfile)
  const theme = useThemeStore((state) => state.theme)
  const setTheme = useThemeStore((state) => state.setTheme)

  const toggleNewsletter = () => {
    updateProfile({ newsletter: !user?.newsletter })
    toast.success(user?.newsletter ? 'Unsubscribed from the demo letter.' : 'Subscribed to the demo letter.')
  }

  const signOut = () => {
    logout()
    toast.success('Signed out of the demo session.')
    navigate('/')
  }

  return (
    <>
      <SEO title="Account settings" noIndex />
      <Reveal variant="fade-up" y={12} immediate className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
        <div>
          <p className="eyebrow-accent">Preferences</p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl">Account settings.</h2>
        </div>
        <span className="text-[0.58rem] uppercase tracking-[0.12em] text-faint">Demo account</span>
      </Reveal>

      <div className="mt-6 space-y-5">
        <Reveal variant="fade-right" x={18} duration={0.8}>
        <section className="border border-line bg-paper p-5 sm:p-6" aria-labelledby="appearance">
          <h3 id="appearance" className="text-[0.6rem] font-semibold uppercase tracking-[0.16em]">Appearance</h3>
          <p className="mt-1 text-[0.68rem] text-faint">Your theme is remembered on this device.</p>
          <div className="mt-4 grid max-w-sm grid-cols-2 gap-2">
            {themes.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setTheme(option.value)}
                className={cn(
                  'folio-press flex items-center gap-2.5 border px-4 py-3 text-[0.66rem] font-medium transition-colors',
                  theme === option.value ? 'border-accent bg-accent/5 text-ink' : 'border-line text-muted hover:border-faint hover:text-ink',
                )}
                aria-pressed={theme === option.value}
              >
                <option.icon className="h-4 w-4" />
                {option.label}
                {theme === option.value && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-accent" />}
              </button>
            ))}
          </div>
          <p className="mt-3 flex items-center gap-2 text-[0.62rem] text-faint">
            <Monitor className="h-3.5 w-3.5" /> On first visit the theme follows your system preference.
          </p>
        </section>
        </Reveal>

        <Reveal variant="fade-in" delay={0.04} duration={0.85}>
        <section className="border border-line bg-paper p-5 sm:p-6" aria-labelledby="region">
          <h3 id="region" className="text-[0.6rem] font-semibold uppercase tracking-[0.16em]">Region & currency</h3>
          <dl className="mt-4 grid gap-4 sm:grid-cols-3">
            {[
              { label: 'Language', value: 'English (Ireland)' },
              { label: 'Currency', value: 'Euro (€)' },
              { label: 'Delivery region', value: 'Ireland' },
            ].map((row) => (
              <div key={row.label} className="border border-line bg-surface/40 px-4 py-3">
                <dt className="text-[0.52rem] font-semibold uppercase tracking-[0.14em] text-faint">{row.label}</dt>
                <dd className="mt-1 text-[0.76rem] text-ink">{row.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-[0.62rem] leading-relaxed text-faint">
            This storefront previews a single region. Multi-currency and language switching are not part of the demo.
          </p>
        </section>
        </Reveal>

        <Reveal variant="fade-left" x={16} delay={0.06} duration={0.8}>
        <section className="border border-line bg-paper p-5 sm:p-6" aria-labelledby="communication">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h3 id="communication" className="text-[0.6rem] font-semibold uppercase tracking-[0.16em]">Communication</h3>
              <p className="mt-2 max-w-lg text-[0.74rem] leading-relaxed text-muted">
                You are currently {user?.newsletter ? 'subscribed to' : 'unsubscribed from'} the FOLIÉ Sunday letter.
                You can change individual notification types on the{' '}
                <Link to="/account/notifications" className="text-accent underline-offset-4 hover:underline">notifications page</Link>.
              </p>
            </div>
            <button
              type="button"
              onClick={toggleNewsletter}
              className="folio-press inline-flex h-10 items-center border border-line px-4 text-[0.58rem] font-semibold uppercase tracking-[0.12em] text-muted transition-colors hover:border-ink hover:text-ink"
            >
              {user?.newsletter ? 'Unsubscribe' : 'Subscribe'}
            </button>
          </div>
        </section>
        </Reveal>

        <Reveal variant="scale-in" y={12} delay={0.08} duration={0.85}>
        <section className="border border-danger/30 bg-danger/[0.03] p-5 sm:p-6" aria-labelledby="danger">
          <h3 id="danger" className="text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-danger">Account access</h3>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={signOut}
              className="folio-press inline-flex h-10 items-center gap-2 border border-ink px-4 text-[0.58rem] font-semibold uppercase tracking-[0.12em] transition-colors hover:bg-ink hover:text-paper"
            >
              <LogOut className="h-3.5 w-3.5" /> Sign out
            </button>
            <Link to="/account/security" className="folio-press inline-flex h-10 items-center gap-2 border border-line px-4 text-[0.58rem] font-semibold uppercase tracking-[0.12em] text-muted hover:border-ink hover:text-ink">
              Password & security
            </Link>
          </div>
          <p className="mt-4 flex items-start gap-2 text-[0.62rem] leading-relaxed text-faint">
            <Trash2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            There is no permanent account deletion in this demo. Clearing your browser's site data removes everything.
          </p>
        </section>
        </Reveal>
      </div>
    </>
  )
}
