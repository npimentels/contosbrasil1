import { useEffect, useMemo, useRef, useState } from 'react'
import { getLesson, getTrack } from '../content/trilhas'
import { SECTION_KEYS, SECTION_TITLES, type SectionKey } from '../content/types'
import { competencyName } from '../content/competencias'
import { Blocks } from '../components/blocks'
import { AssessmentForm, PracticeSet, ResultView } from '../components/Quiz'
import { Badge, Button, Card, Empty, Icon, LinkButton, PageHeader, Progress, fmtDate } from '../components/ui'
import { actions, useAppState } from '../store/store'
import { lessonPassed, lessonStatus, lessonUnlocked } from '../store/selectors'
import { drawQuestions, PASS_RULES, type AnswerValue, type GradeResult } from '../engines/assessment'
import type { Question } from '../content/types'
import { FavButton, LessonStatusBadge, NotFound } from './shared'

function assessmentBlockers(lessonId: string, s: ReturnType<typeof useAppState>) {
  const l = getLesson(lessonId)!
  const lp = s.lessons[lessonId]
  const reasons: string[] = []
  const missing = l.practice.filter((q) => !lp?.practiceDone.includes(q.id)).length
  if (missing) reasons.push(`Responder os exercícios de fixação (faltam ${missing}).`)
  if (lp?.recovery) {
    const pend = lp.recovery.sections.filter((k) => !lp.recovery!.reviewed.includes(k)).length
    if (pend) reasons.push(`Cumprir o plano de recuperação (${pend} seção(ões) para revisar).`)
  }
  return reasons
}

