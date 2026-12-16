import { useMemo, useState } from 'react'
import { getScenario, SCENARIOS } from '../content/simulacoes'
import { getLesson } from '../content/trilhas'
import { competencyName } from '../content/competencias'
import { Badge, Button, Card, Empty, Icon, LEVEL_LABEL, LinkButton, PageHeader } from '../components/ui'
import { actions, useAppState } from '../store/store'
import { SIM_REQUIRES_LESSON, simsUnlocked } from '../store/selectors'
import { availableActions, canShowHint, emptyRun, minutesSpent, responseFor, scoreRun, type SimRunState, type TicketRecord } from '../engines/ticketSim'
import { rng, shuffle } from '../engines/assessment'
import { Md } from '../lib/md'
import { NotFound } from './shared'

const GROUP_LABEL = { perguntar: 'Perguntar ao usuário', testar: 'Testar / coletar evidência', agir: 'Agir' } as const

function Locked() {
  return <Empty icon="lock" title="Simulações bloqueadas">Seja aprovado na aula “{getLesson(SIM_REQUIRES_LESSON)?.title}” (Trilha 06) para atender chamados simulados.</Empty>
}

export function SimulacoesPage() {
  const s = useAppState()
  const unlocked = simsUnlocked(s)
  return (
    <>
      <PageHeader title="Simulações de chamado">Atenda chamados como no Service Desk: pergunte, colete evidências, aja e registre. Cada ação consome minutos do SLA. A explicação completa só aparece depois que você encerra o chamado.</PageHeader>
      {!unlocked && <Locked />}
      <div className="grid gap-3 md:grid-cols-2">
        {SCENARIOS.map((sc) => {
          const st = s.sims[sc.id]
          const body = (
            <>
              <div className="flex flex-wrap items-center gap-2"><Badge tone="muted">{LEVEL_LABEL[sc.level]}</Badge><Badge tone="neutral">{sc.priority}</Badge>{st?.solvedAt ? <Badge tone="accent"><Icon name="check" size={11} /> Resolvido · {st.best} pts</Badge> : st ? <Badge tone="info">{st.runs} tentativa(s) · {st.best} pts</Badge> : null}</div>
              <span className="text-[15px] font-semibold text-ink"><Md text={sc.title} /></span>
              <span className="text-[13px] text-ink-2">{sc.user.name} · {sc.user.dept} · ramal {sc.user.ext}</span>
              <span className="text-[12px] text-ink-3">{sc.competencies.map((c) => competencyName(c)).join(' · ')}</span>
            </>
          )
          return unlocked
            ? <a key={sc.id} href={`#/simulacao/${sc.id}`} className="flex flex-col gap-2 rounded-xl border border-line bg-surface p-5 hover:border-line-strong">{body}</a>
            : <div key={sc.id} className="flex flex-col gap-2 rounded-xl border border-line bg-surface p-5 opacity-60">{body}</div>
        })}
      </div>
      <p className="m-0 text-[12px] text-ink-3">Pessoas, ramais, domínios (contoso.lab) e endereços são fictícios. Saídas de comando são representativas do Windows em português; o texto exato varia por versão e idioma.</p>
    </>
  )
}

