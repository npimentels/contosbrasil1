import type { Block } from '../content/types'
import { Md } from '../lib/md'
import { Icon } from './ui'
import { Widget } from './widgets'
import { Figure } from './figures'

const CALLOUT = {
  warn: { icon: 'warn', cls: 'border-warn-line bg-warn-muted/60', title: 'text-warn' },
  dont: { icon: 'x', cls: 'border-[#7a3b3b] bg-[#2a1717]', title: 'text-[#f2a3a3]' },
  tip: { icon: 'tip', cls: 'border-accent-line bg-accent-muted/50', title: 'text-accent-ink' },
  info: { icon: 'info', cls: 'border-[#2c4a66] bg-info-muted/60', title: 'text-info' },
  legacy: { icon: 'clock', cls: 'border-line-strong bg-surface-2', title: 'text-ink-2' },
} as const

const CALLOUT_LABEL = { warn: 'Atenção', dont: 'Não faça', tip: 'Dica', info: 'Saiba mais', legacy: 'Tecnologia legada' }

export function Blocks({ blocks }: { blocks: Block[] }) {
  return <div className="prose-lesson flex flex-col gap-4">{blocks.map((b, i) => <BlockView key={i} b={b} />)}</div>
}

export function BlockView({ b }: { b: Block }) {
  switch (b.t) {
    case 'p':
      return <p className="m-0"><Md text={b.text} /></p>
    case 'list': {
      const L = b.ordered ? 'ol' : 'ul'
      return (
        <L className={`m-0 flex flex-col gap-1.5 pl-5 ${b.ordered ? 'list-decimal' : 'list-disc'} marker:text-ink-3`}>
          {b.items.map((it, i) => <li key={i} className="pl-1"><Md text={it} /></li>)}
        </L>
      )
    }
    case 'callout': {
      const c = CALLOUT[b.tone]
      return (
        <aside className={`flex gap-3 rounded-lg border px-4 py-3 ${c.cls}`} aria-label={CALLOUT_LABEL[b.tone]}>
          <Icon name={c.icon} size={17} className={`mt-0.5 ${c.title}`} />
          <div className="flex flex-col gap-1">
            <span className={`text-[13px] font-semibold ${c.title}`}>{b.tone === 'legacy' ? `Legado · ${b.title}` : b.title}</span>
            <span className="text-[14px] leading-relaxed text-ink-2"><Md text={b.text} /></span>
          </div>
        </aside>
      )
    }
    case 'code':
      return (
        <figure className="m-0 flex flex-col gap-1.5">
          <pre className="m-0 overflow-x-auto rounded-lg border border-line bg-sunken px-4 py-3 font-mono text-[12.5px] leading-[1.65] text-[#cfe3d8]"><code>{b.text}</code></pre>
          {b.caption && <figcaption className="text-[12px] text-ink-3">{b.caption}</figcaption>}
        </figure>
      )
    case 'table':
      return (
        <figure className="m-0 flex flex-col gap-1.5">
          <div className="overflow-x-auto rounded-lg border border-line">
            <table className="w-full border-collapse text-left text-[13.5px]">
              <thead className="bg-surface-2">
                <tr>{b.head.map((h, i) => <th key={i} scope="col" className="whitespace-nowrap px-3 py-2 text-[12px] font-semibold text-ink-2"><Md text={h} /></th>)}</tr>
              </thead>
              <tbody>
                {b.rows.map((r, i) => (
                  <tr key={i} className="border-t border-line align-top">
                    {r.map((c, j) => <td key={j} className={`px-3 py-2 ${j === 0 ? 'text-ink' : 'text-ink-2'}`}><Md text={c} /></td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {b.caption && <figcaption className="text-[12px] text-ink-3">{b.caption}</figcaption>}
        </figure>
      )
    case 'steps':
      return (
        <div className="flex flex-col gap-2">
          {b.title && <span className="text-[13px] font-semibold text-ink">{b.title}</span>}
          <ol className="m-0 flex list-none flex-col gap-0 p-0">
            {b.items.map((s, i) => (
              <li key={i} className="relative flex gap-3 pb-3 last:pb-0">
                <span className="z-10 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-accent-line bg-bg font-mono text-[11px] text-accent-ink">{i + 1}</span>
                {i < b.items.length - 1 && <span className="absolute left-[11.5px] top-6 h-[calc(100%-24px)] w-px bg-line" aria-hidden="true" />}
                <div className="flex flex-col gap-0.5 pt-0.5">
                  <span className="text-[14px] font-medium text-ink"><Md text={s.title} /></span>
                  <span className="text-[13.5px] leading-relaxed text-ink-2"><Md text={s.text} /></span>
                </div>
              </li>
            ))}
          </ol>
        </div>
      )
    case 'cases':
      return (
        <div className="grid gap-3 md:grid-cols-2">
          {b.items.map((c, i) => (
            <div key={i} className="flex flex-col gap-1.5 rounded-lg border border-line bg-surface-2/50 p-4">
              <span className="text-[13.5px] font-semibold text-ink"><Md text={c.title} /></span>
              <span className="text-[13.5px] leading-relaxed text-ink-2"><Md text={c.text} /></span>
            </div>
          ))}
        </div>
      )
    case 'tree':
      return (
        <div className="flex flex-col gap-2 rounded-lg border border-line p-4">
          <span className="text-[13px] font-semibold text-ink">{b.title}</span>
          <ol className="m-0 flex list-none flex-col gap-2 p-0">
            {b.nodes.map((n, i) => (
              <li key={i} className="grid gap-1 text-[13.5px] md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] md:gap-4">
                <span className="flex gap-2 text-ink"><span className="font-mono text-[11px] text-accent-ink">SE</span><Md text={n.if} /></span>
                <span className="flex gap-2 text-ink-2"><span className="font-mono text-[11px] text-ink-3">→</span><Md text={n.then} /></span>
              </li>
            ))}
          </ol>
        </div>
      )
    case 'widget':
      return <Widget name={b.name} />
    case 'figure':
      return <Figure name={b.name} caption={b.caption} />
  }
}
