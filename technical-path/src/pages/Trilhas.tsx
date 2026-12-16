import { useMemo, useState } from 'react'
import { ALL_LESSONS, getTrack, TRACKS } from '../content/trilhas'
import type { Question, Track } from '../content/types'
import { AssessmentForm, ResultView } from '../components/Quiz'
import { Badge, Button, Card, Empty, Icon, LinkButton, PageHeader, Progress, fmtDate } from '../components/ui'
import { actions, useAppState } from '../store/store'
import { examState, LABS, lessonStatus, trackProgress, trackStatus, trackUnlocked } from '../store/selectors'
import { drawQuestions, type AnswerValue, type GradeResult } from '../engines/assessment'
import { LessonStatusBadge, NotFound, TrackStatusBadge } from './shared'

export function TrilhasPage() {
  const s = useAppState()
  return (
    <>
      <PageHeader title="Trilhas">Dez trilhas em ordem de pré-requisito. Uma trilha só libera depois da aprovação na prova das trilhas anteriores. Trilhas “em produção” têm o programa definido e serão publicadas nas próximas fases.</PageHeader>
      <div className="grid gap-3 md:grid-cols-2">
        {TRACKS.map((t) => <TrackCard key={t.id} t={t} s={s} />)}
      </div>
    </>
  )
}

function TrackCard({ t, s }: { t: Track; s: ReturnType<typeof useAppState> }) {
  const st = trackStatus(s, t)
  const p = trackProgress(s, t)
  const body = (
    <>
      <div className="flex items-start justify-between gap-3">
        <span className="font-mono text-[12px] text-ink-3">Trilha {t.number}</span>
        <TrackStatusBadge s={st} />
      </div>
      <span className="text-[15px] font-semibold text-ink">{t.title}</span>
      <span className="text-[13px] leading-relaxed text-ink-2">{t.description}</span>
      {t.planned ? (
        <span className="text-[12px] text-ink-3">{t.modules.length} módulos planejados{t.prerequisites.length ? ` · requer ${t.prerequisites.map((x) => getTrack(x)!.number).join(', ')}` : ''}</span>
      ) : (
        <div className="mt-auto flex flex-col gap-1.5">
          <div className="flex justify-between text-[12px] text-ink-3"><span>{p.done}/{p.total} aulas publicadas aprovadas</span><span>{t.lessons.length}/{t.modules.length} módulos publicados</span></div>
          <Progress value={p.pct} label={`Progresso da trilha ${t.number}`} />
        </div>
      )}
    </>
  )
  const cls = 'flex h-full flex-col gap-2 rounded-xl border border-line bg-surface p-5'
  return t.planned ? <div className={`${cls} opacity-70`}>{body}</div> : <a href={`#/trilha/${t.id}`} className={`${cls} transition-colors hover:border-line-strong`}>{body}</a>
}

