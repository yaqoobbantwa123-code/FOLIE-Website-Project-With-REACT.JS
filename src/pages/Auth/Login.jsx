import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { ArrowRight, Eye, EyeOff, Lock, Mail, Sparkles } from 'lucide-react'
import { toast } from 'sonner'
import AuthShell from '@/components/auth/AuthShell'
import Reveal from '@/components/common/Reveal'
import StaggerGroup from '@/components/common/StaggerGroup'
import { useAccountStore } from '@/store/accountStore'

const schema = z.object({
  email: z.string().min(1, 'Enter your email address.').email('Enter a valid email address.'),
  password: z.string().min(6, 'Passwords are at least 6 characters in this demo.'),
  remember: z.boolean().optional(),
})

function Field({ label, error, icon: Icon, children }) {
  return (
    <div>
      <label className="text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-muted">{label}</label>
      <div className="relative mt-1">
        {Icon && <Icon className="pointer-events-none absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-faint" aria-hidden="true" />}
        {children}
      </div>
      {error && <p className="mt-1 text-[0.68rem] text-danger" role="alert">{error.message}</p>}
    </div>
  )
}

export default function Login() {
  const navigate = useNavigate()
  const location = useLocation()
  const login = useAccountStore((state) => state.login)
  const [showPassword, setShowPassword] = useState(false)
  const [demoLoading, setDemoLoading] = useState(false)
  const redirectTo = location.state?.from || '/account'

  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema), defaultValues: { email: '', password: '', remember: true } })

  const finish = (result) => {
    if (!result?.success) {
      toast.error(result?.message || 'Unable to sign in.')
      return
    }
    toast.success(result.message, { description: 'Demo session only - nothing was verified.' })
    navigate(redirectTo, { replace: true })
  }

  const onSubmit = (data) => finish(login({ email: data.email }))

  const handleDemo = () => {
    setDemoLoading(true)
    const result = login({ demo: true })
    setDemoLoading(false)
    finish(result)
  }

  const useDemoEmail = () => {
    const form = getValues()
    if (!form.email) {
      toast.message('Use the demo account button below to enter instantly.')
    }
  }

  return (
    <AuthShell
      eyebrow="Welcome back"
      title="Sign in to"
      italic="FOLIE."
      description="Your reading list, orders and saved addresses, all in one quiet place."
      seoTitle="Sign in"
      footer={
        <p className="text-[0.78rem] text-muted">
          New to FOLIE?{' '}
          <Link to="/auth/signup" className="font-semibold text-accent underline-offset-4 transition-colors hover:underline">
            Create an account
          </Link>
        </p>
      }
    >
      <Reveal variant="fade-in" delay={0.24} duration={0.85} immediate>
        <button
          type="button"
          onClick={handleDemo}
          disabled={demoLoading}
          className="folio-press group flex w-full items-center justify-between gap-3 border border-dashed border-accent/50 bg-accent/[0.04] px-4 py-3.5 text-left transition-all duration-300 hover:border-accent hover:bg-accent/[0.08] disabled:opacity-50"
        >
          <span className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/10 text-accent transition-transform duration-300 group-hover:scale-105">
              <Sparkles className="h-4 w-4" />
            </span>
            <span>
              <span className="block text-[0.7rem] font-semibold uppercase tracking-[0.1em] text-ink">Enter the demo account</span>
              <span className="block text-[0.62rem] text-faint">Instant access as Clara Whitmore - no password</span>
            </span>
          </span>
          <ArrowRight className="h-4 w-4 shrink-0 text-accent transition-transform duration-300 group-hover:translate-x-1" />
        </button>
      </Reveal>

      <Reveal variant="fade-in" delay={0.3} duration={0.75} immediate className="my-6 flex items-center gap-3">
        <span className="h-px flex-1 bg-line" />
        <span className="text-[0.55rem] font-semibold uppercase tracking-[0.14em] text-faint">or sign in</span>
        <span className="h-px flex-1 bg-line" />
      </Reveal>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <StaggerGroup variant="fade-up" stagger={0.07} y={14} duration={0.8}>
          <div>
            <Field label="Email address" error={errors.email} icon={Mail}>
              <input
                type="email"
                autoComplete="email"
                {...register('email')}
                onFocus={useDemoEmail}
                placeholder="you@example.com"
                className="field-boxed pl-7"
                aria-invalid={Boolean(errors.email)}
              />
            </Field>
          </div>
          <div>
            <Field label="Password" error={errors.password} icon={Lock}>
              <input
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                {...register('password')}
                placeholder="Enter your password"
                className="field-boxed pl-7 pr-10"
                aria-invalid={Boolean(errors.password)}
              />
              <button
                type="button"
                onClick={() => setShowPassword((state) => !state)}
                className="absolute right-0 top-1/2 -translate-y-1/2 p-2 text-faint transition-colors hover:text-ink"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </Field>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <label className="flex cursor-pointer items-center gap-2 text-[0.7rem] text-muted">
              <input type="checkbox" {...register('remember')} className="h-3.5 w-3.5 accent-accent" />
              Keep me signed in
            </label>
            <Link to="/auth/forgot-password" className="text-[0.62rem] font-semibold uppercase tracking-[0.1em] text-accent underline-offset-4 transition-colors hover:underline">
              Forgot password?
            </Link>
          </div>
          <div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="folio-press flex h-12 w-full items-center justify-center gap-2 bg-ink text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-paper transition-colors duration-300 hover:bg-accent disabled:opacity-50"
            >
              Sign in <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </StaggerGroup>
      </form>

      <Reveal variant="fade-in" delay={0.46} duration={0.85} immediate>
        <p className="mt-5 border border-line bg-surface/50 p-3 text-[0.6rem] leading-relaxed text-faint">
          <strong className="font-semibold text-muted">Demo notice:</strong> any valid email and six-character password
          will sign you in. Credentials are not checked, stored or sent anywhere.
        </p>
      </Reveal>
    </AuthShell>
  )
}

