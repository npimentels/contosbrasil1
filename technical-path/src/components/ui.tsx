import type { ReactNode, ButtonHTMLAttributes } from 'react'

// ---------- ícones (traço, 1.6px, herdam a cor) ----------
const paths: Record<string, ReactNode> = {
  dashboard: <><rect x="3" y="3" width="7" height="9" rx="1.5" /><rect x="14" y="3" width="7" height="5" rx="1.5" /><rect x="14" y="12" width="7" height="9" rx="1.5" /><rect x="3" y="16" width="7" height="5" rx="1.5" /></>,
  trilhas: <><path d="M4 19V5M4 5l6 3 6-3 4 2v12l-4-2-6 3-6-3" /></>,
  aulas: <><path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5z" /><path d="M20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5a1.5 1.5 0 0 0 1.5-1.5z" /></>,
  lab: <><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3" /><path d="M7.5 15h9" /></>,
  sim: <><path d="M4 5h16v11H8l-4 4z" /><path d="M8 9h8M8 12h5" /></>,
  aval: <><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M9 8h6M9 12h6M9 16h3" /></>,
  conquista: <><circle cx="12" cy="9" r="5" /><path d="M8.5 13 7 21l5-3 5 3-1.5-8" /></>,
  biblioteca: <><path d="M4 4h4v16H4zM10 4h4v16h-4z" /><path d="m16 5 3.5-1 2.5 15.5-3.5 1z" /></>,
  revisao: <><path d="M4 12a8 8 0 1 0 2.4-5.7" /><path d="M4 4v4h4" /></>,
  perfil: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
  busca: <><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4.5 4.5" /></>,
  lock: <><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></>,
  check: <><path d="m5 12.5 4.5 4.5L19 7.5" /></>,
  x: <><path d="M6 6l12 12M18 6 6 18" /></>,
  arrow: <><path d="M5 12h14M13 6l6 6-6 6" /></>,
  back: <><path d="M19 12H5M11 6l-6 6 6 6" /></>,
  star: <><path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.1 5.9-.9z" /></>,
  note: <><path d="M5 4h10l4 4v12H5z" /><path d="M14 4v5h5M8 13h8M8 17h5" /></>,
  menu: <><path d="M4 7h16M4 12h16M4 17h16" /></>,
  warn: <><path d="M12 4 2.5 20h19z" /><path d="M12 10v4M12 17v.01" /></>,
  info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v6M12 7.5v.01" /></>,
  tip: <><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  cert: <><rect x="3" y="4" width="18" height="13" rx="2" /><path d="M7 9h10M7 12h6" /><circle cx="16.5" cy="17.5" r="2.5" /></>,
  download: <><path d="M12 4v11M7 10l5 5 5-5M5 20h14" /></>,
  upload: <><path d="M12 20V9M7 14l5-5 5 5M5 4h14" /></>,
}

export type IconName = keyof typeof paths

export function Icon({ name, size = 16, className = '' }: { name: IconName | string; size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`shrink-0 ${className}`}>
      {paths[name]}
    </svg>
  )
}

// ---------- componentes ----------

type Variant = 'primary' | 'secondary' | 'ghost'
export function Button({ variant = 'secondary', className = '', ...p }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  const v = {
    primary: 'bg-accent text-on-accent font-semibold hover:bg-[#13c98d] disabled:bg-line-strong disabled:text-ink-3',
    secondary: 'border border-line-strong text-ink hover:bg-surface-2 disabled:text-ink-3 disabled:hover:bg-transparent',
    ghost: 'text-ink-2 hover:text-ink hover:bg-surface-2',
  }[variant]
  return <button {...p} className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-lg px-4 py-2 text-[13.5px] transition-colors ${v} ${className}`} />
}

export function LinkButton({ href, variant = 'secondary', children, className = '' }: { href: string; variant?: Variant; children: ReactNode; className?: string }) {
  const v = {
    primary: 'bg-accent text-on-accent font-semibold hover:bg-[#13c98d]',
    secondary: 'border border-line-strong text-ink hover:bg-surface-2',
    ghost: 'text-ink-2 hover:text-ink hover:bg-surface-2',
  }[variant]
  return <a href={href} className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-lg px-4 py-2 text-[13.5px] transition-colors ${v} ${className}`}>{children}</a>
}