export function TrilhaPage({ id }: { id: string }) {
  const s = useAppState()
  const t = getTrack(id)
  if (!t) return <NotFound what="Trilha" />
  const unlocked = trackUnlocked(s, t)
  const ex = examState(s, t, Date.now())
  const e = s.exams[t.id]
  return (
    <>
      <PageHeader back={{ href: '#/trilhas', label: 'Trilhas' }} eyebrow={`Trilha ${t.number}`} title={t.title}>{t.description}</PageHeader>
      {!unlocked && !t.planned && <Empty icon="lock" title="Trilha bloqueada">Requer aprovação na prova de: {t.prerequisites.map((p) => `Trilha ${getTrack(p)!.number} — ${getTrack(p)!.title}`).join('; ')}.</Empty>}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <Card className="flex flex-col gap-1 p-2">
          {t.modules.map((m) => {
            const l = t.lessons.find((x) => x.module === m.n)
            const st = l ? lessonStatus(s, l) : null
            const inner = (
              <>
                <span className="w-7 font-mono text-[12px] text-ink-3">{String(m.n).padStart(2, '0')}</span>
                <span className="flex flex-1 flex-col gap-0.5">
                  <span className={`text-[14px] ${l ? 'text-ink' : 'text-ink-3'}`}>{l ? l.title : m.title}</span>
                  <span className="text-[12px] text-ink-3">{l ? `~${l.durationMin} min · ${l.drawCount} questões na avaliação` : `Em produção · ${t.plannedPhase ?? 'próximas fases'}`}</span>
                </span>
                {st ? <LessonStatusBadge s={st} /> : <Badge tone="muted">Em produção</Badge>}
              </>
            )
            return l && st !== 'bloqueada'
              ? <a key={m.n} href={`#/aula/${l.id}`} className="flex items-center gap-3 rounded-lg px-3 py-3 hover:bg-surface-2">{inner}</a>
              : <div key={m.n} className="flex items-center gap-3 rounded-lg px-3 py-3">{inner}</div>
          })}
        </Card>
        <div className="flex flex-col gap-4">
          <Card className="flex flex-col gap-3">
            <span className="flex items-center gap-2 text-[14px] font-semibold"><Icon name="aval" size={16} className="text-ink-3" /> Prova da trilha</span>
            {t.exam ? (
              <>
                <span className="text-[13px] leading-relaxed text-ink-2">{t.exam.drawCount} questões de todas as aulas · aprovação com {t.exam.passPct}% e nenhuma crítica errada · intervalo de 24 h após reprovação.</span>
                {e?.passedAt ? (
                  <>
                    <span className="text-[13px] text-accent-ink">Aprovado em {fmtDate(e.passedAt)} · {e.best}%</span>
                    <LinkButton variant="primary" href={`#/certificado/${t.id}`}><Icon name="cert" size={15} /> Ver certificado interno</LinkButton>
                  </>
                ) : ex.available ? (
                  <LinkButton variant="primary" href={`#/prova/${t.id}`}>Iniciar prova</LinkButton>
                ) : (
                  <div className="flex flex-col gap-1.5 text-[13px] text-ink-2"><span className="font-medium text-ink">Requisitos:</span>{ex.reasons.map((r) => <span key={r} className="flex gap-2"><Icon name="lock" size={13} className="mt-0.5 text-ink-3" />{r}</span>)}</div>
                )}
                {e && !e.passedAt && <span className="text-[12px] text-ink-3">{e.attempts} tentativa(s) · melhor nota {e.best}%</span>}
              </>
            ) : <span className="text-[13px] text-ink-2">{ex.reasons[0]}</span>}
          </Card>
          {t.exam && t.exam.requiredLabs.length > 0 && (
            <Card className="flex flex-col gap-2">
              <span className="text-[13px] font-semibold">Parte prática exigida</span>
              {t.exam.requiredLabs.map((lid) => {
                const lab = LABS.find((x) => x.id === lid)!
                return <a key={lid} href={`#/lab/${lid}`} className="flex items-center justify-between gap-2 text-[13px] text-ink-2 hover:text-ink">{lab.title}{s.labs[lid]?.passedAt ? <Badge tone="accent">Aprovado</Badge> : <Badge tone="muted">Pendente</Badge>}</a>
              })}
            </Card>
          )}
        </div>
      </div>
    </>
  )
}

