import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, Mail } from 'lucide-react'
import { toast } from 'sonner'
import AuthShell from '@/components/auth/AuthShell'
import Reveal from '@/components/common/Reveal'
import StaggerGroup from '@/components/common/StaggerGroup'
import { cn } from '@/utils/helpers'

const DEMO_CODE = '246810'

export default function VerifyEmail() {
  const [digits, setDigits] = useState(['', '', '', '', '', ''])
  const [error, setError] = useState('')
  const [verified, setVerified] = useState(false)
  const inputs = useRef([])

  const setDigit = (index, value) => {
    if (!/^\d?$/.test(value)) return
    const next = [...digits]
    next[index] = value
    setDigits(next)
    setError('')
    if (value && index < 5) inputs.current[index + 1]?.focus()
  }

  const handleKey = (index, event) => {
    if (event.key === 'Backspace' && !digits[index] && index > 0) {
      inputs.current[index - 1]?.focus()
    }
  }

  const handlePaste = (event) => {
    const text = event.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6)
    if (!text) return
    event.preventDefault()
    setDigits(text.padEnd(6, ' ').split('').slice(0, 6).map((char) => (char === ' ' ? '' : char)))
  }

  const submit = (event) => {
    event.preventDefault()
    if (digits.join('') === DEMO_CODE) {
      setVerified(true)
      toast.success('Email verified (simulated).')
    } else {
      setError('That code is not right. For this demo, use 246810.')
    }
  }

  const resend = () => {
    toast.message('Code resent.', { description: 'Demo only - the code is always 246810.' })
  }

  return (
    <AuthShell
      eyebrow="One small step"
      title="Verify your"
      italic="email."
      description="We have sent a six-digit code to your inbox. In this demo the code is displayed below - no email is sent."
      seoTitle="Verify email"
      footer={
        <p className="text-[0.78rem] text-muted">
          Already verified?{' '}
          <Link to="/auth/login" className="font-semibold text-accent underline-offset-4 transition-colors hover:underline">
            Sign in
          </Link>
        </p>
      }
    >
      {verified ? (
        <Reveal variant="scale-in" y={14} duration={0.85} immediate>
          <div className="border border-olive/30 bg-olive/[0.06] p-5" role="status">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-olive/10 text-olive">
              <Check className="h-5 w-5" />
            </span>
            <h2 className="mt-4 font-serif text-2xl">You are verified.</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Your email has been confirmed in this simulation. You can now sign in to your reading room.
            </p>
            <Link
              to="/auth/login"
              className="folio-press mt-5 inline-flex h-11 items-center gap-2 bg-ink px-5 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-paper transition-colors hover:bg-accent"
            >
              Continue to sign in <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Reveal>
      ) : (
        <form onSubmit={submit} noValidate>
          <Reveal variant="fade-in" delay={0.24} duration={0.85} immediate>
            <div className="flex items-start gap-3 border border-line bg-surface/50 p-4">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              <p className="text-[0.7rem] leading-relaxed text-muted">
                <strong className="font-semibold text-ink">Demo code:</strong> enter{' '}
                <span className="font-mono tracking-[0.2em] text-accent">{DEMO_CODE}</span>. No email has been sent and no
                address is stored.
              </p>
            </div>
          </Reveal>

          <StaggerGroup variant="fade-up" stagger={0.04} y={12} duration={0.75} className="mt-6 flex justify-between gap-2" >
            {digits.map((digit, index) => (
              <input
                key={index}
                ref={(node) => {
                  inputs.current[index] = node
                }}
                value={digit}
                onChange={(event) => setDigit(index, event.target.value)}
                onKeyDown={(event) => handleKey(index, event)}
                onPaste={handlePaste}
                inputMode="numeric"
                maxLength={1}
                aria-label={`Digit ${index + 1} of the verification code`}
                className={cn(
                  'h-14 w-full max-w-[58px] border bg-transparent text-center font-serif text-2xl text-ink transition-colors duration-300 focus:border-accent focus:outline-none',
                  error ? 'border-danger/60' : 'border-line',
                )}
              />
            ))}
          </StaggerGroup>
          {error && <p className="mt-2 text-[0.68rem] text-danger" role="alert">{error}</p>}

          <Reveal variant="fade-up" delay={0.38} y={14} duration={0.8} immediate>
            <button
              type="submit"
              className="folio-press mt-6 flex h-12 w-full items-center justify-center gap-2 bg-ink text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-paper transition-colors duration-300 hover:bg-accent"
            >
              Verify email <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </Reveal>

          <Reveal variant="fade-in" delay={0.46} duration={0.8} immediate>
            <p className="mt-4 text-center text-[0.7rem] text-muted">
              Did not receive it?{' '}
              <button type="button" onClick={resend} className="font-semibold text-accent underline-offset-4 transition-colors hover:underline">
                Resend the code
              </button>
            </p>
          </Reveal>
        </form>
      )}
    </AuthShell>
  )
}
