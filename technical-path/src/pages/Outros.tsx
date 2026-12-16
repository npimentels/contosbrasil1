import { useRef, useState } from 'react'
import { ALL_LESSONS, getLesson, getTrack, TRACKS } from '../content/trilhas'
import { LIBRARY, LIBRARY_KIND_LABEL, type LibraryEntry } from '../content/biblioteca'
import { getScenario } from '../content/simulacoes'
import { COMPETENCIES, competencyName } from '../content/competencias'
import type { Question } from '../content/types'
import { Blocks } from '../components/blocks'
import { AssessmentForm, ResultView } from '../components/Quiz'
import { Badge, Button, Card, Empty, Icon, PageHeader, Stat, fmtDate, fmtDateTime } from '../components/ui'
import { actions, useAppState } from '../store/store'
import { ACHIEVEMENTS, dueCards, levelInfo, masteryAll, snapshot } from '../store/selectors'
import { LEVELS } from '../engines/progression'
import { drawQuestions, normalizeText, type AnswerValue, type GradeResult } from '../engines/assessment'
import { dayKey, STORAGE_KEY } from '../store/state'
import { FavButton, NotFound } from './shared'

// ---------------------------------------------------------------- avaliações

const RANDOM_COUNT = 10

export function AvaliacoesPage() {
  const s = useAppState()
  const passedLessons = ALL_LESSONS.filter((l) => s.lessons[l.id]?.passedAt)
  const [quiz, setQuiz] = useState<{ seed: number; qs: Question[] } | null>(null)
  const [res, setRes] = useState<{ answers: Record<string, AnswerValue>; result: GradeResult } | null>(null)
  const start = () => {
    const seed = Date.now() >>> 0
    const pool = passedLessons.flatMap((l) => [...l.bank, ...l.practice])
    setQuiz({ seed, qs: drawQuestions(pool.map((q) => ({ ...q, critical: false })), RANDOM_COUNT, seed) })
    setRes(null)
  }
  const kindLabel = { lesson: 'Aula', exam: 'Prova', random: 'Aleatória' }
  const refTitle = (a: (typeof s.attempts)[number]) => (a.kind === 'lesson' ? getLesson(a.refId)?.title : a.kind === 'exam' ? `Trilha ${getTrack(a.refId)?.number} — ${getTrack(a.refId)?.title}` : 'Questões aleatórias')
  return (
    <>
      <PageHeader title="Avaliações">Questões aleatórias das aulas em que você já foi aprovado, provas de trilha e o histórico de todas as tentativas.</PageHeader>
      {quiz ? (
        res ? (
          <>
            <ResultView questions={quiz.qs} answers={res.answers} result={res.result} ok passPct={70} />
            <div className="flex gap-2"><Button variant="primary" onClick={start}>Nova rodada</Button><Button onClick={() => setQuiz(null)}>Fechar</Button></div>
          </>
        ) : (
          <>
            <div className="flex items-center justify-between"><span className="text-[14px] font-semibold">Questões aleatórias · {quiz.qs.length} questões</span><Button variant="ghost" onClick={() => setQuiz(null)}>Cancelar</Button></div>
            <AssessmentForm questions={quiz.qs} seed={quiz.seed} submitLabel="Corrigir" onSubmit={(answers) => { setRes({ answers, result: actions.submitRandomQuiz(quiz.qs, answers) }); window.scrollTo({ top: 0 }) }} />
          </>
        )
      ) : (
        <>
          <div className="grid gap-3 md:grid-cols-2">
            <Card className="flex flex-col gap-2">
              <span className="text-[15px] font-semibold">Questões aleatórias</span>
              <span className="text-[13px] leading-relaxed text-ink-2">{RANDOM_COUNT} questões sorteadas das aulas aprovadas. Serve como revisão ativa: o resultado atualiza o domínio das competências, mas não dá XP. A correção completa aparece ao final.</span>
              {passedLessons.length ? <Button variant="primary" className="mt-auto w-fit" onClick={start}>Começar rodada</Button> : <span className="text-[12.5px] text-ink-3">Disponível após a primeira aula aprovada.</span>}
            </Card>
            <Card className="flex flex-col gap-2">
              <span className="text-[15px] font-semibold">Provas de trilha</span>
              {TRACKS.filter((t) => t.exam).map((t) => {
                const e = s.exams[t.id]
                return <a key={t.id} href={`#/trilha/${t.id}`} className="flex items-center justify-between gap-2 text-[13.5px] text-ink-2 hover:text-ink">Trilha {t.number} — {t.title} {e?.passedAt ? <Badge tone="accent">Aprovado · {e.best}%</Badge> : e ? <Badge tone="info">{e.attempts} tentativa(s)</Badge> : <Badge tone="muted">Não realizada</Badge>}</a>
              })}
              <span className="text-[12px] text-ink-3">Outras trilhas terão prova quando forem publicadas.</span>
            </Card>
          </div>
          <section className="flex flex-col gap-2">
            <h2 className="m-0 text-[15px] font-semibold">Histórico</h2>
            {s.attempts.length === 0 ? <Empty title="Nenhuma tentativa ainda">Suas avaliações aparecerão aqui com data, nota e competências a reforçar.</Empty> : (
              <div className="overflow-x-auto rounded-xl border border-line">
                <table className="w-full border-collapse text-left text-[13px]">
                  <thead className="bg-surface-2 text-[12px] text-ink-3"><tr><th className="px-3 py-2 font-medium">Data</th><th className="px-3 py-2 font-medium">Tipo</th><th className="px-3 py-2 font-medium">Referência</th><th className="px-3 py-2 font-medium">Nota</th><th className="px-3 py-2 font-medium">Resultado</th><th className="px-3 py-2 font-medium">Reforçar</th></tr></thead>
                  <tbody>
                    {s.attempts.slice(0, 50).map((a) => (
                      <tr key={a.id} className="border-t border-line align-top">
                        <td className="whitespace-nowrap px-3 py-2 font-mono text-[12px] text-ink-3">{fmtDateTime(a.at)}</td>
                        <td className="px-3 py-2 text-ink-2">{kindLabel[a.kind]}</td>
                        <td className="px-3 py-2 text-ink">{refTitle(a)}</td>
                        <td className="px-3 py-2 font-mono">{a.pct}%</td>
                        <td className="px-3 py-2">{a.passed ? <Badge tone="accent">Aprovado</Badge> : <Badge tone="warn">{a.criticalFailed ? 'Erro crítico' : 'Abaixo do mínimo'}</Badge>}</td>
                        <td className="px-3 py-2 text-[12px] text-ink-3">{a.weak.map(competencyName).join(', ') || '—'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        </>
      )}
    </>
  )
}

// ---------------------------------------------------------------- conquistas

export function ConquistasPage() {
  const s = useAppState()
  const now = Date.now()
  const lvl = levelInfo(s, now)
  const snap = snapshot(s, now)
  const xpList = Object.values(s.xp).sort((a, b) => b.at - a.at)
  const certs = TRACKS.filter((t) => s.exams[t.id]?.passedAt)
  return (
    <>
      <PageHeader title="Conquistas">Níveis são marcos de competência: só avançam com provas, laboratórios e simulações aprovados. O XP mostra o esforço, mas não libera nível sozinho.</PageHeader>
      <Card className="flex flex-col gap-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-1"><span className="text-[12px] uppercase tracking-[0.07em] text-ink-3">Nível atual</span><span className="text-[22px] font-semibold">{lvl.level.n} · {lvl.level.title}</span></div>
          <Stat value={lvl.xp.toLocaleString('pt-BR')} label="XP total" />
        </div>
        <ol className="m-0 grid list-none gap-2 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {LEVELS.map((L) => {
            const crit = L.criteria(snap)
            const reached = L.n <= lvl.level.n
            return (
              <li key={L.n} className={`flex flex-col gap-1.5 rounded-lg border p-3 ${reached ? 'border-accent-line bg-accent-muted/30' : L.n === lvl.level.n + 1 ? 'border-line-strong' : 'border-line opacity-70'}`}>
                <span className="flex items-center justify-between text-[12px]"><span className="font-mono text-ink-3">Nível {L.n}</span>{reached && <Icon name="check" size={14} className="text-accent-ink" />}</span>
                <span className="text-[13.5px] font-semibold">{L.title}</span>
                {crit.length === 0 ? <span className="text-[12px] text-ink-3">Ponto de partida</span> : crit.map((c) => <span key={c.label} className={`flex gap-1.5 text-[12px] ${c.met ? 'text-accent-ink' : 'text-ink-3'}`}><Icon name={c.met ? 'check' : 'lock'} size={12} className="mt-0.5" />{c.label}</span>)}
              </li>
            )
          })}
        </ol>
        <span className="text-[12px] text-ink-3">Os níveis 3 a 8 dependem de trilhas em produção. Os títulos são marcos internos de estudo, não cargos nem certificações.</span>
      </Card>
      <section className="flex flex-col gap-2">
        <h2 className="m-0 text-[15px] font-semibold">Medalhas ({Object.keys(s.achievements).length}/{ACHIEVEMENTS.length})</h2>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {ACHIEVEMENTS.map((a) => {
            const at = s.achievements[a.id]
            return (
              <div key={a.id} className={`flex gap-3 rounded-xl border p-4 ${at ? 'border-accent-line bg-surface' : 'border-line bg-surface opacity-60'}`}>
                <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${at ? 'bg-accent-muted text-accent-ink' : 'bg-surface-2 text-ink-3'}`}><Icon name={at ? 'conquista' : 'lock'} size={17} /></span>
                <span className="flex flex-col gap-0.5"><span className="text-[13.5px] font-semibold">{a.title}</span><span className="text-[12.5px] text-ink-2">{a.description}</span>{at && <span className="text-[11.5px] text-ink-3">Conquistada em {fmtDate(at)}</span>}</span>
              </div>
            )
          })}
        </div>
      </section>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="flex flex-col gap-2">
          <span className="text-[14px] font-semibold">Certificados internos</span>
          {certs.length ? certs.map((t) => <a key={t.id} href={`#/certificado/${t.id}`} className="flex items-center gap-2 text-[13.5px] text-accent-ink hover:underline"><Icon name="cert" size={15} />Trilha {t.number} — {t.title}</a>) : <span className="text-[13px] text-ink-3">Emitidos após a aprovação na prova de cada trilha.</span>}
          <span className="text-[11.5px] text-ink-3">Documentos de acompanhamento pessoal. Não substituem certificações oficiais.</span>
        </Card>
        <Card className="flex flex-col gap-2">
          <span className="text-[14px] font-semibold">Extrato de XP</span>
          {xpList.length === 0 ? <span className="text-[13px] text-ink-3">Nenhum XP ainda.</span> : (
            <ul className="m-0 flex max-h-72 flex-col gap-1 overflow-y-auto p-0">
              {xpList.slice(0, 60).map((e) => <li key={e.key} className="flex list-none justify-between gap-3 text-[12.5px]"><span className="text-ink-2">{e.label}</span><span className="shrink-0 font-mono text-accent-ink">+{e.xp}</span></li>)}
            </ul>
          )}
        </Card>
      </div>
    </>
  )
}

// ---------------------------------------------------------------- biblioteca

type Tab = 'todos' | LibraryEntry['kind'] | 'glossario' | 'favoritos'

export function BibliotecaPage({ sub, arg }: { sub?: string; arg?: string }) {
  const s = useAppState()
  const [q, setQ] = useState('')
  const [tab, setTab] = useState<Tab>(sub === 'glossario' ? 'glossario' : 'todos')
  if (sub && sub !== 'glossario') {
    const e = LIBRARY.find((x) => x.id === sub)
    if (!e) return <NotFound what="Item da biblioteca" />
    const fav = s.favorites.includes(`lib:${e.id}`)
    return (
      <>
        <PageHeader back={{ href: '#/biblioteca', label: 'Biblioteca Técnica' }} eyebrow={LIBRARY_KIND_LABEL[e.kind]} title={<span className={e.kind === 'comando' ? 'font-mono' : ''}>{e.title}</span>}>{e.summary}</PageHeader>
        <div><FavButton on={fav} onClick={() => actions.toggleFavorite(`lib:${e.id}`)} label="o item" /></div>
        <Card className="max-w-[820px]"><Blocks blocks={e.body} /></Card>
        <div className="flex max-w-[820px] flex-col gap-2 text-[13px]">
          {(e.related?.lessons?.length || e.related?.scenarios?.length) ? (
            <div className="flex flex-wrap gap-2"><span className="text-ink-3">Relacionado:</span>
              {e.related?.lessons?.map((l) => <a key={l} href={`#/aula/${l}`} className="text-accent-ink underline">{getLesson(l)?.title}</a>)}
              {e.related?.scenarios?.map((sc) => <a key={sc} href={`#/simulacao/${sc}`} className="text-accent-ink underline">Chamado: {getScenario(sc)?.title.replace(/[“”]/g, '')}</a>)}
            </div>
          ) : null}
          <div className="flex flex-col gap-1"><span className="text-ink-3">Fontes:</span>{e.sources.map((src) => <a key={src.url} href={src.url} target="_blank" rel="noreferrer" className="text-accent-ink underline decoration-accent-line underline-offset-2">{src.title} <span className="text-ink-3">· {src.org}</span></a>)}</div>
        </div>
      </>
    )
  }
  const glossary = ALL_LESSONS.flatMap((l) => l.glossary.map((g) => ({ ...g, lesson: l }))).sort((a, b) => a.term.localeCompare(b.term, 'pt-BR'))
  const nq = normalizeText(q)
  const match = (t: string) => !nq || normalizeText(t).includes(nq)
  const tabs: { id: Tab; label: string }[] = [{ id: 'todos', label: 'Todos' }, { id: 'comando', label: 'Comandos' }, { id: 'protocolo', label: 'Protocolos' }, { id: 'procedimento', label: 'Procedimentos' }, { id: 'solucao', label: 'Soluções' }, { id: 'glossario', label: 'Glossário' }, { id: 'favoritos', label: 'Favoritos' }]
  const entries = LIBRARY.filter((e) => (tab === 'todos' || e.kind === tab || (tab === 'favoritos' && s.favorites.includes(`lib:${e.id}`))) && match(`${e.title} ${e.summary}`))
  const favLessons = tab === 'favoritos' ? ALL_LESSONS.filter((l) => s.favorites.includes(`lesson:${l.id}`) && match(l.title)) : []
  return (
    <>
      <PageHeader title="Biblioteca Técnica">Referência rápida de comandos, protocolos, procedimentos e soluções, com fontes oficiais. O glossário reúne os termos de todas as aulas publicadas.</PageHeader>
      <div className="flex flex-col gap-3">
        <input aria-label="Filtrar a biblioteca" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filtrar…" className="h-10 w-full max-w-sm rounded-lg border border-line-strong bg-surface px-3 text-[13.5px] text-ink outline-none placeholder:text-ink-3 focus:border-accent" />
        <div className="flex flex-wrap gap-1.5" role="tablist">
          {tabs.map((t) => <button key={t.id} role="tab" aria-selected={tab === t.id} onClick={() => setTab(t.id)} className={`min-h-9 rounded-lg border px-3 text-[13px] ${tab === t.id ? 'border-accent bg-accent-muted text-accent-ink' : 'border-line text-ink-2 hover:bg-surface-2'}`}>{t.label}</button>)}
        </div>
      </div>
      {tab === 'glossario' ? (
        <Card className="flex flex-col divide-y divide-line p-0">
          {glossary.filter((g) => match(`${g.term} ${g.def}`)).map((g) => (
            <div key={g.lesson.id + g.term} id={`g-${g.term}`} className={`flex flex-col gap-0.5 px-5 py-3 ${arg && decodeURIComponent(arg) === g.term ? 'bg-accent-muted/40' : ''}`}>
              <span className="text-[14px] font-semibold">{g.term}</span>
              <span className="text-[13.5px] text-ink-2">{g.def}</span>
              <a href={`#/aula/${g.lesson.id}`} className="text-[12px] text-ink-3 hover:text-ink">Aula: {g.lesson.title}</a>
            </div>
          ))}
        </Card>
      ) : (
        <>
          <div className="grid gap-2 md:grid-cols-2">
            {entries.map((e) => (
              <a key={e.id} href={`#/biblioteca/${e.id}`} className="flex flex-col gap-1 rounded-xl border border-line bg-surface p-4 hover:border-line-strong">
                <span className="flex items-center justify-between gap-2"><span className={`text-[14.5px] font-semibold ${e.kind === 'comando' ? 'font-mono' : ''}`}>{e.title}</span><Badge tone="muted">{LIBRARY_KIND_LABEL[e.kind]}</Badge></span>
                <span className="text-[13px] text-ink-2">{e.summary}</span>
              </a>
            ))}
            {favLessons.map((l) => (
              <a key={l.id} href={`#/aula/${l.id}`} className="flex flex-col gap-1 rounded-xl border border-line bg-surface p-4 hover:border-line-strong">
                <span className="flex items-center justify-between gap-2"><span className="text-[14.5px] font-semibold">{l.title}</span><Badge tone="muted">Aula</Badge></span>
                <span className="text-[13px] text-ink-2">{l.summary}</span>
              </a>
            ))}
          </div>
          {entries.length + favLessons.length === 0 && <Empty title={tab === 'favoritos' ? 'Nenhum favorito' : 'Nada encontrado'}>{tab === 'favoritos' ? 'Use o botão “Favoritar” em aulas e itens da biblioteca.' : 'Ajuste o filtro.'}</Empty>}
        </>
      )}
    </>
  )
}

// ---------------------------------------------------------------- revisão espaçada

export function RevisaoPage() {
  const s = useAppState()
  const now = Date.now()
  const due = dueCards(s, now).sort((a, b) => a.due - b.due)
  const [flipped, setFlipped] = useState(false)
  const total = Object.keys(s.cards).length
  const today = s.reviewDays[dayKey(now)] ?? 0
  const card = due[0]
  const next = Object.values(s.cards).filter((c) => c.due > now).sort((a, b) => a.due - b.due)[0]
  const grade = (g: 1 | 2 | 3 | 4) => { actions.reviewCard(card.id, g); setFlipped(false) }
  return (
    <>
      <PageHeader title="Revisão espaçada">Os termos das aulas aprovadas viram cartões. O agendamento usa o algoritmo FSRS: cartões que você lembra bem voltam cada vez mais espaçados, e os que você esquece voltam logo.</PageHeader>
      <div className="flex flex-wrap gap-8"><Stat value={due.length} label="para revisar agora" /><Stat value={total} label="cartões no total" /><Stat value={today} label="revisados hoje (10 = +20 XP)" /></div>
      {total === 0 ? <Empty icon="revisao" title="Nenhum cartão ainda">Seja aprovado em uma aula para criar os cartões do glossário dela.</Empty>
        : !card ? <Empty icon="check" title="Tudo revisado por enquanto">{next ? <>Próximo cartão vence em {fmtDateTime(next.due)}.</> : null}</Empty>
          : (
            <div className="flex max-w-[640px] flex-col gap-4">
              <div className="flex min-h-[220px] flex-col justify-center gap-3 rounded-2xl border border-line-strong bg-surface p-8" aria-live="polite">
                <span className="text-[12px] text-ink-3">{getLesson(card.lessonId)?.title}</span>
                <span className="text-[22px] font-semibold">{card.front}</span>
                {flipped ? <span className="border-t border-line pt-3 text-[15px] leading-relaxed text-ink-2">{card.back}</span> : <span className="text-[13px] text-ink-3">Tente lembrar a definição antes de virar.</span>}
              </div>
              {!flipped ? <Button variant="primary" className="w-fit" onClick={() => setFlipped(true)}>Mostrar resposta</Button> : (
                <div className="flex flex-col gap-2">
                  <span className="text-[13px] text-ink-2">Quão bem você lembrou?</span>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    <Button onClick={() => grade(1)}>Errei</Button>
                    <Button onClick={() => grade(2)}>Difícil</Button>
                    <Button onClick={() => grade(3)}>Bom</Button>
                    <Button onClick={() => grade(4)}>Fácil</Button>
                  </div>
                  <span className="text-[12px] text-ink-3">Seja honesto: marcar “Fácil” sem lembrar só atrasa a próxima revisão de algo que você ainda não sabe.</span>
                </div>
              )}
            </div>
          )}
    </>
  )
}

// ---------------------------------------------------------------- perfil

export function PerfilPage() {
  const s = useAppState()
  const [name, setName] = useState(s.profile.name)
  const [msg, setMsg] = useState<string | null>(null)
  const [confirm, setConfirm] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)
  const exportFile = () => {
    const blob = new Blob([actions.exportJson()], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `technical-path-progresso-${dayKey(Date.now())}.json`
    a.click()
    URL.revokeObjectURL(a.href)
    setMsg('Backup exportado.')
  }
  const importFile = async (f: File) => {
    try {
      actions.importJson(await f.text())
      setName(JSON.parse(await f.text()).profile?.name ?? '')
      setMsg('Progresso importado com sucesso.')
    } catch (e) {
      setMsg(`Não foi possível importar: ${(e as Error).message}`)
    }
  }
  const evaluated = masteryAll(s, Date.now()).filter((m) => m.state !== 'nao-avaliado')
  return (
    <>
      <PageHeader title="Perfil e dados">Seu progresso fica salvo somente neste navegador (localStorage). Nada é enviado para a internet.</PageHeader>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="flex flex-col gap-3">
          <label htmlFor="pname" className="text-[14px] font-semibold">Nome no certificado</label>
          <div className="flex gap-2">
            <input id="pname" value={name} onChange={(e) => setName(e.target.value)} maxLength={60} className="h-10 flex-1 rounded-lg border border-line-strong bg-bg px-3 text-[14px] text-ink outline-none focus:border-accent" />
            <Button variant="primary" onClick={() => { actions.setName(name); setMsg('Nome salvo.') }}>Salvar</Button>
          </div>
          <div className="flex flex-wrap gap-6 pt-1">
            <Stat value={Object.values(s.lessons).filter((l) => l.passedAt).length} label="aulas aprovadas" />
            <Stat value={s.attempts.length} label="avaliações feitas" />
            <Stat value={evaluated.length} label="competências avaliadas" />
            <Stat value={fmtDate(s.profile.createdAt)} label="início" />
          </div>
        </Card>
        <Card className="flex flex-col gap-3">
          <span className="text-[14px] font-semibold">Backup</span>
          <span className="text-[13px] leading-relaxed text-ink-2">Limpar os dados do navegador apaga o progresso. Exporte um backup com frequência e importe-o para continuar em outro navegador ou computador.</span>
          <div className="flex flex-wrap gap-2">
            <Button onClick={exportFile}><Icon name="download" size={15} /> Exportar progresso (.json)</Button>
            <Button onClick={() => fileRef.current?.click()}><Icon name="upload" size={15} /> Importar backup</Button>
            <input ref={fileRef} type="file" accept="application/json,.json" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) importFile(f); e.target.value = '' }} />
          </div>
          <span className="text-[11.5px] text-ink-3">Chave de armazenamento: <code className="inline-code">{STORAGE_KEY}</code>. Importar substitui o progresso atual.</span>
        </Card>
      </div>
      {msg && <div role="status" className="rounded-lg border border-line bg-surface px-4 py-2.5 text-[13.5px] text-ink-2">{msg}</div>}
      <Card className="flex flex-col gap-3">
        <span className="text-[14px] font-semibold">Competências avaliadas</span>
        {evaluated.length === 0 ? <span className="text-[13px] text-ink-3">Nenhuma ainda. Exercícios, avaliações, laboratórios e simulações geram evidências.</span> : (
          <div className="grid gap-x-6 gap-y-2 md:grid-cols-2">
            {evaluated.map((m) => (
              <div key={m.competency} className="flex items-center gap-3 text-[13px]">
                <span className="w-9 font-mono text-[11.5px] text-ink-3">{m.competency}</span>
                <span className="flex-1 text-ink-2">{competencyName(m.competency)}</span>
                <span className="font-mono">{m.score}%</span>
                <Badge tone={m.state === 'dominado' ? 'accent' : m.state === 'consolidando' ? 'info' : 'warn'}>{m.state === 'dominado' ? 'Dominado' : m.state === 'consolidando' ? 'Consolidando' : 'Revisar'}</Badge>
              </div>
            ))}
          </div>
        )}
        <span className="text-[11.5px] text-ink-3">Domínio = média ponderada das evidências, com peso maior para as recentes. Sem prática por mais de 30 dias, a nota decai devagar. “Dominado” exige 80% e evidência suficiente ({COMPETENCIES.length} competências na matriz).</span>
      </Card>
      <Card className="flex flex-col gap-3 border-[#5a2c2c]">
        <span className="text-[14px] font-semibold text-[#f2a3a3]">Apagar todo o progresso</span>
        <span className="text-[13px] text-ink-2">Não é possível desfazer. Para confirmar, digite <strong className="font-mono">APAGAR</strong>.</span>
        <div className="flex gap-2">
          <input aria-label="Confirmação" value={confirm} onChange={(e) => setConfirm(e.target.value)} className="h-10 w-40 rounded-lg border border-line-strong bg-bg px-3 font-mono text-[14px] text-ink outline-none" />
          <Button disabled={confirm !== 'APAGAR'} onClick={() => { actions.reset(); setName(''); setConfirm(''); setMsg('Progresso apagado.') }}>Apagar</Button>
        </div>
      </Card>
    </>
  )
}