export function AulasPage() {
  const s = useAppState()
  const [q, setQ] = useState('')
  const [onlyFav, setOnlyFav] = useState(false)
  const list = ALL_LESSONS.filter((l) => (!onlyFav || s.favorites.includes(`lesson:${l.id}`)) && (!q.trim() || `${l.title} ${l.summary}`.toLowerCase().includes(q.trim().toLowerCase())))
  return (
    <>
      <PageHeader title="Aulas">Todas as aulas publicadas. As aulas seguem a ordem da trilha: cada uma libera a seguinte quando você é aprovado.</PageHeader>
      <div className="flex flex-wrap items-center gap-2">
        <input aria-label="Filtrar aulas" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filtrar por título ou assunto" className="h-10 w-full max-w-xs rounded-lg border border-line-strong bg-surface px-3 text-[13.5px] text-ink outline-none placeholder:text-ink-3 focus:border-accent" />
        <button aria-pressed={onlyFav} onClick={() => setOnlyFav(!onlyFav)} className={`min-h-10 rounded-lg border px-3 text-[13px] ${onlyFav ? 'border-warn-line text-warn' : 'border-line-strong text-ink-2'}`}>Só favoritas</button>
      </div>
      {TRACKS.filter((t) => t.lessons.length).map((t) => {
        const ls = list.filter((l) => l.trackId === t.id)
        if (!ls.length) return null
        return (
          <section key={t.id} className="flex flex-col gap-2">
            <h2 className="m-0 text-[14px] font-semibold text-ink-2">Trilha {t.number} · {t.title}</h2>
            <Card className="flex flex-col p-2">
              {ls.map((l) => {
                const st = lessonStatus(s, l)
                const inner = (
                  <>
                    <span className="flex flex-1 flex-col gap-0.5"><span className="text-[14px] text-ink">{l.title}</span><span className="text-[12px] text-ink-3">{l.summary}</span></span>
                    {s.favorites.includes(`lesson:${l.id}`) && <Icon name="star" size={14} className="text-warn" />}
                    <LessonStatusBadge s={st} />
                  </>
                )
                return st === 'bloqueada' ? <div key={l.id} className="flex items-center gap-3 rounded-lg px-3 py-3 opacity-70">{inner}</div> : <a key={l.id} href={`#/aula/${l.id}`} className="flex items-center gap-3 rounded-lg px-3 py-3 hover:bg-surface-2">{inner}</a>
              })}
            </Card>
          </section>
        )
      })}
      {list.length === 0 && <Empty title="Nenhuma aula encontrada">Ajuste o filtro.</Empty>}
    </>
  )
}

// ---------------------------------------------------------------- prova e certificado

export function ProvaPage({ id }: { id: string }) {
  const s = useAppState()
  const t = getTrack(id)
  const [seed, setSeed] = useState(() => Date.now() >>> 0)
  const bank = useMemo<Question[]>(() => (t?.exam ? [...t.lessons.flatMap((l) => l.bank), ...t.exam.extraBank] : []), [t])
  const questions = useMemo(() => (t?.exam ? drawQuestions(bank, t.exam.drawCount, seed) : []), [bank, t, seed])
  const [res, setRes] = useState<{ answers: Record<string, AnswerValue>; result: GradeResult; ok: boolean } | null>(null)
  const [started, setStarted] = useState(false)
  if (!t || !t.exam) return <NotFound what="Prova" />
  const ex = examState(s, t, Date.now())
  const passedBefore = !!s.exams[t.id]?.passedAt
  return (
    <>
      <PageHeader back={{ href: `#/trilha/${t.id}`, label: `Trilha ${t.number}` }} eyebrow={`Prova · Trilha ${t.number}`} title={t.title}>
        {t.exam.drawCount} questões sorteadas de um banco de {bank.length} · aprovação com {t.exam.passPct}% e nenhuma questão crítica errada · após reprovação, nova tentativa em 24 h.
      </PageHeader>
      {res ? (
        <>
          <ResultView questions={questions} answers={res.answers} result={res.result} ok={res.ok} passPct={t.exam.passPct} />
          <div className="flex gap-2">
            {res.ok ? <LinkButton variant="primary" href={`#/certificado/${t.id}`}><Icon name="cert" size={15} /> Ver certificado interno</LinkButton> : <LinkButton variant="primary" href="#/avaliacoes">Treinar com questões aleatórias</LinkButton>}
            <LinkButton href={`#/trilha/${t.id}`}>Voltar à trilha</LinkButton>
          </div>
        </>
      ) : !ex.available && !passedBefore ? (
        <Empty icon="lock" title="Prova ainda não liberada">{ex.reasons.map((r) => <div key={r}>{r}</div>)}</Empty>
      ) : !started ? (
        <Card className="flex flex-col gap-3">
          <span className="text-[14px] text-ink-2">{passedBefore ? 'Você já foi aprovado. Refazer serve como treino e não reduz sua nota.' : 'Reserve cerca de 30 minutos sem interrupção. As respostas só são corrigidas no envio.'}</span>
          <Button variant="primary" className="w-fit" onClick={() => { setSeed(Date.now() >>> 0); setStarted(true) }}>Começar prova</Button>
        </Card>
      ) : (
        <AssessmentForm questions={questions} seed={seed} submitLabel="Enviar prova" onSubmit={(answers) => {
          const r = actions.submitExam(t.id, questions, answers)
          setRes({ answers, result: r.result, ok: r.passed })
          window.scrollTo({ top: 0 })
        }} />
      )}
    </>
  )
}