export function SimulacaoPage({ id }: { id: string }) {
  const s = useAppState()
  const sc = getScenario(id)
  const [run, setRun] = useState<SimRunState>(emptyRun)
  const [attempt, setAttempt] = useState(0)
  const [record, setRecord] = useState<TicketRecord>({ sintoma: '', testes: '', causa: '', solucao: '' })
  const [closed, setClosed] = useState(false)
  const conclusions = useMemo(() => (sc ? shuffle(sc.conclusions, rng(attempt * 7919 + sc.id.length)) : []), [sc, attempt])
  if (!sc) return <NotFound what="Simulação" />
  const header = <PageHeader back={{ href: '#/simulacoes', label: 'Simulações' }} eyebrow={`Chamado simulado · ${LEVEL_LABEL[sc.level]} · ${sc.priority}`} title={<Md text={sc.title} />} />
  if (!simsUnlocked(s)) return <>{header}<Locked /></>
  const mins = minutesSpent(sc, run)
  const avail = availableActions(sc, run).filter((a) => !run.done.includes(a.id))
  const score = closed ? scoreRun(sc, run) : null
  const restart = () => { setRun(emptyRun()); setRecord({ sintoma: '', testes: '', causa: '', solucao: '' }); setClosed(false); setAttempt(attempt + 1); window.scrollTo({ top: 0 }) }
  const close = () => {
    const finalRun = { ...run, record }
    const r = scoreRun(sc, finalRun)
    setRun(finalRun)
    setClosed(true)
    actions.simResult(sc.id, r.total, r.solved, run.hintShown, sc.competencies, sc.level)
    window.scrollTo({ top: 0 })
  }
  const slaPct = Math.min(100, (mins / sc.slaMinutes) * 100)

  return (
    <>
      {header}
      {score && (
        <div className={`flex flex-col gap-3 rounded-xl border p-5 ${score.solved ? 'border-accent-line bg-accent-muted/30' : 'border-warn-line bg-warn-muted/40'}`} role="status">
          <span className={`text-[13px] font-semibold uppercase tracking-wide ${score.solved ? 'text-accent-ink' : 'text-warn'}`}>{score.solved ? 'Chamado resolvido' : 'Chamado não resolvido corretamente'}</span>
          <span className="font-mono text-[28px] leading-none">{score.total}<span className="text-[15px] text-ink-3"> / 100</span></span>
          <div className="grid gap-2 sm:grid-cols-2">
            {score.items.map((it) => (
              <div key={it.key} className="flex flex-col gap-0.5 rounded-lg border border-line bg-surface p-3">
                <span className="flex justify-between text-[13px]"><span className="text-ink">{it.label}</span><span className={`font-mono ${it.got === it.max ? 'text-accent-ink' : it.got === 0 ? 'text-warn' : 'text-ink-2'}`}>{it.got}/{it.max}</span></span>
                <span className="text-[12px] text-ink-3">{it.note}</span>
              </div>
            ))}
          </div>
          {(() => { const c = sc.conclusions.find((x) => x.id === run.conclusion)!; return <p className="m-0 text-[13.5px] text-ink-2"><strong className="text-ink">Sua conclusão:</strong> {c.label}. <Md text={c.feedback} /></p> })()}
          <div className="rounded-lg border border-line bg-surface p-4 text-[13.5px] leading-relaxed text-ink-2"><span className="mb-1 block text-[12px] font-semibold uppercase tracking-wide text-ink-3">Explicação do caso</span><Md text={sc.explanation} /></div>
          <div className="flex gap-2"><Button variant="primary" onClick={restart}>Atender de novo</Button><LinkButton href="#/simulacoes">Outros chamados</LinkButton></div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_330px]">
        <div className="flex min-w-0 flex-col gap-4">
          <Card className="flex gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-info-muted text-[13px] font-semibold text-info">{sc.user.initials}</span>
            <div className="flex flex-col gap-1">
              <span className="text-[13px] text-ink-3">{sc.user.name} · {sc.user.dept} · ramal {sc.user.ext}</span>
              <span className="text-[14.5px] leading-relaxed text-ink">“{sc.opening}”</span>
            </div>
          </Card>
          <ol className="m-0 flex list-none flex-col gap-3 p-0" aria-label="Histórico do atendimento">
            {run.done.map((aid, i) => {
              const a = sc.actions.find((x) => x.id === aid)!
              return (
                <li key={aid} className="flex flex-col gap-1.5 rounded-xl border border-line bg-surface p-4">
                  <span className="flex flex-wrap items-center gap-2 text-[12px] text-ink-3"><span className="font-mono">#{i + 1}</span><Badge tone="muted">{GROUP_LABEL[a.group]}</Badge><span>{a.minutes} min</span></span>
                  <span className="text-[13.5px] font-medium text-ink">{a.label}</span>
                  {a.mono ? <pre className="m-0 overflow-x-auto rounded-lg border border-line bg-sunken px-3 py-2.5 font-mono text-[12px] leading-relaxed text-[#cfe3d8]">{responseFor(sc, run, aid)}</pre> : <span className="text-[13.5px] leading-relaxed text-ink-2"><Md text={responseFor(sc, run, aid)} /></span>}
                </li>
              )
            })}
          </ol>
          {run.hintShown && sc.hint && <div className="flex gap-2 rounded-lg border border-info/40 bg-info-muted/50 p-3 text-[13.5px] text-ink-2"><Icon name="tip" size={16} className="mt-0.5 text-info" /><span><strong className="text-info">Dica:</strong> {sc.hint.text}</span></div>}

          {!closed && !run.conclusion && (
            <Card className="flex flex-col gap-3">
              <span className="text-[14px] font-semibold">Próxima ação</span>
              {(['perguntar', 'testar', 'agir'] as const).map((g) => {
                const list = avail.filter((a) => a.group === g)
                if (!list.length) return null
                return (
                  <div key={g} className="flex flex-col gap-1.5">
                    <span className="text-[11.5px] uppercase tracking-[0.07em] text-ink-3">{GROUP_LABEL[g]}</span>
                    <div className="flex flex-col gap-1.5">
                      {list.map((a) => (
                        <button key={a.id} onClick={() => setRun({ ...run, done: [...run.done, a.id] })} className="flex min-h-10 items-center justify-between gap-3 rounded-lg border border-line px-3 py-2 text-left text-[13.5px] text-ink-2 hover:border-line-strong hover:bg-surface-2 hover:text-ink">
                          <span>{a.label}</span><span className="shrink-0 font-mono text-[11.5px] text-ink-3">{a.minutes} min</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )
              })}
            </Card>
          )}

          {!closed && run.done.length > 0 && (
            <Card className="flex flex-col gap-3">
              <span className="text-[14px] font-semibold">Diagnóstico</span>
              {!run.conclusion ? (
                <>
                  <span className="text-[13px] text-ink-2">Quando tiver evidências suficientes, corrigido o problema e confirmado com o usuário que ele foi resolvido, escolha a causa raiz. Depois disso não é possível voltar à investigação nesta tentativa.</span>
                  <div className="flex flex-col gap-1.5">
                    {conclusions.map((c) => <button key={c.id} onClick={() => setRun({ ...run, conclusion: c.id })} className="min-h-10 rounded-lg border border-line px-3 py-2 text-left text-[13.5px] text-ink-2 hover:border-accent-line hover:text-ink">{c.label}</button>)}
                  </div>
                </>
              ) : (
                <>
                  <span className="text-[13.5px] text-ink-2">Conclusão: <strong className="text-ink">{sc.conclusions.find((c) => c.id === run.conclusion)!.label}</strong></span>
                  <span className="text-[13px] text-ink-3">Registre o chamado como faria na ferramenta de ITSM (mínimo de 10 caracteres por campo):</span>
                  {([['sintoma', 'Sintoma relatado'], ['testes', 'Testes realizados e resultados'], ['causa', 'Causa raiz'], ['solucao', 'Solução aplicada e validação']] as const).map(([k, label]) => (
                    <label key={k} className="flex flex-col gap-1 text-[12.5px] text-ink-3">
                      {label}
                      <textarea rows={2} value={record[k]} onChange={(e) => setRecord({ ...record, [k]: e.target.value })} className="resize-y rounded-lg border border-line-strong bg-bg p-2.5 text-[13.5px] text-ink outline-none focus:border-accent" />
                    </label>
                  ))}
                  <Button variant="primary" className="w-fit" onClick={close}>Encerrar chamado</Button>
                </>
              )}
            </Card>
          )}
        </div>

        <aside className="flex flex-col gap-3 lg:sticky lg:top-6 lg:self-start">
          <Card className="flex flex-col gap-2 p-4">
            <span className="flex justify-between text-[12px] text-ink-3"><span>Tempo usado</span><span className="font-mono">{mins} / {sc.slaMinutes} min (SLA)</span></span>
            <div className="h-1.5 overflow-hidden rounded-full bg-line" role="progressbar" aria-label="Tempo do SLA usado" aria-valuenow={Math.round(slaPct)} aria-valuemin={0} aria-valuemax={100}><div className={`h-full rounded-full ${slaPct > 75 ? 'bg-warn' : 'bg-accent'}`} style={{ width: `${slaPct}%` }} /></div>
            <span className="text-[12px] text-ink-3">Ações executadas: {run.done.length}</span>
          </Card>
          <Card className="flex flex-col gap-2 p-4 text-[12.5px] text-ink-2">
            <span className="text-[13px] font-semibold text-ink">Como você será avaliado</span>
            <span>Diagnóstico 40 · Eficiência 15 · Validação 15 · Registro 15 · Comunicação 10 · Segurança 5</span>
            <span className="text-ink-3">Resolvido = causa correta e 70 pontos ou mais. Ações inseguras (como pedir a senha) zeram o item de segurança.</span>
          </Card>
          {!closed && sc.level === 'basico' && sc.hint && !run.hintShown && (
            <Button disabled={!canShowHint(sc, run)} onClick={() => setRun({ ...run, hintShown: true })}>
              <Icon name="tip" size={15} /> {canShowHint(sc, run) ? 'Ver dica' : `Dica libera após ${sc.hint.afterActions} ações`}
            </Button>
          )}
          <p className="m-0 text-[11.5px] leading-relaxed text-ink-3">Dados fictícios. Saídas de comando representativas do Windows em português; o texto exato varia por versão.</p>
        </aside>
      </div>
    </>
  )
}
