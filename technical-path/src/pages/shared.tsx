import type { LessonStatus, TrackStatus } from '../store/selectors'
import { Badge, Icon } from '../components/ui'

export function LessonStatusBadge({ s }: { s: LessonStatus }) {
  if (s === 'aprovada') return <Badge tone="accent"><Icon name="check" size={11} /> Aprovada</Badge>
  if (s === 'em-andamento') return <Badge tone="info">Em andamento</Badge>
  if (s === 'bloqueada') return <Badge tone="muted"><Icon name="lock" size={11} /> Bloqueada</Badge>
  return <Badge tone="neutral">Disponível</Badge>
}

export function TrackStatusBadge({ s }: { s: TrackStatus }) {
  if (s === 'concluida') return <Badge tone="accent"><Icon name="check" size={11} /> Concluída</Badge>
  if (s === 'em-curso') return <Badge tone="info">Em curso</Badge>
  if (s === 'liberada') return <Badge tone="neutral">Liberada</Badge>
  if (s === 'bloqueada') return <Badge tone="muted"><Icon name="lock" size={11} /> Bloqueada</Badge>
  return <Badge tone="muted">Em produção</Badge>
}

export function FavButton({ on, onClick, label }: { on: boolean; onClick: () => void; label: string }) {
  return (
    <button onClick={onClick} aria-pressed={on} aria-label={on ? `Remover ${label} dos favoritos` : `Adicionar ${label} aos favoritos`}
      className={`inline-flex min-h-9 items-center gap-1.5 rounded-lg border px-3 text-[13px] ${on ? 'border-warn-line text-warn' : 'border-line-strong text-ink-2 hover:bg-surface-2'}`}>
      <svg width="14" height="14" viewBox="0 0 24 24" fill={on ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true"><path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.1 5.9-.9z" /></svg>
      {on ? 'Favorito' : 'Favoritar'}
    </button>
  )
}

export function NotFound({ what }: { what: string }) {
  return (
    <div className="flex flex-col gap-3 pt-10">
      <h1 className="m-0 text-[22px] font-semibold">Não encontramos este conteúdo</h1>
      <p className="m-0 text-[14px] text-ink-2">{what}: o endereço pode estar incorreto ou o item ainda não foi publicado.</p>
      <a href="#/" className="text-[14px] text-accent-ink underline">Voltar ao dashboard</a>
    </div>
  )
}
