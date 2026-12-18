import { useState } from 'react'
import { Bell, Mail, Package, Sparkles, Tag } from 'lucide-react'
import { toast } from 'sonner'
import SEO from '@/components/common/SEO'
import { cn } from '@/utils/helpers'
import Reveal from '@/components/common/Reveal'
import StaggerGroup from '@/components/common/StaggerGroup'

const initial = {
  orderUpdates: true,
  journal: true,
  newArrivals: false,
  authorEvents: true,
  offers: false,
  readingList: true,
}

const groups = [
  {
    title: 'Orders & delivery',
    note: 'Practical updates about parcels you have ordered.',
    items: [
      { key: 'orderUpdates', icon: Package, label: 'Order and delivery updates', description: 'Dispatch notices, tracking changes and delivery confirmation.' },
    ],
  },
  {
    title: 'The journal & shelves',
    note: 'Editorial notes and the books behind them.',
    items: [
      { key: 'journal', icon: Mail, label: 'The FOLIÉ Sunday letter', description: 'A considered note on what to read, twice a month.' },
      { key: 'newArrivals', icon: Sparkles, label: 'New arrivals', description: 'A short note when new titles reach the shelves.' },
      { key: 'authorEvents', icon: Bell, label: 'Author evenings', description: 'Invitations to conversations in the Dublin reading room.' },
    ],
  },
  {
    title: 'Your reading',
    note: 'Gentle reminders, never pressure.',
    items: [
      { key: 'readingList', icon: Mail, label: 'Reading list reminders', description: 'A nudge when a saved book returns to stock.' },
      { key: 'offers', icon: Tag, label: 'Reader offers', description: 'Occasional offers and gift-card notes. Never more than once a month.' },
    ],
  },
]

export default function AccountNotifications() {
  const [prefs, setPrefs] = useState(initial)

  const toggle = (key) => setPrefs((current) => ({ ...current, [key]: !current[key] }))

  const save = () => {
    toast.success('Notification preferences saved.', { description: 'Demo only — stored in this browser.' })
  }

  return (
    <>
      <SEO title="Notifications" noIndex />
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
        <div>
          <Reveal variant="fade-up" y={12} duration={0.7}><p className="eyebrow-accent">What reaches your inbox</p></Reveal>
          <Reveal variant="fade-up" y={18} delay={0.06} duration={0.8}><h2 className="mt-2 font-serif text-3xl sm:text-4xl">Notifications.</h2></Reveal>
        </div>
        <span className="text-[0.58rem] uppercase tracking-[0.12em] text-faint">Demo preferences</span>
      </div>

      <StaggerGroup key="notification-groups" className="mt-6 space-y-6" variant="fade-right" stagger={0.08} x={18} duration={0.8}>
        {groups.map((group) => (
          <section key={group.title} className="border border-line bg-paper" aria-labelledby={`group-${group.title}`}>
            <div className="border-b border-line bg-surface/40 px-5 py-3.5">
              <h3 id={`group-${group.title}`} className="text-[0.6rem] font-semibold uppercase tracking-[0.16em]">{group.title}</h3>
              <p className="mt-1 text-[0.64rem] text-faint">{group.note}</p>
            </div>
            <ul className="divide-y divide-line">
              {group.items.map((item) => {
                const checked = prefs[item.key]
                return (
                  <li key={item.key} className="flex items-start justify-between gap-5 px-5 py-4">
                    <div className="flex items-start gap-3">
                      <item.icon className="mt-0.5 h-4 w-4 shrink-0 text-accent" strokeWidth={1.5} />
                      <div>
                        <p className="text-[0.76rem] font-medium text-ink">{item.label}</p>
                        <p className="mt-1 text-[0.68rem] leading-relaxed text-muted">{item.description}</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={checked}
                      aria-label={item.label}
                      onClick={() => toggle(item.key)}
                      className={cn(
                        'relative mt-0.5 h-6 w-11 shrink-0 rounded-full border transition-colors',
                        checked ? 'border-accent bg-accent' : 'border-line bg-surface',
                      )}
                    >
                      <span
                        className={cn(
                          'absolute top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-paper shadow-sm transition-all',
                          checked ? 'left-[calc(100%-1.15rem)]' : 'left-1',
                        )}
                      />
                    </button>
                  </li>
                )
              })}
            </ul>
          </section>
        ))}
      </StaggerGroup>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <button type="button" onClick={save} className="folio-press inline-flex h-11 items-center bg-ink px-5 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-paper transition-colors hover:bg-accent">
          Save preferences
        </button>
        <button
          type="button"
          onClick={() => {
            setPrefs(initial)
            toast.message('Preferences reset to defaults.')
          }}
          className="folio-press inline-flex h-11 items-center border border-line px-5 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-muted hover:border-ink hover:text-ink"
        >
          Reset
        </button>
      </div>

      <Reveal variant="fade-in" y={0} duration={0.7}>
      <p className="mt-6 border border-line bg-surface/40 p-4 text-[0.62rem] leading-relaxed text-faint">
        No email is sent in this demo. Preferences are held in component state for the demonstration only.
      </p>
      </Reveal>
    </>
  )
}
