import { useState } from 'react'
import { TRACKS, getTrack } from '../content/trilhas'
import { competencyName, COMPETENCIES } from '../content/competencias'
import { Badge, Button, Card, Eyebrow, Icon, LinkButton, Progress, Stat } from '../components/ui'
import { actions, useAppState } from '../store/store'
import { dueCards, lastLesson, levelInfo, masteryAll, recommendations, trackProgress, trackStatus } from '../store/selectors'
import { dayKey } from '../store/state'
import { TrackStatusBadge } from './shared'

const REC_ICON = { revisao: 'revisao', recuperacao: 'warn', aula: 'aulas', prova: 'aval', lab: 'lab', simulacao: 'sim', competencia: 'tip' } as const

export function Dashboard() {
  const s = useAppState()
  const now = Date.now()
  const lvl = levelInfo(s, now)
  const recs = recommendations(s, now).slice(0, 4)
  const last = lastLesson(s)
  const due = dueCards(s, now).length
  const mastery = masteryAll(s, now)
  const evaluated = mastery.filter((m) => m.state !== 'nao-avaliado')
  const essential = COMPETENCIES.filter((c) => c.relevance === 'E')
  const essentialDone = mastery.filter((m) => m.state === 'dominado' && essential.some((c) => c.id === m.competency)).length
  const metCount = lvl.nextCriteria.filter((c) => c.met).length
  const hour = new Date(now).getHours()
  const greet = hour < 12 ? 'Bom dia' : hour < 18 ? 'Boa tarde' : 'Boa noite'

  return (
    <>
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <span className="text-[13px] text-ink-3">{new Date(now).toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}</span>
          <h1 className="m-0 text-[26px] font-semibold tracking-[-0.02em]">{greet}{s.profile.name ? `, ${s.profile.name.split(' ')[0]}` : ''}.</h1>
        </div>
        {last && <LinkButton variant="primary" href={`#/aula/${last.id}`}>Continuar: {last.title} <Icon name="arrow" size={14} /></LinkButton>}
      </header>

      {!s.profile.name && <Onboarding />}

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="flex flex-col gap-4 lg:col-span-2">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex flex-col gap-1">
              <Eyebrow>Nível {lvl.level.n} de 8</Eyebrow>
              <span className="text-[20px] font-semibold tracking-[-0.01em]">{lvl.level.title}</span>
            </div>
            <div className="flex gap-8">
              <Stat value={lvl.xp.toLocaleString('pt-BR')} label="XP total" />
              <Stat value={`${essentialDone}/${essential.length}`} label="essenciais dominadas" />
              <Stat value={due} label="cartões para revisar" />
            </div>
          </div>
          {lvl.next && (
            <div className="flex flex-col gap-2 border-t border-line pt-4">
              <span className="flex justify-between text-[13px]"><span className="text-ink-2">Próximo marco: <strong className="text-ink">Nível {lvl.next.n} · {lvl.next.title}</strong></span><span className="font-mono text-ink-3">{metCount}/{lvl.nextCriteria.length}</span></span>
              <Progress value={lvl.nextCriteria.length ? (metCount / lvl.nextCriteria.length) * 100 : 0} label="Critérios do próximo nível" />
              <ul className="m-0 flex flex-col gap-1 p-0">
                {lvl.nextCriteria.map((c) => <li key={c.label} className={`flex list-none gap-2 text-[12.5px] ${c.met ? 'text-accent-ink' : 'text-ink-2'}`}><Icon name={c.met ? 'check' : 'lock'} size={13} className="mt-0.5" />{c.label}</li>)}
              </ul>
            </div>
          )}
        </Card>
        <Card className="flex flex-col gap-3">
          <Eyebrow>XP nos últimos 14 dias</Eyebrow>
          <XpChart />
        </Card>
      </div>

      <section className="flex flex-col gap-3">
        <h2 className="m-0 text-[15px] font-semibold">Recomendado agora</h2>
        <div className="grid gap-3 md:grid-cols-2">
          {recs.map((r) => (
            <a key={r.title} href={r.href} className="flex gap-3 rounded-xl border border-line bg-surface p-4 transition-colors hover:border-line-strong">
              <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${r.kind === 'recuperacao' ? 'bg-warn-muted text-warn' : 'bg-accent-muted text-accent-ink'}`}><Icon name={REC_ICON[r.kind]} size={17} /></span>
              <span className="flex min-w-0 flex-col gap-0.5"><span className="text-[14px] font-medium text-ink">{r.title}</span><span className="text-[12.5px] leading-relaxed text-ink-3">{r.detail}</span></span>
            </a>
          ))}
        </div>
        <span className="text-[12px] text-ink-3">Prioridade das recomendações: recuperação, revisão vencida, competência fraca, próxima aula ou prova, laboratório e simulação.</span>
      </section>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <section className="flex flex-col gap-3">
          <div className="flex items-center justify-between"><h2 className="m-0 text-[15px] font-semibold">Trilhas</h2><a href="#/trilhas" className="text-[13px] text-ink-3 hover:text-ink">Ver todas</a></div>
          <Card className="flex flex-col gap-0.5 p-2">
            {TRACKS.map((t) => {
              const st = trackStatus(s, t)
              const p = trackProgress(s, t)
              const inner = (
                <>
                  <span className="w-6 font-mono text-[12px] text-ink-3">{t.number}</span>
                  <span className="flex min-w-0 flex-1 flex-col gap-1">
                    <span className={`truncate text-[13.5px] ${t.planned ? 'text-ink-3' : 'text-ink'}`}>{t.title}</span>
                    {!t.planned && <Progress value={p.pct} label={`Progresso da trilha ${t.number}`} />}
                  </span>
                  <span className="flex w-[96px] justify-end"><TrackStatusBadge s={st} /></span>
                </>
              )
              return t.planned ? <div key={t.id} className="flex items-center gap-3 rounded-lg px-3 py-2">{inner}</div> : <a key={t.id} href={`#/trilha/${t.id}`} className="flex items-center gap-3 rounded-lg px-3 py-2.5 hover:bg-surface-2">{inner}</a>
            })}
          </Card>
        </section>
        <section className="flex flex-col gap-3">
          <div className="flex items-center justify-between"><h2 className="m-0 text-[15px] font-semibold">Domínio de competências</h2><a href="#/perfil" className="text-[13px] text-ink-3 hover:text-ink">Detalhes</a></div>
          <Card className="flex flex-col gap-3">
            {evaluated.length === 0 ? <span className="text-[13px] leading-relaxed text-ink-3">Nenhuma competência avaliada ainda. Exercícios, avaliações, laboratórios e simulações geram evidências de domínio.</span> : (
              evaluated.sort((a, b) => a.score - b.score).slice(0, 7).map((m) => (
                <div key={m.competency} className="flex flex-col gap-1">
                  <span className="flex justify-between gap-2 text-[12.5px]"><span className="truncate text-ink-2">{competencyName(m.competency)}</span><span className="font-mono text-ink-3">{m.score}%</span></span>
                  <Progress value={m.score} tone={m.state === 'dominado' ? 'accent' : m.state === 'consolidando' ? 'muted' : 'warn'} label={competencyName(m.competency)} />
                </div>
              ))
            )}
            <span className="flex flex-wrap gap-2 border-t border-line pt-3 text-[11.5px] text-ink-3">
              <Badge tone="accent">≥ 80% dominado</Badge><Badge tone="info">60–79% consolidando</Badge><Badge tone="warn">&lt; 60% revisar</Badge>
            </span>
          </Card>
        </section>
      </div>
    </>
  )
}

