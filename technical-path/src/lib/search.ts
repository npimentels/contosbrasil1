import { ALL_LESSONS, TRACKS } from '../content/trilhas'
import { LIBRARY, LIBRARY_KIND_LABEL } from '../content/biblioteca'
import { SCENARIOS } from '../content/simulacoes'
import { SECTION_KEYS, SECTION_TITLES, type Block } from '../content/types'
import { normalizeText } from '../engines/assessment'
import { plain } from './md'

export interface SearchHit {
  kind: string
  title: string
  detail: string
  href: string
  score: number
}

export function blockText(b: Block): string {
  switch (b.t) {
    case 'p': return b.text
    case 'list': return b.items.join(' ')
    case 'callout': return `${b.title} ${b.text}`
    case 'code': return `${b.caption ?? ''} ${b.text}`
    case 'table': return [...b.head, ...b.rows.flat(), b.caption ?? ''].join(' ')
    case 'steps': return b.items.map((i) => `${i.title} ${i.text}`).join(' ')
    case 'cases': return b.items.map((i) => `${i.title} ${i.text}`).join(' ')
    case 'tree': return `${b.title} ${b.nodes.map((n) => `${n.if} ${n.then}`).join(' ')}`
    case 'widget': return ''
    case 'figure': return b.caption ?? ''
  }
}

interface Doc { kind: string; title: string; detail: string; href: string; title_n: string; body_n: string; body: string }

let INDEX: Doc[] | null = null
function index(): Doc[] {
  if (INDEX) return INDEX
  const docs: Doc[] = []
  const add = (kind: string, title: string, detail: string, href: string, body: string) =>
    docs.push({ kind, title, detail, href, title_n: normalizeText(title), body_n: normalizeText(plain(body)), body: plain(body) })
  for (const l of ALL_LESSONS) {
    const t = TRACKS.find((x) => x.id === l.trackId)!
    add('Aula', l.title, `Trilha ${t.number} · ${l.summary}`, `#/aula/${l.id}`, l.summary)
    for (const k of SECTION_KEYS) add('Seção', `${l.title} — ${SECTION_TITLES[k]}`, '', `#/aula/${l.id}/${k}`, l.sections[k].map(blockText).join(' '))
    for (const g of l.glossary) add('Glossário', g.term, g.def, `#/biblioteca/glossario/${encodeURIComponent(g.term)}`, g.def)
  }
  for (const e of LIBRARY) add(LIBRARY_KIND_LABEL[e.kind], e.title, e.summary, `#/biblioteca/${e.id}`, `${e.summary} ${e.body.map(blockText).join(' ')}`)
  for (const s of SCENARIOS) add('Chamado', plain(s.title), `Simulação · ${s.user.dept}`, `#/simulacao/${s.id}`, s.opening)
  for (const t of TRACKS) add('Trilha', `Trilha ${t.number} — ${t.title}`, t.description, `#/trilha/${t.id}`, `${t.description} ${t.modules.map((m) => m.title).join(' ')}`)
  INDEX = docs
  return docs
}

function snippet(body: string, bodyN: string, term: string): string {
  const i = bodyN.indexOf(term)
  if (i < 0) return body.slice(0, 120)
  const start = Math.max(0, i - 40)
  return (start > 0 ? '…' : '') + body.slice(start, start + 130) + '…'
}

/** Busca por termos (todos precisam aparecer). Título pesa mais que corpo. */
export function search(q: string): SearchHit[] {
  const terms = normalizeText(q).split(' ').filter((t) => t.length >= 2)
  if (!terms.length) return []
  const hits: SearchHit[] = []
  for (const d of index()) {
    let score = 0
    let ok = true
    for (const t of terms) {
      const inTitle = d.title_n.includes(t)
      const inBody = d.body_n.includes(t)
      if (!inTitle && !inBody) { ok = false; break }
      score += inTitle ? 10 : 1
    }
    if (!ok) continue
    if (d.kind === 'Seção') score -= 2
    if (d.title_n === terms.join(' ')) score += 20
    hits.push({ kind: d.kind, title: d.title, detail: d.detail || snippet(d.body, d.body_n, terms[0]), href: d.href, score })
  }
  return hits.sort((a, b) => b.score - a.score)
}
