import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Check, KeyRound, Laptop, ShieldCheck, Smartphone } from 'lucide-react'
import { toast } from 'sonner'
import SEO from '@/components/common/SEO'
import Reveal from '@/components/common/Reveal'
import { useAccountStore } from '@/store/accountStore'
import { cn, formatDate } from '@/utils/helpers'

const schema = z
  .object({
    current: z.string().min(1, 'Enter your current password.'),
    password: z.string().min(8, 'Use at least 8 characters.'),
    confirm: z.string(),
  })
  .refine((data) => data.password === data.confirm, { message: 'Passwords do not match.', path: ['confirm'] })
  .refine((data) => data.current !== data.password, { message: 'Choose a password you have not used here.', path: ['password'] })

const sessions = [
  { id: 's1', device: 'Chrome on Windows', location: 'Dublin, Ireland', current: true, date: '2026-12-12T09:10:00', icon: Laptop },
  { id: 's2', device: 'Safari on iPhone', location: 'Dublin, Ireland', current: false, date: '2026-12-09T18:42:00', icon: Smartphone },
]

export default function AccountSecurity() {
  const changePassword = useAccountStore((state) => state.changePassword)
  const [twoFactor, setTwoFactor] = useState(false)
  const [done, setDone] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: zodResolver(schema), defaultValues: { current: '', password: '', confirm: '' } })

  const onSubmit = () => {
    const result = changePassword()
    setDone(true)
    reset()
    toast.success(result.message, { description: 'No password was actually changed in this demo.' })
    setTimeout(() => setDone(false), 3000)
  }

  return (
    <>
      <SEO title="Password & security" noIndex />
      <Reveal variant="fade-up" y={12} immediate className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
        <div>
          <p className="eyebrow-accent">Staying safe</p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl">Password & security.</h2>
        </div>
        <span className="inline-flex items-center gap-2 text-[0.58rem] uppercase tracking-[0.12em] text-olive">
          <ShieldCheck className="h-3.5 w-3.5" /> Simulated security
        </span>
      </Reveal>

      <div className="mt-6 grid gap-5 lg:grid-cols-12">
        <Reveal variant="fade-left" x={18} duration={0.85} className="lg:col-span-7">
        <form onSubmit={handleSubmit(onSubmit)} className="border border-line bg-paper p-5 sm:p-6" noValidate>
          <h3 className="inline-flex items-center gap-2 text-[0.6rem] font-semibold uppercase tracking-[0.16em]">
            <KeyRound className="h-4 w-4 text-accent" /> Change password
          </h3>
          <div className="mt-5 space-y-4">
            <div>
              <label className="text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-muted">Current password</label>
              <input type="password" autoComplete="current-password" {...register('current')} className="field-boxed mt-1" aria-invalid={Boolean(errors.current)} />
              {errors.current && <p className="mt-1 text-[0.68rem] text-danger">{errors.current.message}</p>}
            </div>
            <div>
              <label className="text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-muted">New password</label>
              <input type="password" autoComplete="new-password" {...register('password')} className="field-boxed mt-1" aria-invalid={Boolean(errors.password)} />
              {errors.password && <p className="mt-1 text-[0.68rem] text-danger">{errors.password.message}</p>}
            </div>
            <div>
              <label className="text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-muted">Confirm new password</label>
              <input type="password" autoComplete="new-password" {...register('confirm')} className="field-boxed mt-1" aria-invalid={Boolean(errors.confirm)} />
              {errors.confirm && <p className="mt-1 text-[0.68rem] text-danger">{errors.confirm.message}</p>}
            </div>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-line pt-5">
            <button type="submit" className="folio-press inline-flex h-11 items-center bg-ink px-5 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-paper transition-colors hover:bg-accent">
              Update password
            </button>
            {done && (
              <span className="inline-flex items-center gap-1.5 text-[0.62rem] text-olive">
                <Check className="h-3.5 w-3.5" /> Simulation complete
              </span>
            )}
          </div>
          <p className="mt-4 text-[0.6rem] leading-relaxed text-faint">
            Demo note: this form does not verify or store passwords. It exists to show the account workflow.
          </p>
        </form>
        </Reveal>

        <div className="space-y-5 lg:col-span-5">
          <Reveal variant="fade-right" x={18} delay={0.06} duration={0.85}>
          <section className="border border-line bg-paper p-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-[0.6rem] font-semibold uppercase tracking-[0.16em]">Two-factor authentication</h3>
                <p className="mt-2 text-[0.7rem] leading-relaxed text-muted">
                  An additional code by app or email when signing in on a new device.
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={twoFactor}
                aria-label="Two-factor authentication"
                onClick={() => {
                  setTwoFactor((state) => !state)
                  toast.success(twoFactor ? 'Two-factor disabled (demo).' : 'Two-factor enabled (demo).')
                }}
                className={cn('folio-press relative mt-1 h-6 w-11 shrink-0 rounded-full border transition-colors', twoFactor ? 'border-accent bg-accent' : 'border-line bg-surface')}
              >
                <span className={cn('absolute top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-paper shadow-sm transition-all', twoFactor ? 'left-[calc(100%-1.15rem)]' : 'left-1')} />
              </button>
            </div>
            <p className="mt-4 border-t border-line pt-3 text-[0.58rem] uppercase tracking-[0.1em] text-faint">
              {twoFactor ? 'Status: simulated on' : 'Status: simulated off'}
            </p>
          </section>
          </Reveal>

          <Reveal variant="fade-in" delay={0.12} duration={0.85}>
          <section className="border border-line bg-paper p-5">
            <h3 className="text-[0.6rem] font-semibold uppercase tracking-[0.16em]">Active sessions</h3>
            <ul className="mt-4 space-y-3">
              {sessions.map((session, index) => (
                <Reveal as="li" key={session.id} variant="fade-up" delay={index * 0.06} y={10} duration={0.75} className="flex items-start gap-3 border-b border-line pb-3 last:border-0 last:pb-0">
                  <session.icon className="mt-0.5 h-4 w-4 shrink-0 text-muted" />
                  <div className="min-w-0 flex-1">
                    <p className="text-[0.72rem] font-medium">{session.device}</p>
                    <p className="mt-0.5 text-[0.58rem] text-faint">{session.location} · {formatDate(session.date)}</p>
                  </div>
                  {session.current ? (
                    <span className="shrink-0 text-[0.48rem] font-semibold uppercase tracking-[0.12em] text-olive">This device</span>
                  ) : (
                    <button
                      type="button"
                      onClick={() => toast.success('Session revoked (simulated).')}
                      className="folio-press shrink-0 text-[0.52rem] font-semibold uppercase tracking-[0.1em] text-faint hover:text-danger"
                    >
                      Revoke
                    </button>
                  )}
                </Reveal>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => toast.success('All other sessions signed out (simulated).')}
              className="folio-press mt-4 text-[0.56rem] font-semibold uppercase tracking-[0.1em] text-accent hover:text-ink"
            >
              Sign out of all other sessions
            </button>
          </section>
          </Reveal>
        </div>
      </div>
    </>
  )
}
