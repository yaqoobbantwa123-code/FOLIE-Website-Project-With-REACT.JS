import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { ArrowRight, Eye, EyeOff, Lock, Mail, UserRound } from 'lucide-react'
import { toast } from 'sonner'
import AuthShell from '@/components/auth/AuthShell'
import Reveal from '@/components/common/Reveal'
import StaggerGroup from '@/components/common/StaggerGroup'
import { useAccountStore } from '@/store/accountStore'

const schema = z
  .object({
    firstName: z.string().min(2, 'Enter your first name.'),
    lastName: z.string().min(2, 'Enter your last name.'),
    email: z.string().min(1, 'Enter your email address.').email('Enter a valid email address.'),
    password: z.string().min(6, 'Use at least 6 characters.'),
    confirm: z.string(),
    terms: z.boolean().refine((value) => value === true, 'Please accept the terms to continue.'),
    newsletter: z.boolean().optional(),
  })
  .refine((data) => data.password === data.confirm, {
    message: 'Passwords do not match.',
    path: ['confirm'],
  })

export default function Signup() {
  const navigate = useNavigate()
  const signup = useAccountStore((state) => state.signup)
  const [showPassword, setShowPassword] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: { firstName: '', lastName: '', email: '', password: '', confirm: '', terms: false, newsletter: true },
  })

  const onSubmit = (data) => {
    const result = signup(data)
    if (result.success) {
      toast.success(result.message, { description: 'Demo account created in this browser.' })
      navigate('/account', { replace: true })
    }
  }

  return (
    <AuthShell
      eyebrow="Join the reading room"
      title="Create your"
      italic="account."
      description="Save books, follow parcels and keep your reading list in one place. No email will be sent in this demo."
      seoTitle="Create an account"
      footer={
        <p className="text-[0.78rem] text-muted">
          Already have an account?{' '}
          <Link to="/auth/login" className="font-semibold text-accent underline-offset-4 transition-colors hover:underline">
            Sign in
          </Link>
        </p>
      }
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <StaggerGroup variant="fade-up" stagger={0.06} y={14} duration={0.8}>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-muted">First name</label>
              <div className="relative mt-1">
                <UserRound className="pointer-events-none absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-faint" />
                <input autoComplete="given-name" {...register('firstName')} className="field-boxed pl-7" aria-invalid={Boolean(errors.firstName)} />
              </div>
              {errors.firstName && <p className="mt-1 text-[0.68rem] text-danger" role="alert">{errors.firstName.message}</p>}
            </div>
            <div>
              <label className="text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-muted">Last name</label>
              <input autoComplete="family-name" {...register('lastName')} className="field-boxed mt-1" aria-invalid={Boolean(errors.lastName)} />
              {errors.lastName && <p className="mt-1 text-[0.68rem] text-danger" role="alert">{errors.lastName.message}</p>}
            </div>
          </div>

          <div>
            <label className="text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-muted">Email address</label>
            <div className="relative mt-1">
              <Mail className="pointer-events-none absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-faint" />
              <input type="email" autoComplete="email" {...register('email')} className="field-boxed pl-7" aria-invalid={Boolean(errors.email)} />
            </div>
            {errors.email && <p className="mt-1 text-[0.68rem] text-danger" role="alert">{errors.email.message}</p>}
          </div>

          <div>
            <label className="text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-muted">Password</label>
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
            <label className="text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-muted">Confirm password</label>
            <input
              type={showPassword ? 'text' : 'password'}
              autoComplete="new-password"
              {...register('confirm')}
              className="field-boxed mt-1"
              aria-invalid={Boolean(errors.confirm)}
            />
            {errors.confirm && <p className="mt-1 text-[0.68rem] text-danger" role="alert">{errors.confirm.message}</p>}
          </div>

          <div className="space-y-2.5 pt-1">
            <label className="flex cursor-pointer items-start gap-2.5 text-[0.7rem] leading-relaxed text-muted">
              <input type="checkbox" {...register('newsletter')} className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-accent" />
              Send me the FOLIE Sunday letter, twice a month. (Demo only.)
            </label>
            <label className="flex cursor-pointer items-start gap-2.5 text-[0.7rem] leading-relaxed text-muted">
              <input type="checkbox" {...register('terms')} className="mt-0.5 h-3.5 w-3.5 shrink-0 accent-accent" />
              <span>
                I agree to the <Link to="/terms" className="text-accent underline-offset-4 transition-colors hover:underline">terms</Link> and{' '}
                <Link to="/privacy-policy" className="text-accent underline-offset-4 transition-colors hover:underline">privacy policy</Link>.
              </span>
            </label>
            {errors.terms && <p className="text-[0.68rem] text-danger" role="alert">{errors.terms.message}</p>}
          </div>

          <div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="folio-press flex h-12 w-full items-center justify-center gap-2 bg-ink text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-paper transition-colors duration-300 hover:bg-accent disabled:opacity-50"
            >
              Create account <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </StaggerGroup>
      </form>

      <Reveal variant="fade-in" delay={0.45} duration={0.85} immediate>
        <p className="mt-5 border border-line bg-surface/50 p-3 text-[0.6rem] leading-relaxed text-faint">
          <strong className="font-semibold text-muted">Demo notice:</strong> this creates a local-only account. No password
          is verified, no account exists on a server, and no email will be sent.
        </p>
      </Reveal>
    </AuthShell>
  )
}
