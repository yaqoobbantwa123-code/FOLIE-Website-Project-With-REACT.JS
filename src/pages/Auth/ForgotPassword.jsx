import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, Mail } from 'lucide-react'
import { toast } from 'sonner'
import AuthShell from '@/components/auth/AuthShell'
import Reveal from '@/components/common/Reveal'
import { isValidEmail } from '@/utils/helpers'

export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)

  const submit = (event) => {
    event.preventDefault()
    if (!isValidEmail(email)) {
      setError('Please enter a valid email address.')
      return
    }
    setError('')
    setSent(true)
    toast.success('Reset link prepared.', { description: 'Demo only - no email has been sent.' })
  }

  return (
    <AuthShell
      eyebrow="A way back in"
      title="Forgot your"
      italic="password?"
      description="Enter the email attached to your FOLIE account and we will prepare a reset link. In this demo the link is shown on screen instead of sent."
      seoTitle="Forgot password"
      footer={
        <p className="text-[0.78rem] text-muted">
          Remembered it?{' '}
          <Link to="/auth/login" className="font-semibold text-accent underline-offset-4 transition-colors hover:underline">
            Return to sign in
          </Link>
        </p>
      }
    >
      {sent ? (
        <Reveal variant="scale-in" y={14} duration={0.85} immediate>
          <div className="border border-olive/30 bg-olive/[0.06] p-5" role="status">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-olive/10 text-olive">
              <Check className="h-5 w-5" />
            </span>
            <h2 className="mt-4 font-serif text-2xl">Check your inbox.</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              If <strong className="font-medium text-ink">{email}</strong> belongs to an account, a reset link would now be
              on its way. This is a demo, so nothing was actually sent.
            </p>
            <Link
              to="/auth/reset-password"
              className="folio-press mt-5 inline-flex h-11 items-center gap-2 bg-ink px-5 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-paper transition-colors duration-300 hover:bg-accent"
            >
              Open the reset screen <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <button
              type="button"
              onClick={() => setSent(false)}
              className="mt-3 block text-[0.6rem] font-semibold uppercase tracking-[0.1em] text-faint underline-offset-4 transition-colors hover:text-ink hover:underline"
            >
              Use a different email
            </button>
          </div>
        </Reveal>
      ) : (
        <form onSubmit={submit} className="space-y-4" noValidate>
          <Reveal variant="fade-up" delay={0.24} y={14} duration={0.8} immediate>
            <div>
              <label htmlFor="forgot-email" className="text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-muted">
                Email address
              </label>
              <div className="relative mt-1">
                <Mail className="pointer-events-none absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-faint" />
                <input
                  id="forgot-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value)
                    setError('')
                  }}
                  placeholder="you@example.com"
                  className="field-boxed pl-7"
                  aria-invalid={Boolean(error)}
                />
              </div>
              {error && <p className="mt-1 text-[0.68rem] text-danger" role="alert">{error}</p>}
            </div>
          </Reveal>
          <Reveal variant="fade-up" delay={0.32} y={14} duration={0.8} immediate>
            <button
              type="submit"
              className="folio-press flex h-12 w-full items-center justify-center gap-2 bg-ink text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-paper transition-colors duration-300 hover:bg-accent"
            >
              Send reset link <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </Reveal>
          <Reveal variant="fade-in" delay={0.4} duration={0.85} immediate>
            <p className="border border-line bg-surface/50 p-3 text-[0.6rem] leading-relaxed text-faint">
              For your safety we never confirm whether an email is registered. In this demo no message is sent and no
              address is stored.
            </p>
          </Reveal>
        </form>
      )}
    </AuthShell>
  )
}
