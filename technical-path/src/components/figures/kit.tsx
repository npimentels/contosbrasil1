// Moldura e primitivas das figuras ilustradas. Todas as figuras são desenhos vetoriais
// esquemáticos feitos para a plataforma (sem fotos), com vistas, pontos numerados e animação pausável.
import { useEffect, useRef, useState, type ReactNode } from 'react'

export interface Spot { x: number; y: number; t: string; d: string }
export interface FigView { id: string; label: string; body: ReactNode; spots?: Spot[]; note?: string }

export const C = {
  pcb: '#123a2c', pcb2: '#0e2e23', trace: '#1f5a43', chip: '#1a1e24', chip2: '#262c34', metal: '#a7b0ba', metal2: '#d5dbe1',
  gold: '#d6ad52', copper: '#c27b47', plastic: '#2b323b', plastic2: '#3a434e', ink: '#e6edf3', ink2: '#a3afbc', ink3: '#7d8a97',
  accent: '#34d399', accent2: '#10b981', warn: '#f5b971', red: '#ef4444', blue: '#7db7f0', line: '#2a3440', bg: '#0d1218', screen: '#0b1620',
} as const

const prefersReduced = () => typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

export function Fig({ title, vb, views, animated, caption }: { title: string; vb: string; views: FigView[]; animated?: boolean; caption?: string }) {
  const [vi, setVi] = useState(0)
  const [spot, setSpot] = useState<number | null>(null)
  const [paused, setPaused] = useState(prefersReduced)
  const ref = useRef<SVGSVGElement>(null)
  const v = views[vi]
  useEffect(() => {
    const el = ref.current
    if (!el || !el.pauseAnimations) return
    if (paused) el.pauseAnimations()
    else el.unpauseAnimations()
  }, [paused, vi])
  const sp = v.spots ?? []
  const cur = spot !== null ? sp[spot] : null
  return (
    <figure className="not-prose m-0 flex flex-col gap-3 rounded-xl border border-line bg-surface/70 p-3 sm:p-4" aria-label={title}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[12px] font-medium uppercase tracking-[0.07em] text-info">Ilustração · {title}</span>
        {animated && (
          <button onClick={() => setPaused(!paused)} className="min-h-8 rounded-md border border-line-strong px-2.5 text-[12px] text-ink-2 hover:bg-surface-2" aria-pressed={paused}>
            {paused ? '▶ Animar' : '❚❚ Pausar'}
          </button>
        )}
      </div>
      {views.length > 1 && (
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Vistas">
          {views.map((x, i) => (
            <button key={x.id} role="tab" aria-selected={i === vi} onClick={() => { setVi(i); setSpot(null) }}
              className={`min-h-8 rounded-md border px-2.5 text-[12.5px] ${i === vi ? 'border-info bg-info-muted text-info' : 'border-line-strong text-ink-2 hover:bg-surface-2'}`}>{x.label}</button>
          ))}
        </div>
      )}
      <div className="overflow-hidden rounded-lg border border-line bg-bg">
        <svg ref={ref} viewBox={vb} role="img" aria-label={`${title}: ${v.label}`} className={`fig-svg block h-auto w-full ${paused ? 'fig-paused' : ''}`}>
          {v.body}
          {sp.map((s, i) => (
            <g key={i} role="button" tabIndex={0} aria-label={`${i + 1}. ${s.t}`} onClick={() => setSpot(i)} onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSpot(i) } }} className="cursor-pointer outline-none">
              {spot === i && !paused && <circle cx={s.x} cy={s.y} r={11} fill="none" stroke={C.blue} strokeWidth={2} className="fig-ring" />}
              <circle cx={s.x} cy={s.y} r={11} fill={spot === i ? C.blue : '#0b0f14'} stroke={C.blue} strokeWidth={2} />
              <text x={s.x} y={s.y + 4} textAnchor="middle" fontSize={12} fontWeight={700} fill={spot === i ? '#0b0f14' : C.blue}>{i + 1}</text>
            </g>
          ))}
        </svg>
      </div>
      {sp.length > 0 && (
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap gap-1.5">
            {sp.map((s, i) => (
              <button key={i} onClick={() => setSpot(i)} aria-pressed={spot === i}
                className={`min-h-8 rounded-md border px-2 text-[12px] ${spot === i ? 'border-info bg-info-muted text-info' : 'border-line text-ink-2 hover:bg-surface-2'}`}>{i + 1}. {s.t}</button>
            ))}
          </div>
          <p aria-live="polite" className="m-0 min-h-[2.6em] text-[13.5px] leading-relaxed text-ink-2">
            {cur ? <><strong className="text-ink">{cur.t}.</strong> {cur.d}</> : 'Toque nos números para identificar cada parte.'}
          </p>
        </div>
      )}
      {(v.note || caption) && (
        <figcaption className="flex flex-col gap-1 text-[12px] text-ink-3">
          {v.note && <span>{v.note}</span>}
          {caption && <span>{caption}</span>}
        </figcaption>
      )}
    </figure>
  )
}

/** Texto de rótulo dentro do SVG. */
export function T({ x, y, children, s = 12, c = C.ink2, a = 'start', w = 400, mono }: { x: number; y: number; children: ReactNode; s?: number; c?: string; a?: 'start' | 'middle' | 'end'; w?: number; mono?: boolean }) {
  return <text x={x} y={y} fontSize={s} fill={c} textAnchor={a} fontWeight={w} className={mono ? 'mono' : undefined}>{children}</text>
}

/** Repete um elemento em grade. */
export function grid(cols: number, rows: number, f: (c: number, r: number) => ReactNode) {
  const out: ReactNode[] = []
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) out.push(<g key={`${c}-${r}`}>{f(c, r)}</g>)
  return out
}

/** Seta simples (linha com ponta). */
export function Arrow({ x1, y1, x2, y2, c = C.accent, flow, w = 2 }: { x1: number; y1: number; x2: number; y2: number; c?: string; flow?: boolean; w?: number }) {
  const a = Math.atan2(y2 - y1, x2 - x1)
  const h = 8
  const p1 = `${x2 - h * Math.cos(a - 0.45)},${y2 - h * Math.sin(a - 0.45)}`
  const p2 = `${x2 - h * Math.cos(a + 0.45)},${y2 - h * Math.sin(a + 0.45)}`
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2 - 4 * Math.cos(a)} y2={y2 - 4 * Math.sin(a)} stroke={c} strokeWidth={w} className={flow ? 'fig-flow' : undefined} />
      <polygon points={`${x2},${y2} ${p1} ${p2}`} fill={c} />
    </g>
  )
}

/** Pequeno pacote que percorre um caminho (SMIL). */
export function Packet({ path, dur = 3, begin = 0, c = C.accent, r = 5 }: { path: string; dur?: number; begin?: number; c?: string; r?: number }) {
  return (
    <circle r={r} fill={c}>
      <animateMotion dur={`${dur}s`} begin={`${-begin}s`} repeatCount="indefinite" path={path} />
    </circle>
  )
}
