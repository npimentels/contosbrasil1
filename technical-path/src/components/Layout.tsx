import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Icon } from './ui'
import { useAppState } from '../store/store'
import { dueCards, levelInfo } from '../store/selectors'
import { search, type SearchHit } from '../lib/search'
import { navigate } from '../lib/router'

export const NAV = [
  { key: '', label: 'Dashboard', icon: 'dashboard' },
  { key: 'trilhas', label: 'Trilhas', icon: 'trilhas' },
  { key: 'aulas', label: 'Aulas', icon: 'aulas' },
  { key: 'labs', label: 'Laboratórios', icon: 'lab' },
  { key: 'simulacoes', label: 'Simulações', icon: 'sim' },
  { key: 'avaliacoes', label: 'Avaliações', icon: 'aval' },
  { key: 'conquistas', label: 'Conquistas', icon: 'conquista' },
  { key: 'biblioteca', label: 'Biblioteca Técnica', icon: 'biblioteca' },
] as const

const SECTION_OF: Record<string, string> = {
  trilha: 'trilhas', aula: 'aulas', avaliacao: 'aulas', prova: 'avaliacoes', lab: 'labs', simulacao: 'simulacoes', certificado: 'conquistas', revisao: 'revisao', perfil: 'perfil',
}

export function Layout({ route, children }: { route: string[]; children: ReactNode }) {
  const s = useAppState()
  const now = Date.now()
  const lvl = levelInfo(s, now)
  const due = dueCards(s, now).length
  const current = SECTION_OF[route[0]] ?? route[0] ?? ''
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPaletteOpen((v) => !v)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])
  useEffect(() => setMenuOpen(false), [route.join('/')])

  const navLink = (n: { key: string; label: string; icon: string }, extra?: ReactNode) => {
    const active = current === n.key
    return (
      <a key={n.key} href={`#/${n.key}`} aria-current={active ? 'page' : undefined}
        className={`flex min-h-10 items-center gap-3 rounded-md px-2.5 text-[13.5px] transition-colors ${active ? 'bg-surface-2 font-medium text-ink' : 'text-ink-2 hover:bg-surface-2/60 hover:text-ink'}`}>
        <Icon name={n.icon} size={16} className={active ? 'text-accent-ink' : 'text-ink-3'} />
        <span className="flex-1">{n.label}</span>
        {extra}
      </a>
    )
  }

  const sidebar = (
    <nav aria-label="Navegação principal" className="flex h-full flex-col gap-1 p-3.5">
      <a href="#/" className="mb-4 flex items-center gap-2.5 px-2 pt-1">
        <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true"><rect x="1" y="1" width="24" height="24" rx="7" fill="none" stroke="#34D399" strokeWidth="1.6" /><path d="M8 17 L13 9 L18 17" fill="none" stroke="#34D399" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
        <span className="flex flex-col leading-tight"><span className="text-[14px] font-semibold tracking-[-0.01em]">Technical Path</span><span className="text-[11px] text-ink-3">IT Support Academy</span></span>
      </a>
      <button onClick={() => setPaletteOpen(true)} className="mb-3 flex min-h-10 items-center gap-2.5 rounded-lg border border-line bg-surface px-3 text-[13px] text-ink-3 hover:border-line-strong">
        <Icon name="busca" size={14} /> <span className="flex-1 text-left">Buscar…</span>
        <kbd className="rounded border border-line-strong px-1.5 font-mono text-[10.5px]">Ctrl K</kbd>
      </button>
      {NAV.map((n) => navLink(n))}
      <div className="my-2 h-px bg-line" />
      {navLink({ key: 'revisao', label: 'Revisão espaçada', icon: 'revisao' }, due > 0 ? <span className="rounded bg-warn-muted px-1.5 font-mono text-[11px] text-warn">{due}</span> : null)}
      <a href="#/perfil" className="mt-auto flex items-center gap-2.5 rounded-lg border-t border-line px-2 pt-4 hover:text-ink">
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent-muted text-[13px] font-semibold text-accent-ink">{(s.profile.name || 'V').slice(0, 1).toUpperCase()}</span>
        <span className="flex flex-col leading-tight"><span className="text-[13px] font-medium">{s.profile.name || 'Seu perfil'}</span><span className="font-mono text-[11px] text-ink-3">Nível {lvl.level.n} · {lvl.xp.toLocaleString('pt-BR')} XP</span></span>
      </a>
    </nav>
  )

  return (
    <div className="min-h-screen bg-bg text-ink">
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-50 focus:rounded focus:bg-accent focus:px-3 focus:py-2 focus:text-on-accent">Pular para o conteúdo</a>
      <aside className="fixed inset-y-0 left-0 hidden w-[236px] border-r border-line bg-[#0d1218] lg:block">{sidebar}</aside>
      <div className="sticky top-0 z-30 flex items-center justify-between border-b border-line bg-bg/95 px-4 py-2 backdrop-blur lg:hidden">
        <button aria-label="Abrir menu" onClick={() => setMenuOpen(true)} className="flex h-10 w-10 items-center justify-center rounded-lg text-ink-2 hover:bg-surface-2"><Icon name="menu" size={20} /></button>
        <span className="text-[14px] font-semibold">Technical Path</span>
        <button aria-label="Buscar" onClick={() => setPaletteOpen(true)} className="flex h-10 w-10 items-center justify-center rounded-lg text-ink-2 hover:bg-surface-2"><Icon name="busca" size={18} /></button>
      </div>
      {menuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <button aria-label="Fechar menu" className="absolute inset-0 bg-black/60" onClick={() => setMenuOpen(false)} />
          <aside className="page-enter absolute inset-y-0 left-0 w-[270px] border-r border-line bg-[#0d1218]">{sidebar}</aside>
        </div>
      )}
      <main id="conteudo" className="lg:pl-[236px]">
        <div key={route.join('/')} className="page-enter mx-auto flex max-w-[1200px] flex-col gap-6 px-4 pb-16 pt-6 sm:px-8 lg:pt-8">{children}</div>
      </main>
      {paletteOpen && <Palette onClose={() => setPaletteOpen(false)} />}
    </div>
  )
}

