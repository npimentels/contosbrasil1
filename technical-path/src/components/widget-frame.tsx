import type { ReactNode } from 'react'
import { Icon } from './ui'

export function Frame({ title, children, note }: { title: string; children: ReactNode; note?: string }) {
  return (
    <section aria-label={title} className="not-prose flex flex-col gap-3 rounded-xl border border-accent-line/60 bg-sunken/60 p-4 sm:p-5">
      <span className="flex items-center gap-2 text-[12px] font-medium uppercase tracking-[0.07em] text-accent-ink"><Icon name="lab" size={14} /> Interativo · {title}</span>
      {children}
      {note && <span className="text-[12px] text-ink-3">{note}</span>}
    </section>
  )
}

export const pill = (active: boolean) =>
  `min-h-9 rounded-lg border px-3 text-[13px] transition-colors ${active ? 'border-accent bg-accent-muted text-accent-ink' : 'border-line-strong text-ink-2 hover:bg-surface-2'}`

