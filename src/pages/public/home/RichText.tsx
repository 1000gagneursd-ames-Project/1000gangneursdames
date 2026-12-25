import { Fragment } from 'react'

/** Renders the light markup of the provided texts: *bold* and _italic_. */
export function Emphasis({ text }: { text: string }) {
  return text.split(/(\*[^*]+\*|_[^_]+_)/).map((part, index) => {
    const inner = part.slice(1, -1)
    if (part.length > 2 && part.startsWith('*') && part.endsWith('*')) return <strong key={index}>{inner}</strong>
    if (part.length > 2 && part.startsWith('_') && part.endsWith('_')) return <em key={index}>{inner}</em>
    return <Fragment key={index}>{part}</Fragment>
  })
}

export function CheckList({ items }: { items: { title: string; body?: string }[] }) {
  return (
    <ul className="grid gap-5">
      {items.map((item) => (
        <li key={item.title} className="flex gap-3.5">
          <span aria-hidden="true" className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-forest text-gold">
            <svg viewBox="0 0 12 12" className="size-3.5 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 6.5l2.5 2.5L10 3.5" />
            </svg>
          </span>
          <div className="min-w-0">
            <p className="font-bold text-ink">
              <Emphasis text={item.title} />
            </p>
            {item.body && (
              <p className="mt-1 leading-relaxed text-soft">
                <Emphasis text={item.body} />
              </p>
            )}
          </div>
        </li>
      ))}
    </ul>
  )
}
