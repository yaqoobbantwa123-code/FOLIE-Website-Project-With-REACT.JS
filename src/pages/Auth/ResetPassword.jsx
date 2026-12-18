import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { ArrowRight, Check, Eye, EyeOff, Lock } from 'lucide-react'
import { toast } from 'sonner'
import AuthShell from '@/components/auth/AuthShell'
import Reveal from '@/components/common/Reveal'
import StaggerGroup from '@/components/common/StaggerGroup'

const schema = z
  .object({
    password: z.string().min(8, 'Use at least 8 characters.'),
    confirm: z.string(),
  })
  .refine((data) => data.password === data.confirm, {
    message: 'Passwords do not match.',
    path: ['confirm'],
  })

export default function ResetPassword() {
  const navigate = useNavigate()
  const [showPassword, setShowPassword] = useState(false)
  const [done, setDone] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: zodResolver(schema), defaultValues: { password: '', confirm: '' } })

  const onSubmit = () => {
    setDone(true)
    toast.success('Password reset (simulated).', { description: 'No password was actually changed.' })
    setTimeout(() => navigate('/auth/login'), 1400)
  }

  return (
    <AuthShell
      eyebrow="Choose a new password"
      title="A fresh"
      italic="start."
      description="Choose a strong password for your reading room. In this demo nothing is stored and no password is changed."
      seoTitle="Reset password"
      footer={
        <p className="text-[0.78rem] text-muted">
          Need a new link?{' '}
          <Link to="/auth/forgot-password" className="font-semibold text-accent underline-offset-4 transition-colors hover:underline">
            Request another
          </Link>
        </p>
      }
    >
      {done ? (
        <Reveal variant="scale-in" y={14} duration={0.85} immediate>
          <div className="border border-olive/30 bg-olive/[0.06] p-5" role="status">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-olive/10 text-olive">
              <Check className="h-5 w-5" />
            </span>
            <h2 className="mt-4 font-serif text-2xl">Password reset.</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              This is a simulation - no password was changed. Taking you back to sign in...
            </p>
            <Link to="/auth/login" className="folio-press mt-5 inline-flex h-11 items-center gap-2 bg-ink px-5 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-paper transition-colors hover:bg-accent">
              Sign in <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Reveal>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
          <StaggerGroup variant="fade-up" stagger={0.07} y={14} duration={0.8}>
            <div>
              <label className="text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-muted">New password</label>
              <div className="relative mt-1">
                <Lock className="pointer-events-none absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-faint" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  {...register('password')}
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
              </div>
              {errors.password && <p className="mt-1 text-[0.68rem] text-danger" role="alert">{errors.password.message}</p>}
            </div>
            <div>
              <label className="text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-muted">Confirm new password</label>
              <input
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                {...register('confirm')}
                className="field-boxed mt-1"
                aria-invalid={Boolean(errors.confirm)}
              />
              {errors.confirm && <p className="mt-1 text-[0.68rem] text-danger" role="alert">{errors.confirm.message}</p>}
            </div>
            <div>
              <p className="text-[0.62rem] leading-relaxed text-faint">
                Use at least 8 characters, with a mix of letters and numbers. Avoid a password you use elsewhere.
              </p>
            </div>
            <div>
              <button
                type="submit"
                disabled={isSubmitting}
                className="folio-press flex h-12 w-full items-center justify-center gap-2 bg-ink text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-paper transition-colors duration-300 hover:bg-accent disabled:opacity-50"
              >
                Save new password <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </StaggerGroup>
        </form>
      )}
    </AuthShell>
  )
}
