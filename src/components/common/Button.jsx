import { forwardRef } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Loader2 } from 'lucide-react'
import { cn } from '@/utils/helpers'

const variants = {
  primary:
    'bg-ink text-paper hover:bg-accent hover:text-paper border border-ink hover:border-accent',
  accent:
    'bg-accent text-paper hover:bg-ink border border-accent hover:border-ink',
  outline:
    'border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-paper bg-transparent',
  light:
    'bg-paper text-ink border border-paper hover:bg-transparent hover:text-paper hover:border-paper/50',
  ghost: 'border border-transparent text-ink hover:text-accent px-0',
  darkOutline:
    'border border-paper/30 text-paper hover:bg-paper hover:text-ink bg-transparent',
}

const sizes = {
  sm: 'h-10 px-5 text-[0.68rem] tracking-[0.14em]',
  md: 'h-12 px-7 text-[0.7rem] tracking-[0.16em]',
  lg: 'h-14 px-9 text-[0.72rem] tracking-[0.18em]',
  icon: 'h-11 w-11 p-0',
}

const Button = forwardRef(function Button(
  {
    children,
    to,
    href,
    variant = 'primary',
    size = 'md',
    className,
    icon = false,
    loading = false,
    disabled = false,
    type = 'button',
    ...props
  },
  ref,
) {
  const classes = cn(
    'focus-ring folio-press group inline-flex items-center justify-center gap-3 whitespace-nowrap border font-sans font-semibold uppercase transition-all duration-500 ease-editorial disabled:cursor-not-allowed disabled:opacity-40',
    variants[variant],
    sizes[size],
    className,
  )

  const content = (
    <>
      <span>{children}</span>
      {icon && (
        <ArrowRight
          className="h-3.5 w-3.5 shrink-0 transition-transform duration-500 ease-editorial group-hover:translate-x-1"
          aria-hidden="true"
        />
      )}
      {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
    </>
  )

  if (to && !disabled) {
    return (
      <Link ref={ref} to={to} className={classes} {...props}>
        {content}
      </Link>
    )
  }
  if (href && !disabled) {
    return (
      <a ref={ref} href={href} className={classes} {...props}>
        {content}
      </a>
    )
  }
  return (
    <button ref={ref} type={type} className={classes} disabled={disabled || loading} {...props}>
      {content}
    </button>
  )
})

export default Button
