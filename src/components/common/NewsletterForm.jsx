import { useState } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import { toast } from 'sonner'
import { cn, isValidEmail } from '@/utils/helpers'

/**
 * `appearance="dark"` renders for an always-dark surface using fixed cream/gold
 * tokens (readable in both light and dark mode). Legacy `light` prop is an alias.
 */
export default function NewsletterForm({
  light = false,
  appearance,
  compact = false,
  className,
  buttonLabel = 'Subscribe',
}) {
  const onDark = appearance === 'dark' || light
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)

  const submit = (event) => {
    event.preventDefault()
    if (!isValidEmail(email)) {
      setError('Please enter a valid email address.')
      return
    }
    setError('')
    setSuccess(true)
    toast.success('You are on the list.', {
      description: 'This is a demo signup — no email has been sent.',
    })
  }

  if (success) {
    return (
      <div
        className={cn(
          'flex items-center gap-3 border px-5 py-4',
          onDark ? 'border-cream/20 text-cream' : 'border-line text-ink',
          className,
        )}
        role="status"
      >
        <span className={cn('flex h-8 w-8 items-center justify-center rounded-full', onDark ? 'bg-cream/10' : 'bg-olive/10')}>
          <Check className={cn('h-4 w-4', onDark ? 'text-gold' : 'text-olive')} />
        </span>
        <div>
          <p className="text-sm font-medium">Welcome to the reading room.</p>
          <p className={cn('text-xs', onDark ? 'text-cream-muted' : 'text-muted')}>
            Demo signup complete — no email will be sent.
          </p>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={submit} className={cn('w-full', className)} noValidate>
      <div
        className={cn(
          'flex items-stretch border-b',
          onDark ? 'border-cream/30 focus-within:border-gold' : 'border-ink/30 focus-within:border-accent',
        )}
      >
        <label htmlFor={compact ? 'footer-newsletter' : 'newsletter-email'} className="sr-only">
          Email address
        </label>
        <input
          id={compact ? 'footer-newsletter' : 'newsletter-email'}
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value)
            if (error) setError('')
          }}
          placeholder="Your email address"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'newsletter-error' : undefined}
          className={cn(
            'h-12 w-full border-0 bg-transparent px-0 text-sm focus:outline-none focus:ring-0',
            onDark ? 'text-cream placeholder:text-cream-faint' : 'text-ink placeholder:text-faint',
          )}
        />
        <button
          type="submit"
          className={cn(
            'focus-ring folio-press group flex shrink-0 items-center gap-2 whitespace-nowrap px-2 text-[0.63rem] font-semibold uppercase tracking-[0.16em] transition-colors',
            onDark ? 'text-cream hover:text-gold' : 'text-ink hover:text-accent',
          )}
        >
          {buttonLabel}
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 ease-editorial group-hover:translate-x-1" aria-hidden="true" />
        </button>
      </div>
      {error ? (
        <p id="newsletter-error" className={cn('mt-2 text-xs', onDark ? 'text-[#E6A894]' : 'text-danger')} role="alert">
          {error}
        </p>
      ) : (
        <p className={cn('mt-2 text-[0.62rem] leading-relaxed', onDark ? 'text-cream-faint' : 'text-faint')}>
          A letter, twice a month. New books, essays and nothing else.
        </p>
      )}
    </form>
  )
}
