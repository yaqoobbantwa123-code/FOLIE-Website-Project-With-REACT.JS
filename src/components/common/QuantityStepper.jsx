import { useState } from 'react'
import { Minus, Plus } from 'lucide-react'
import { cn } from '@/utils/helpers'

export default function QuantityStepper({
  value = 1,
  onChange,
  min = 1,
  max = 10,
  size = 'md',
  label = 'Quantity',
  light = false,
  className,
}) {
  const [internal, setInternal] = useState(value)
  const isControlled = typeof onChange === 'function'
  const current = isControlled ? value : internal

  const update = (next) => {
    const safe = Math.max(min, Math.min(max, next))
    if (!isControlled) setInternal(safe)
    onChange?.(safe)
  }

  const buttonSize = size === 'sm' ? 'h-8 w-8' : 'h-11 w-11'
  const textSize = size === 'sm' ? 'w-8 text-xs' : 'w-10 text-sm'

  return (
    <div
      className={cn(
        'inline-flex items-center border',
        light ? 'border-paper/25 text-paper' : 'border-line text-ink',
        className,
      )}
      role="group"
      aria-label={label}
    >
      <button
        type="button"
        onClick={() => update(current - 1)}
        disabled={current <= min}
        className={cn(
          'focus-ring flex items-center justify-center transition-colors disabled:opacity-30',
          buttonSize,
          light ? 'hover:bg-paper/10' : 'hover:bg-surface',
        )}
        aria-label="Decrease quantity"
      >
        <Minus className="h-3.5 w-3.5" />
      </button>
      <span className={cn('text-center font-medium tabular-nums', textSize)} aria-live="polite">
        {current}
      </span>
      <button
        type="button"
        onClick={() => update(current + 1)}
        disabled={current >= max}
        className={cn(
          'focus-ring flex items-center justify-center transition-colors disabled:opacity-30',
          buttonSize,
          light ? 'hover:bg-paper/10' : 'hover:bg-surface',
        )}
        aria-label="Increase quantity"
      >
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  )
}
