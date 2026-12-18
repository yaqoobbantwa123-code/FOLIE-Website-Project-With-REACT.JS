import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Check, Save, UserRound } from 'lucide-react'
import { toast } from 'sonner'
import SEO from '@/components/common/SEO'
import Reveal from '@/components/common/Reveal'
import StaggerGroup from '@/components/common/StaggerGroup'
import { useAccountStore } from '@/store/accountStore'
import { formatDate, initialLetters } from '@/utils/helpers'

const schema = z.object({
  firstName: z.string().min(2, 'Enter your first name.'),
  lastName: z.string().min(2, 'Enter your last name.'),
  email: z.string().min(1, 'Enter your email address.').email('Enter a valid email address.'),
  phone: z.string().optional(),
  location: z.string().optional(),
  bio: z.string().max(280, 'Keep your note under 280 characters.').optional(),
})

export default function AccountProfile() {
  const user = useAccountStore((state) => state.user)
  const updateProfile = useAccountStore((state) => state.updateProfile)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitSuccessful },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      firstName: user?.firstName || '',
      lastName: user?.lastName || '',
      email: user?.email || '',
      phone: user?.phone || '',
      location: user?.location || '',
      bio: user?.bio || '',
    },
  })

  const onSubmit = (data) => {
    updateProfile(data)
    toast.success('Profile updated.', { description: 'Saved to this browser only — demo account.' })
  }

  return (
    <>
      <SEO title="My profile" noIndex />
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
        <div>
          <Reveal variant="fade-up" y={12} duration={0.7}>
            <p className="eyebrow-accent">Your details</p>
          </Reveal>
          <Reveal variant="fade-up" y={18} delay={0.06} duration={0.8}>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl">My profile.</h2>
          </Reveal>
        </div>
        <Reveal variant="fade-right" x={16} delay={0.08} duration={0.75}>
          <p className="text-[0.6rem] uppercase tracking-[0.12em] text-faint">
            Member since {formatDate(user?.memberSince, { month: 'long', year: 'numeric' })}
          </p>
        </Reveal>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <Reveal variant="fade-left" x={24} duration={0.85} className="lg:col-span-4">
          <aside className="border border-line bg-surface/40 p-5">
            <div className="flex items-center gap-4">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-ink font-serif text-xl text-paper">
                {initialLetters(`${user?.firstName || ''} ${user?.lastName || ''}`)}
              </span>
              <div>
                <p className="font-serif text-xl leading-tight">{user?.firstName} {user?.lastName}</p>
                <p className="mt-1 text-[0.64rem] text-faint">{user?.location}</p>
              </div>
            </div>
            <dl className="mt-6 space-y-3 border-t border-line pt-5 text-[0.72rem]">
              <div className="flex justify-between gap-3">
                <dt className="text-faint">Email</dt>
                <dd className="truncate text-right text-ink">{user?.email}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-faint">Phone</dt>
                <dd className="text-right text-ink">{user?.phone || 'Not added'}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-faint">Member</dt>
                <dd className="text-right text-ink">{formatDate(user?.memberSince)}</dd>
              </div>
            </dl>
            <p className="mt-5 border-t border-line pt-4 text-[0.62rem] leading-relaxed text-faint">
              Your profile is stored in this browser. No email or personal detail is sent anywhere in this demo.
            </p>
          </aside>
        </Reveal>

        <Reveal variant="fade-right" x={24} delay={0.06} duration={0.85} className="lg:col-span-8">
          <form onSubmit={handleSubmit(onSubmit)} className="border border-line bg-paper p-5 sm:p-6" noValidate>
            <div className="flex items-center gap-2 border-b border-line pb-4">
              <UserRound className="h-4 w-4 text-accent" />
              <h3 className="text-[0.62rem] font-semibold uppercase tracking-[0.16em]">Personal information</h3>
            </div>

            <div className="mt-5 grid gap-5 sm:grid-cols-2">
              <div>
                <label className="text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-muted">First name</label>
                <input {...register('firstName')} className="field-boxed mt-1" aria-invalid={Boolean(errors.firstName)} autoComplete="given-name" />
                {errors.firstName && <p className="mt-1 text-[0.68rem] text-danger">{errors.firstName.message}</p>}
              </div>
              <div>
                <label className="text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-muted">Last name</label>
                <input {...register('lastName')} className="field-boxed mt-1" aria-invalid={Boolean(errors.lastName)} autoComplete="family-name" />
                {errors.lastName && <p className="mt-1 text-[0.68rem] text-danger">{errors.lastName.message}</p>}
              </div>
              <div>
                <label className="text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-muted">Email address</label>
                <input type="email" {...register('email')} className="field-boxed mt-1" aria-invalid={Boolean(errors.email)} autoComplete="email" />
                {errors.email && <p className="mt-1 text-[0.68rem] text-danger">{errors.email.message}</p>}
              </div>
              <div>
                <label className="text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-muted">Phone number</label>
                <input {...register('phone')} className="field-boxed mt-1" autoComplete="tel" />
              </div>
              <div className="sm:col-span-2">
                <label className="text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-muted">Location</label>
                <input {...register('location')} className="field-boxed mt-1" placeholder="City, country" autoComplete="address-level2" />
              </div>
              <div className="sm:col-span-2">
                <label className="text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-muted">A note about your reading</label>
                <textarea {...register('bio')} rows={4} className="field-boxed mt-1 resize-y" placeholder="What are you reading this season?" />
                {errors.bio && <p className="mt-1 text-[0.68rem] text-danger">{errors.bio.message}</p>}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-line pt-5">
              <button
                type="submit"
                className="folio-press inline-flex h-11 items-center gap-2 bg-ink px-5 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-paper transition-colors hover:bg-accent"
              >
                <Save className="h-3.5 w-3.5" /> Save changes
              </button>
              <button
                type="button"
                onClick={() => reset()}
                className="folio-press inline-flex h-11 items-center border border-line px-5 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-muted transition-colors hover:border-ink hover:text-ink"
              >
                Reset
              </button>
              {isSubmitSuccessful && (
                <Reveal variant="scale-in" y={6} duration={0.6} immediate>
                  <span className="inline-flex items-center gap-1.5 text-[0.62rem] text-olive">
                    <Check className="h-3.5 w-3.5" /> Saved
                  </span>
                </Reveal>
              )}
            </div>
          </form>
        </Reveal>
      </div>
    </>
  )
}