export function AulaPage({ id, section }: { id: string; section?: string }) {
  const s = useAppState()
  const l = getLesson(id)
  useEffect(() => {
    if (l && lessonUnlocked(s, l)) actions.visitLesson(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])
  useEffect(() => {
    if (section) setTimeout(() => document.getElementById(`sec-${section}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 60)
  }, [section, id])
  if (!l) return <NotFound what="Aula" />
  const t = getTrack(l.trackId)!
  const idx = t.lessons.indexOf(l)
  if (!lessonUnlocked(s, l)) {
    return (
      <>
        <PageHeader back={{ href: `#/trilha/${t.id}`, label: `Trilha ${t.number}` }} eyebrow={`Trilha ${t.number} · Módulo ${l.module}`} title={l.title} />
        <Empty icon="lock" title="Aula bloqueada">
          {idx > 0 ? <>Seja aprovado na aula anterior, <a className="text-accent-ink underline" href={`#/aula/${t.lessons[idx - 1].id}`}>{t.lessons[idx - 1].title}</a>, para liberar esta.</> : <>Conclua a prova das trilhas pré-requisito: {t.prerequisites.map((p) => `Trilha ${getTrack(p)!.number}`).join(', ')}.</>}
        </Empty>
      </>
    )
  }
  const lp = s.lessons[id]
  const seen = lp?.sectionsSeen ?? []
  const blockers = assessmentBlockers(id, s)
  const next = t.lessons[idx + 1]
  const fav = s.favorites.includes(`lesson:${id}`)
  const toc: { key: string; title: string }[] = [...SECTION_KEYS.map((k) => ({ key: k, title: SECTION_TITLES[k] })), { key: 'fixacao', title: SECTION_TITLES.fixacao }, { key: 'avaliacao', title: SECTION_TITLES.avaliacao }, { key: 'referencias', title: SECTION_TITLES.referencias }]
  const n = (k: string) => toc.findIndex((x) => x.key === k) + 1

  return (
    <>
      <PageHeader back={{ href: `#/trilha/${t.id}`, label: `Trilha ${t.number} · ${t.title}` }} eyebrow={`Trilha ${t.number} · Módulo ${l.module} · Aula ${idx + 1} de ${t.lessons.length} · ~${l.durationMin} min`} title={l.title}>
        {l.summary}
      </PageHeader>
      <div className="flex flex-wrap items-center gap-2">
        <LessonStatusBadge s={lessonStatus(s, l)} />
        {l.competencies.map((c) => <Badge key={c} tone="muted">{c} · {competencyName(c)}</Badge>)}
        {l.technologies?.map((tech) => <span key={tech.name} className={`max-w-full rounded px-1.5 py-0.5 text-[11px] font-medium leading-snug ${tech.status === 'legado' ? 'bg-warn-muted text-warn' : 'bg-surface-2 text-ink-2'}`}>{tech.status === 'legado' ? 'Legado: ' : ''}{tech.name}</span>)}
        <span className="ml-auto"><FavButton on={fav} onClick={() => actions.toggleFavorite(`lesson:${id}`)} label="a aula" /></span>
      </div>

      {lp?.recovery && <RecoveryBanner lessonId={id} />}

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_220px]">
        <article className="flex min-w-0 flex-col gap-10">
          {SECTION_KEYS.map((k) => <Section key={k} lessonId={id} k={k} n={n(k)} seen={seen.includes(k)} recovery={lp?.recovery?.sections.includes(k) ? lp.recovery.reviewed.includes(k) : null} />)}

          <section id="sec-fixacao" className="scroll-mt-20 flex flex-col gap-4">
            <SectionTitle n={n('fixacao')} title={SECTION_TITLES.fixacao} />
            <p className="m-0 text-[14px] text-ink-2">Feedback imediato e sem nota. Responder todos libera a avaliação. Acertos valem um pouco de XP, uma vez por questão.</p>
            <PracticeSet questions={l.practice} doneIds={lp?.practiceDone ?? []} onAnswer={(q, ok) => actions.practiceAnswered(id, q, ok)} />
          </section>

          <section id="sec-avaliacao" className="scroll-mt-20 flex flex-col gap-4">
            <SectionTitle n={n('avaliacao')} title={SECTION_TITLES.avaliacao} />
            <Card className="flex flex-col gap-3">
              <p className="m-0 text-[14px] leading-relaxed text-ink-2">
                {l.drawCount} questões sorteadas de um banco de {l.bank.length}. Aprovação com <strong className="text-ink">{PASS_RULES.lesson.minPct}%</strong> e nenhuma questão crítica errada. Duas reprovações seguidas geram um plano de recuperação.
              </p>
              {lp?.passedAt && <span className="text-[13px] text-accent-ink">Aprovada em {fmtDate(lp.passedAt)} · melhor nota {lp.bestPct}%. Você pode refazer para treinar (a nota não diminui).</span>}
              {blockers.length > 0 ? (
                <div className="flex flex-col gap-1 text-[13.5px] text-ink-2"><span className="font-medium text-ink">Para liberar:</span>{blockers.map((b) => <span key={b} className="flex gap-2"><Icon name="lock" size={14} className="mt-0.5 text-ink-3" />{b}</span>)}</div>
              ) : (
                <LinkButton variant="primary" href={`#/avaliacao/${id}`} className="w-fit">{lp?.passedAt ? 'Refazer avaliação' : 'Iniciar avaliação'} <Icon name="arrow" size={14} /></LinkButton>
              )}
            </Card>
          </section>

          <section id="sec-referencias" className="scroll-mt-20 flex flex-col gap-4">
            <SectionTitle n={n('referencias')} title={SECTION_TITLES.referencias} />
            <div className="grid gap-4 md:grid-cols-2">
              <Card className="flex flex-col gap-2">
                <span className="text-[13px] font-semibold">Fontes oficiais</span>
                <ul className="m-0 flex flex-col gap-1.5 pl-4 text-[13.5px]">
                  {l.sources.map((src) => <li key={src.url}><a href={src.url} target="_blank" rel="noreferrer" className="text-accent-ink underline decoration-accent-line underline-offset-2">{src.title}</a> <span className="text-ink-3">· {src.org}</span></li>)}
                </ul>
                <span className="text-[12px] text-ink-3">Conteúdo revisado em {fmtDate(new Date(l.reviewedAt + 'T12:00:00').getTime())}.</span>
              </Card>
              <Card className="flex flex-col gap-2">
                <span className="text-[13px] font-semibold">Glossário da aula</span>
                <dl className="m-0 flex flex-col gap-1.5 text-[13.5px]">
                  {l.glossary.map((g) => <div key={g.term}><dt className="inline font-medium text-ink">{g.term}: </dt><dd className="inline text-ink-2">{g.def}</dd></div>)}
                </dl>
                <span className="text-[12px] text-ink-3">Esses termos viram flashcards de revisão espaçada quando você é aprovado.</span>
              </Card>
            </div>
            <Notes lessonId={id} />
          </section>

          <nav className="flex flex-wrap justify-between gap-3 border-t border-line pt-5" aria-label="Navegação entre aulas">
            {idx > 0 ? <LinkButton href={`#/aula/${t.lessons[idx - 1].id}`}><Icon name="back" size={14} /> {t.lessons[idx - 1].title}</LinkButton> : <span />}
            {next && (lessonPassed(s, id) ? <LinkButton variant="primary" href={`#/aula/${next.id}`}>{next.title} <Icon name="arrow" size={14} /></LinkButton> : <span className="flex items-center gap-2 text-[13px] text-ink-3"><Icon name="lock" size={14} /> Próxima aula libera com a aprovação nesta</span>)}
          </nav>
        </article>

        <aside className="hidden lg:block">
          <nav aria-label="Seções da aula" className="sticky top-6 flex flex-col gap-0.5">
            <span className="mb-2 text-[11.5px] font-medium uppercase tracking-[0.07em] text-ink-3">Nesta aula</span>
            <div className="mb-3"><Progress value={(seen.length / SECTION_KEYS.length) * 100} label="Seções estudadas" /></div>
            {toc.map((x, i) => (
              <a key={x.key} href={`#/aula/${id}/${x.key}`} className="flex items-center gap-2 rounded-md px-2 py-1.5 text-[12.5px] text-ink-2 hover:bg-surface-2 hover:text-ink">
                <span className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border text-[9px] ${seen.includes(x.key) ? 'border-accent bg-accent text-on-accent' : 'border-line-strong text-ink-3'}`}>{seen.includes(x.key) ? '✓' : i + 1}</span>
                {x.title}
              </a>
            ))}
          </nav>
        </aside>
      </div>
    </>
  )
}

function SectionTitle({ n, title }: { n: number; title: string }) {
  return (
    <h2 className="m-0 flex items-baseline gap-3 border-b border-line pb-2 text-[18px] font-semibold tracking-[-0.01em]">
      <span className="font-mono text-[13px] text-accent-ink">{String(n).padStart(2, '0')}</span>{title}
    </h2>
  )
}

function Section({ lessonId, k, n, seen, recovery }: { lessonId: string; k: SectionKey; n: number; seen: boolean; recovery: boolean | null }) {
  const l = getLesson(lessonId)!
  const end = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (seen || !end.current) return
    const io = new IntersectionObserver((es) => {
      if (es.some((e) => e.isIntersecting)) {
        actions.markSection(lessonId, k)
        io.disconnect()
      }
    }, { rootMargin: '0px 0px -20% 0px' })
    io.observe(end.current)
    return () => io.disconnect()
  }, [seen, lessonId, k])
  return (
    <section id={`sec-${k}`} className={`scroll-mt-20 flex flex-col gap-4 ${recovery === false ? 'rounded-xl border border-warn-line p-4' : ''}`}>
      <SectionTitle n={n} title={SECTION_TITLES[k]} />
      <Blocks blocks={l.sections[k]} />
      <div ref={end} aria-hidden="true" />
      {recovery !== null && (
        <div className="flex items-center gap-3">
          {recovery ? <span className="flex items-center gap-1.5 text-[13px] text-accent-ink"><Icon name="check" size={14} /> Revisada no plano de recuperação</span> : <Button onClick={() => actions.reviewRecoverySection(lessonId, k)}>Revisei esta seção</Button>}
        </div>
      )}
    </section>
  )
}

function RecoveryBanner({ lessonId }: { lessonId: string }) {
  const s = useAppState()
  const r = s.lessons[lessonId]!.recovery!
  const pend = r.sections.filter((k) => !r.reviewed.includes(k))
  return (
    <div className="flex flex-col gap-2 rounded-xl border border-warn-line bg-warn-muted/40 p-4" role="status">
      <span className="flex items-center gap-2 text-[14px] font-semibold text-warn"><Icon name="warn" size={16} /> Plano de recuperação ativo</span>
      <span className="text-[13.5px] text-ink-2">Duas reprovações seguidas. Antes da próxima tentativa, revise as seções ligadas às questões que você errou{r.weak.length > 0 && <> (competências: {r.weak.map(competencyName).join(', ')})</>}:</span>
      <ul className="m-0 flex flex-wrap gap-2 p-0">
        {r.sections.map((k) => (
          <li key={k} className="list-none"><a href={`#/aula/${lessonId}/${k}`} className={`inline-flex min-h-8 items-center gap-1.5 rounded-md border px-2.5 text-[12.5px] ${r.reviewed.includes(k) ? 'border-accent-line text-accent-ink' : 'border-warn-line text-warn'}`}>{r.reviewed.includes(k) && <Icon name="check" size={12} />}{SECTION_TITLES[k as SectionKey]}</a></li>
        ))}
      </ul>
      {pend.length === 0 && <span className="text-[13px] text-accent-ink">Revisão concluída. A avaliação está liberada.</span>}
    </div>
  )
}

function Notes({ lessonId }: { lessonId: string }) {
  const s = useAppState()
  const [text, setText] = useState(s.notes[lessonId] ?? '')
  const [saved, setSaved] = useState(true)
  useEffect(() => {
    if (saved) return
    const t = setTimeout(() => { actions.setNote(lessonId, text); setSaved(true) }, 600)
    return () => clearTimeout(t)
  }, [text, saved, lessonId])
  return (
    <Card className="flex flex-col gap-2">
      <label htmlFor="notes" className="flex items-center justify-between text-[13px] font-semibold">
        <span className="flex items-center gap-2"><Icon name="note" size={15} className="text-ink-3" /> Minhas anotações</span>
        <span className="text-[11.5px] font-normal text-ink-3">{saved ? 'Salvo neste navegador' : 'Salvando…'}</span>
      </label>
      <textarea id="notes" value={text} onChange={(e) => { setText(e.target.value); setSaved(false) }} rows={5} placeholder="Resumo com suas palavras, comandos que quer lembrar, dúvidas…"
        className="w-full resize-y rounded-lg border border-line-strong bg-bg p-3 text-[14px] leading-relaxed text-ink outline-none placeholder:text-ink-3 focus:border-accent" />
    </Card>
  )
}

// ---------------------------------------------------------------- avaliação da aula

export function AvaliacaoPage({ id }: { id: string }) {
  const s = useAppState()
  const l = getLesson(id)
  const [seed, setSeed] = useState(() => Date.now() >>> 0)
  const questions = useMemo(() => (l ? drawQuestions(l.bank, l.drawCount, seed) : []), [l, seed])
  const [res, setRes] = useState<{ answers: Record<string, AnswerValue>; result: GradeResult; ok: boolean; recovery: boolean; qs: Question[] } | null>(null)
  if (!l) return <NotFound what="Aula" />
  const t = getTrack(l.trackId)!
  const blockers = lessonUnlocked(s, l) ? assessmentBlockers(id, s) : ['Aula bloqueada.']
  const next = t.lessons[t.lessons.indexOf(l) + 1]
  return (
    <>
      <PageHeader back={{ href: `#/aula/${id}`, label: 'Voltar à aula' }} eyebrow={`Avaliação · Trilha ${t.number}`} title={l.title}>
        {l.drawCount} questões · aprovação com {PASS_RULES.lesson.minPct}% e nenhuma questão crítica errada · sem consulta ao gabarito durante a prova.
      </PageHeader>
      {res ? (
        <>
          <ResultView questions={res.qs} answers={res.answers} result={res.result} ok={res.ok} passPct={PASS_RULES.lesson.minPct} />
          <div className="flex flex-wrap gap-2">
            {res.ok && next && <LinkButton variant="primary" href={`#/aula/${next.id}`}>Próxima aula: {next.title} <Icon name="arrow" size={14} /></LinkButton>}
            {res.ok && !next && <LinkButton variant="primary" href={`#/trilha/${t.id}`}>Voltar à trilha</LinkButton>}
            {!res.ok && res.recovery && <LinkButton variant="primary" href={`#/aula/${id}`}>Abrir plano de recuperação</LinkButton>}
            {!res.ok && !res.recovery && <Button variant="primary" onClick={() => { setSeed((x) => x + 1); setRes(null); window.scrollTo({ top: 0 }) }}>Nova tentativa (outras questões)</Button>}
            {!res.ok && <LinkButton href={`#/aula/${id}`}>Revisar a aula</LinkButton>}
          </div>
        </>
      ) : blockers.length ? (
        <Empty icon="lock" title="Avaliação ainda não liberada">{blockers.map((b) => <div key={b}>{b}</div>)}</Empty>
      ) : (
        <AssessmentForm questions={questions} seed={seed} onSubmit={(answers) => {
          const r = actions.submitLessonAssessment(id, questions, answers)
          setRes({ answers, result: r.result, ok: r.passed, recovery: r.recoveryRequired, qs: questions })
          window.scrollTo({ top: 0 })
        }} />
      )}
    </>
  )
}
