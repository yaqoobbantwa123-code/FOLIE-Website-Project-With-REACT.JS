import { useState } from 'react'
import { Plus, Minus } from 'lucide-react'
import { cn } from '@/utils/helpers'

export default function Accordion({ items = [], defaultOpen = null, className, light = false, appearance }) {
  const [openIndex, setOpenIndex] = useState(defaultOpen)
  const onDark = appearance === 'dark' || light

  return (
    <div className={cn('divide-y', onDark ? 'divide-cream/15' : 'divide-line', className)}>
      {items.map((item, index) => {
        const open = openIndex === index
        return (
          <div key={item.q || item.title || index}>
            <h3>
              <button
                type="button"
                onClick={() => setOpenIndex(open ? null : index)}
                aria-expanded={open}
                aria-controls={`accordion-panel-${index}`}
                className={cn(
                  'focus-ring folio-press group flex w-full items-start justify-between gap-6 py-5 text-left transition-colors duration-300',
                  onDark ? 'text-cream hover:text-gold' : 'text-ink hover:text-accent',
                )}
              >
                <span className="font-serif text-lg leading-snug sm:text-xl">{item.q || item.title}</span>
                <span
                  className={cn(
                    'mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-300',
                    open ? 'scale-100' : 'scale-100',
                    onDark ? 'border-cream/25 group-hover:border-gold/60' : 'border-line group-hover:border-accent',
                  )}
                >
                  {open ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                </span>
              </button>
            </h3>
            <div
              id={`accordion-panel-${index}`}
              hidden={!open}
              className={cn(
                'pb-6 pr-10 text-sm leading-relaxed',
                onDark ? 'text-cream-muted' : 'text-muted',
              )}
            >
              {item.a || item.content}
            </div>
          </div>
        )
      })}
    </div>
  )
}