function Onboarding() {
  const [name, setName] = useState('')
  return (
    <Card className="flex flex-col gap-3 border-accent-line">
      <span className="text-[15px] font-semibold">Bem-vindo ao Technical Path</span>
      <span className="text-[13.5px] leading-relaxed text-ink-2">
        Plataforma de estudo para Suporte Técnico, Help Desk e Service Desk N1, com evolução para N2. Você avança por aprovação, não por cliques: cada aula tem exercícios e avaliação, e cada trilha tem prova. O progresso fica salvo neste navegador. Exporte um backup em Perfil.
      </span>
      <form className="flex flex-wrap gap-2" onSubmit={(e) => { e.preventDefault(); if (name.trim()) actions.setName(name) }}>
        <label htmlFor="ob-name" className="sr-only">Seu nome</label>
        <input id="ob-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Seu nome (usado nos certificados internos)" maxLength={60} className="h-10 w-full max-w-sm rounded-lg border border-line-strong bg-bg px-3 text-[14px] text-ink outline-none placeholder:text-ink-3 focus:border-accent" />
        <Button variant="primary" type="submit" disabled={!name.trim()}>Começar</Button>
      </form>
      <a href={`#/aula/${getTrack('t01')!.lessons[0].id}`} className="text-[13px] text-ink-3 hover:text-ink">Ou comece direto pela primeira aula →</a>
    </Card>
  )
}

function XpChart() {
  const s = useAppState()
  const now = Date.now()
  const days = Array.from({ length: 14 }, (_, i) => {
    const d = new Date(now - (13 - i) * 86_400_000)
    return { key: dayKey(d.getTime()), label: d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' }), xp: 0 }
  })
  for (const e of Object.values(s.xp)) {
    const day = days.find((d) => d.key === dayKey(e.at))
    if (day) day.xp += e.xp
  }
  const max = Math.max(...days.map((d) => d.xp), 1)
  const total = days.reduce((a, d) => a + d.xp, 0)
  return (
    <div className="flex flex-1 flex-col gap-2">
      <div className="flex h-28 items-end gap-1" role="img" aria-label={`XP por dia nos últimos 14 dias, total ${total}`}>
        {days.map((d) => (
          <div key={d.key} className="flex h-full flex-1 flex-col justify-end" title={`${d.label}: ${d.xp} XP`}>
            <div className={`w-full rounded-t-[3px] ${d.xp ? 'bg-accent' : 'bg-line'}`} style={{ height: d.xp ? `${Math.max(6, (d.xp / max) * 100)}%` : '3px' }} />
          </div>
        ))}
      </div>
      <div className="flex justify-between font-mono text-[10.5px] text-ink-3"><span>{days[0].label}</span><span>hoje</span></div>
      <span className="text-[12.5px] text-ink-2"><strong className="font-mono text-ink">{total.toLocaleString('pt-BR')}</strong> XP no período · máximo diário {max === 1 && total === 0 ? 0 : max}</span>
    </div>
  )
}