function Palette({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState('')
  const [sel, setSel] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const hits: SearchHit[] = useMemo(() => search(q).slice(0, 12), [q])
  useEffect(() => inputRef.current?.focus(), [])
  useEffect(() => setSel(0), [q])
  const go = (h: SearchHit) => {
    navigate(h.href)
    onClose()
  }
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]" role="dialog" aria-modal="true" aria-label="Busca global">
      <button aria-label="Fechar busca" className="absolute inset-0 bg-black/60" onClick={onClose} />
      <div className="page-enter relative w-full max-w-[620px] overflow-hidden rounded-xl border border-line-strong bg-surface shadow-2xl">
        <div className="flex items-center gap-3 border-b border-line px-4">
          <Icon name="busca" size={16} className="text-ink-3" />
          <input ref={inputRef} value={q} onChange={(e) => setQ(e.target.value)} aria-label="Buscar aulas, comandos, conceitos e chamados"
            placeholder="Buscar aulas, comandos, conceitos, chamados…" className="h-12 flex-1 bg-transparent text-[14px] text-ink outline-none placeholder:text-ink-3"
            onKeyDown={(e) => {
              if (e.key === 'Escape') onClose()
              if (e.key === 'ArrowDown') { e.preventDefault(); setSel((v) => Math.min(v + 1, hits.length - 1)) }
              if (e.key === 'ArrowUp') { e.preventDefault(); setSel((v) => Math.max(v - 1, 0)) }
              if (e.key === 'Enter' && hits[sel]) go(hits[sel])
            }} />
          <kbd className="rounded border border-line-strong px-1.5 font-mono text-[10.5px] text-ink-3">Esc</kbd>
        </div>
        <ul className="max-h-[52vh] overflow-y-auto p-2" role="listbox" aria-label="Resultados">
          {q.trim().length < 2 && <li className="px-3 py-6 text-center text-[13px] text-ink-3">Digite ao menos 2 letras. Ex.: “APIPA”, “UEFI”, “SLA”, “ipconfig”.</li>}
          {q.trim().length >= 2 && hits.length === 0 && <li className="px-3 py-6 text-center text-[13px] text-ink-3">Nada encontrado para “{q}”.</li>}
          {hits.map((h, i) => (
            <li key={h.href + h.title} role="option" aria-selected={i === sel}>
              <button onMouseEnter={() => setSel(i)} onClick={() => go(h)} className={`flex w-full items-start gap-3 rounded-lg px-3 py-2.5 text-left ${i === sel ? 'bg-surface-2' : ''}`}>
                <span className="mt-0.5 w-[86px] shrink-0 font-mono text-[10.5px] uppercase tracking-wide text-accent-ink">{h.kind}</span>
                <span className="flex min-w-0 flex-col gap-0.5"><span className="text-[13.5px] text-ink">{h.title}</span><span className="truncate text-[12px] text-ink-3">{h.detail}</span></span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
