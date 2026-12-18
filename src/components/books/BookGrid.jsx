import BookCard from './BookCard'
import StaggerGroup from '@/components/common/StaggerGroup'
import Reveal from '@/components/common/Reveal'
import { cn } from '@/utils/helpers'

export default function BookGrid({ books = [], columns = 4, layout = 'grid', className, stagger = true }) {
  const cols = {
    2: 'grid-cols-2',
    3: 'grid-cols-2 sm:grid-cols-3',
    4: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4',
    5: 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5',
  }

  if (!books.length) {
    return (
      <Reveal variant="scale-in" y={16}>
        <div className={cn('border border-dashed border-line px-6 py-14 text-center', className)}>
          <p className="font-serif text-2xl">No books to show.</p>
          <p className="mt-2 text-sm text-muted">Try adjusting your filters or browse another collection.</p>
        </div>
      </Reveal>
    )
  }

  const content = books.map((book) => (
    <BookCard key={book.id} book={book} layout={layout} reveal={!stagger} />
  ))

  if (stagger) {
    return (
      <StaggerGroup
        className={cn(
          layout === 'list'
            ? 'divide-y divide-line border-t border-line'
            : cn('grid gap-x-5 gap-y-10 sm:gap-x-6 lg:gap-x-7 lg:gap-y-12', cols[columns]),
          className,
        )}
        variant="fade-up"
        stagger={layout === 'list' ? 0.06 : 0.08}
        y={24}
        once={true}
      >
        {content}
      </StaggerGroup>
    )
  }

  return (
    <div
      className={cn(
        layout === 'list'
          ? 'divide-y divide-line border-t border-line'
          : cn('grid gap-x-5 gap-y-10 sm:gap-x-6 lg:gap-x-7 lg:gap-y-12', cols[columns]),
        className,
      )}
    >
      {content}
    </div>
  )
}