export function Card({ children, className = '', as: As = 'div' }: { children: ReactNode; className?: string; as?: 'div' | 'section' | 'article' }) {
  return <As className={`rounded-xl border border-line bg-surface p-5 ${className}`}>{children}</As>
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <span className="text-[11.5px] font-medium uppercase tracking-[0.07em] text-ink-3">{children}</span>
}

export type Tone = 'accent' | 'warn' | 'neutral' | 'muted' | 'info'
export function Badge({ tone = 'neutral', children }: { tone?: Tone; children: ReactNode }) {
  const t = {
    accent: 'bg-accent-muted text-accent-ink',
    warn: 'bg-warn-muted text-warn',
    neutral: 'bg-surface-2 text-ink-2',
    muted: 'border border-line text-ink-3',
    info: 'bg-info-muted text-info',
  }[tone]
  return <span className={`inline-flex items-center gap-1 whitespace-nowrap rounded px-1.5 py-0.5 text-[11px] font-medium ${t}`}>{children}</span>
}

export function Progress({ value, tone = 'accent', label }: { value: number; tone?: 'accent' | 'warn' | 'muted'; label: string }) {
  const c = { accent: 'bg-accent', warn: 'bg-[#d9904a]', muted: 'bg-[#5b8a78]' }[tone]
  const v = Math.max(0, Math.min(100, value))
  return (
    <div role="progressbar" aria-label={label} aria-valuenow={Math.round(v)} aria-valuemin={0} aria-valuemax={100} className="h-1.5 overflow-hidden rounded-full bg-line">
      {v > 0 && <div className={`bar-grow h-full rounded-full ${c}`} style={{ width: `${v}%` }} />}
    </div>
  )
}

export function PageHeader({ eyebrow, title, children, back }: { eyebrow?: ReactNode; title: ReactNode; children?: ReactNode; back?: { href: string; label: string } }) {
  return (
    <header className="flex flex-col gap-2">
      {back && (
        <a href={back.href} className="inline-flex w-fit items-center gap-1.5 text-[13px] text-ink-3 hover:text-ink">
          <Icon name="back" size={14} /> {back.label}
        </a>
      )}
      {eyebrow && <span className="font-mono text-[12px] text-ink-3">{eyebrow}</span>}
      <h1 className="m-0 text-[24px] font-semibold tracking-[-0.02em]">{title}</h1>
      {children && <div className="max-w-[72ch] text-[14px] leading-relaxed text-ink-2">{children}</div>}
    </header>
  )
}

export function Empty({ icon = 'info', title, children }: { icon?: string; title: string; children?: ReactNode }) {
  return (
    <div className="flex flex-col items-start gap-2 rounded-xl border border-dashed border-line-strong p-6 text-ink-2">
      <Icon name={icon} size={18} className="text-ink-3" />
      <span className="text-[14px] font-medium text-ink">{title}</span>
      {children && <div className="text-[13px] leading-relaxed">{children}</div>}
    </div>
  )
}

export function Stat({ value, label }: { value: ReactNode; label: string }) {
  return (
    <div className="flex flex-col gap-0.5">
      <span className="font-mono text-[18px] text-ink">{value}</span>
      <span className="text-[11.5px] text-ink-3">{label}</span>
    </div>
  )
}

export const LEVEL_LABEL = { basico: 'Básico', intermediario: 'Intermediário', avancado: 'Avançado' } as const

export function fmtDate(t: number) {
  return new Date(t).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' })
}
export function fmtDateTime(t: number) {
  return new Date(t).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })
}