export function CertificadoPage({ id }: { id: string }) {
  const s = useAppState()
  const t = getTrack(id)
  const e = t ? s.exams[t.id] : undefined
  if (!t) return <NotFound what="Trilha" />
  if (!e?.passedAt) return <><PageHeader back={{ href: `#/trilha/${t.id}`, label: `Trilha ${t.number}` }} title="Certificado interno" /><Empty icon="lock" title="Certificado indisponível">Disponível após a aprovação na prova da trilha.</Empty></>
  const labs = (t.exam?.requiredLabs ?? []).map((l) => LABS.find((x) => x.id === l)!.title)
  return (
    <>
      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <a href={`#/trilha/${t.id}`} className="inline-flex items-center gap-1.5 text-[13px] text-ink-3 hover:text-ink"><Icon name="back" size={14} /> Trilha {t.number}</a>
        <Button onClick={() => window.print()}><Icon name="download" size={15} /> Imprimir ou salvar em PDF</Button>
      </div>
      <div className="certificate mx-auto flex w-full max-w-[820px] flex-col gap-6 rounded-2xl border border-accent-line bg-surface p-8 sm:p-12">
        <div className="flex items-center gap-3">
          <svg width="30" height="30" viewBox="0 0 26 26" aria-hidden="true"><rect x="1" y="1" width="24" height="24" rx="7" fill="none" stroke="#34D399" strokeWidth="1.6" /><path d="M8 17 L13 9 L18 17" fill="none" stroke="#34D399" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
          <span className="text-[13px] uppercase tracking-[0.12em] text-ink-3">Technical Path · IT Support Academy</span>
        </div>
        <div className="flex flex-col gap-2">
          <span className="text-[13px] uppercase tracking-[0.1em] text-accent-ink">Certificado interno de conclusão</span>
          <h1 className="m-0 text-[30px] font-semibold tracking-[-0.02em]">{s.profile.name || 'Estudante'}</h1>
          <p className="m-0 max-w-[60ch] text-[15px] leading-relaxed text-ink-2">
            concluiu a <strong className="text-ink">Trilha {t.number} — {t.title}</strong>, com aprovação nas {t.lessons.length} aulas, {labs.length ? <>no laboratório prático ({labs.join(', ')}) </> : null}e na prova da trilha, com nota <strong className="text-ink">{e.best}%</strong>.
          </p>
        </div>
        <div className="grid gap-4 border-t border-line pt-5 text-[13px] sm:grid-cols-3">
          <div><span className="block text-ink-3">Data da aprovação</span>{fmtDate(e.passedAt)}</div>
          <div><span className="block text-ink-3">Carga estimada</span>{(t.lessons.reduce((a, l) => a + l.durationMin, 0) / 60).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} h de aulas + prática</div>
          <div><span className="block text-ink-3">Código de registro</span><span className="font-mono">{t.id.toUpperCase()}-{e.passedAt.toString(36).toUpperCase()}</span></div>
        </div>
        <p className="m-0 text-[12px] leading-relaxed text-ink-3">Documento de acompanhamento pessoal de estudos, gerado localmente. Não é certificação profissional nem diploma, e não substitui certificações oficiais (como CompTIA A+, Microsoft ou Cisco) ou cursos regulamentados.</p>
      </div>
    </>
  )
}
