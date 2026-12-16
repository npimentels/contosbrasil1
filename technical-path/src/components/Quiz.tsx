import { useMemo, useState } from 'react'
import type { Question } from '../content/types'
import { SECTION_TITLES } from '../content/types'
import { type AnswerValue, type GradeResult, isCorrect, rng, shuffle } from '../engines/assessment'
import { competencyName } from '../content/competencias'
import { Md } from '../lib/md'
import { Badge, Button, Icon } from './ui'

/** Ordem de exibição das opções embaralhada por tentativa (o gabarito continua no índice original). */
function useDisplayOrder(q: Question, seed: number) {
  return useMemo(() => {
    const r = rng(seed ^ hash(q.id))
    if (q.kind === 'single' || q.kind === 'multi') return shuffle(q.options.map((_, i) => i), r)
    if (q.kind === 'order') {
      let s = shuffle(q.items, r)
      for (let k = 0; k < 5 && s.every((x, i) => x === q.items[i]); k++) s = shuffle(q.items, r)
      return s
    }
    return []
  }, [q, seed])
}

function hash(s: string) {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619)
  return h >>> 0
}

export function isAnswered(q: Question, a: AnswerValue | undefined) {
  if (a === undefined || a === null) return false
  if (q.kind === 'multi') return Array.isArray(a) && a.length > 0
  if (q.kind === 'input') return typeof a === 'string' && a.trim().length > 0
  return true
}

const KIND_HINT = { single: 'Escolha uma alternativa.', multi: 'Marque todas as corretas.', order: 'Coloque na ordem correta usando as setas.', input: 'Digite a resposta.' }

export function QuestionCard({ q, n, seed, value, onChange, locked, reveal }: {
  q: Question; n?: number; seed: number; value: AnswerValue | undefined; onChange: (v: AnswerValue) => void; locked?: boolean; reveal?: boolean
}) {
  const order = useDisplayOrder(q, seed)
  const ok = reveal ? isCorrect(q, value ?? null) : null
  const name = `q-${q.id}-${seed}`
  const optCls = (selected: boolean, isRight: boolean) => {
    if (reveal && isRight) return 'border-accent bg-accent-muted/60 text-ink'
    if (reveal && selected && !isRight) return 'border-[#7a3b3b] bg-[#2a1717] text-ink'
    return selected ? 'border-accent text-ink' : 'border-line text-ink-2 hover:border-line-strong'
  }
  return (
    <fieldset className="m-0 flex min-w-0 flex-col gap-3 border-0 p-0">
      <legend className="mb-3 flex w-full flex-col gap-1.5 p-0">
        <span className="flex flex-wrap items-center gap-2 text-[12px] text-ink-3">
          {n !== undefined && <span className="font-mono">Questão {n}</span>}
          <span>{KIND_HINT[q.kind]}</span>
          {q.critical && <Badge tone="warn">Crítica: errar reprova</Badge>}
        </span>
        <span className="text-[15px] leading-relaxed text-ink"><Md text={q.prompt} /></span>
      </legend>
      {q.code && <pre className="m-0 overflow-x-auto rounded-lg border border-line bg-sunken px-4 py-3 font-mono text-[12.5px] leading-relaxed text-[#cfe3d8]">{q.code}</pre>}
      {(q.kind === 'single' || q.kind === 'multi') && (
        <div className="flex flex-col gap-2">
          {(order as number[]).map((oi) => {
            const selected = q.kind === 'single' ? value === oi : Array.isArray(value) && (value as number[]).includes(oi)
            const isRight = q.kind === 'single' ? q.answer === oi : q.answer.includes(oi)
            return (
              <label key={oi} className={`flex cursor-pointer items-start gap-3 rounded-lg border px-3.5 py-2.5 text-[14px] transition-colors ${optCls(selected, isRight)} ${locked ? 'cursor-default' : ''}`}>
                <input
                  type={q.kind === 'single' ? 'radio' : 'checkbox'} name={name} checked={selected} disabled={locked}
                  className="mt-1 accent-[#34D399]"
                  onChange={() => {
                    if (q.kind === 'single') onChange(oi)
                    else {
                      const cur = Array.isArray(value) ? (value as number[]) : []
                      onChange(cur.includes(oi) ? cur.filter((x) => x !== oi) : [...cur, oi])
                    }
                  }}
                />
                <span><Md text={q.options[oi]} /></span>
              </label>
            )
          })}
        </div>
      )}
      {q.kind === 'order' && <OrderInput items={(Array.isArray(value) ? (value as string[]) : (order as string[]))} onChange={onChange} locked={locked} initialSet={Array.isArray(value)} reveal={reveal} correct={q.items} />}
      {q.kind === 'input' && (
        <input
          aria-label="Resposta" value={typeof value === 'string' ? value : ''} disabled={locked} placeholder={q.placeholder ?? 'Sua resposta'}
          onChange={(e) => onChange(e.target.value)}
          className={`h-11 w-full max-w-sm rounded-lg border bg-bg px-3 font-mono text-[14px] text-ink outline-none focus:border-accent ${reveal ? (ok ? 'border-accent' : 'border-[#7a3b3b]') : 'border-line-strong'}`}
        />
      )}
      {reveal && (
        <div className={`flex gap-2.5 rounded-lg border px-3.5 py-3 text-[13.5px] leading-relaxed ${ok ? 'border-accent-line bg-accent-muted/40' : 'border-warn-line bg-warn-muted/50'}`} role="status">
          <Icon name={ok ? 'check' : 'x'} size={16} className={`mt-0.5 ${ok ? 'text-accent-ink' : 'text-warn'}`} />
          <div className="flex flex-col gap-1">
            <span className={ok ? 'font-medium text-accent-ink' : 'font-medium text-warn'}>{ok ? 'Correto' : 'Incorreto'}</span>
            {!ok && q.kind === 'input' && <span className="text-ink-2">Resposta aceita: <code className="inline-code">{q.accept[0]}</code></span>}
            {!ok && q.kind === 'order' && <span className="text-ink-2">Ordem correta: {q.items.join(' → ')}</span>}
            <span className="text-ink-2"><Md text={q.explanation} /></span>
            <span className="text-[12px] text-ink-3">Revise: {SECTION_TITLES[q.ref]}</span>
          </div>
        </div>
      )}
    </fieldset>
  )
}

function OrderInput({ items, onChange, locked, initialSet, reveal, correct }: { items: string[]; onChange: (v: string[]) => void; locked?: boolean; initialSet: boolean; reveal?: boolean; correct: string[] }) {
  const move = (i: number, d: number) => {
    const j = i + d
    if (j < 0 || j >= items.length) return
    const next = [...items]
    ;[next[i], next[j]] = [next[j], next[i]]
    onChange(next)
  }
  return (
    <div className="flex flex-col gap-2">
      <ol className="m-0 flex list-none flex-col gap-1.5 p-0">
        {items.map((it, i) => (
          <li key={it} className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-[14px] ${reveal ? (correct[i] === it ? 'border-accent-line' : 'border-[#7a3b3b]') : 'border-line'}`}>
            <span className="w-5 font-mono text-[12px] text-ink-3">{i + 1}</span>
            <span className="flex-1 text-ink"><Md text={it} /></span>
            {!locked && (
              <span className="flex gap-1">
                <button aria-label={`Mover “${it}” para cima`} disabled={i === 0} onClick={() => move(i, -1)} className="flex h-8 w-8 items-center justify-center rounded-md border border-line text-ink-2 hover:bg-surface-2 disabled:opacity-30"><Icon name="arrow" size={14} className="-rotate-90" /></button>
                <button aria-label={`Mover “${it}” para baixo`} disabled={i === items.length - 1} onClick={() => move(i, 1)} className="flex h-8 w-8 items-center justify-center rounded-md border border-line text-ink-2 hover:bg-surface-2 disabled:opacity-30"><Icon name="arrow" size={14} className="rotate-90" /></button>
              </span>
            )}
          </li>
        ))}
      </ol>
      {!initialSet && !locked && <Button className="w-fit" onClick={() => onChange(items)}>Confirmar esta ordem</Button>}
    </div>
  )
}

/** Exercícios de fixação: feedback imediato, sem nota. */
export function PracticeSet({ questions, onAnswer, doneIds }: { questions: Question[]; onAnswer: (q: Question, correct: boolean) => void; doneIds: string[] }) {
  const [vals, setVals] = useState<Record<string, AnswerValue>>({})
  const [checked, setChecked] = useState<Record<string, boolean>>({})
  const [seeds, setSeeds] = useState<Record<string, number>>({})
  return (
    <div className="flex flex-col gap-4">
      {questions.map((q, i) => (
        <div key={q.id} className="flex flex-col gap-3 rounded-xl border border-line bg-surface p-4 sm:p-5">
          <QuestionCard q={q} n={i + 1} seed={seeds[q.id] ?? 7} value={vals[q.id]} onChange={(v) => setVals({ ...vals, [q.id]: v })} locked={checked[q.id]} reveal={checked[q.id]} />
          <div className="flex items-center gap-3">
            {!checked[q.id] ? (
              <Button variant="primary" disabled={!isAnswered(q, vals[q.id])} onClick={() => { setChecked({ ...checked, [q.id]: true }); onAnswer(q, isCorrect(q, vals[q.id] ?? null)) }}>Verificar</Button>
            ) : (
              <Button onClick={() => { setChecked({ ...checked, [q.id]: false }); setVals({ ...vals, [q.id]: null }); setSeeds({ ...seeds, [q.id]: (seeds[q.id] ?? 7) + 1 }) }}>Tentar de novo</Button>
            )}
            {doneIds.includes(q.id) && <span className="flex items-center gap-1 text-[12px] text-ink-3"><Icon name="check" size={13} /> respondida</span>}
          </div>
        </div>
      ))}
    </div>
  )
}

/** Formulário de avaliação: sem feedback até o envio. */
export function AssessmentForm({ questions, seed, onSubmit, submitLabel = 'Enviar avaliação' }: { questions: Question[]; seed: number; onSubmit: (a: Record<string, AnswerValue>) => void; submitLabel?: string }) {
  const [vals, setVals] = useState<Record<string, AnswerValue>>({})
  const answered = questions.filter((q) => isAnswered(q, vals[q.id])).length
  const [confirm, setConfirm] = useState(false)
  return (
    <div className="flex flex-col gap-4">
      {questions.map((q, i) => (
        <div key={q.id} className="rounded-xl border border-line bg-surface p-4 sm:p-5">
          <QuestionCard q={q} n={i + 1} seed={seed} value={vals[q.id]} onChange={(v) => setVals({ ...vals, [q.id]: v })} />
        </div>
      ))}
      <div className="sticky bottom-3 z-10 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line-strong bg-surface/95 p-3 backdrop-blur sm:px-5">
        <span className="font-mono text-[13px] text-ink-2">{answered}/{questions.length} respondidas</span>
        {confirm && answered < questions.length ? (
          <span className="flex flex-wrap items-center gap-2 text-[13px] text-warn">
            {questions.length - answered} sem resposta contam como erro.
            <Button onClick={() => setConfirm(false)}>Voltar</Button>
            <Button variant="primary" onClick={() => onSubmit(vals)}>Enviar assim mesmo</Button>
          </span>
        ) : (
          <Button variant="primary" onClick={() => (answered < questions.length ? setConfirm(true) : onSubmit(vals))}>{submitLabel}</Button>
        )}
      </div>
    </div>
  )
}

/**
 * Resultado. Na aprovação, mostra a correção completa. Na reprovação, mostra
 * só o que revisar (seção e competência), para que a nova tentativa meça aprendizado, não memória do gabarito.
 */
export function ResultView({ questions, answers, result, ok, passPct }: { questions: Question[]; answers: Record<string, AnswerValue>; result: GradeResult; ok: boolean; passPct: number }) {
  const wrong = questions.filter((q) => !result.perQuestion.find((p) => p.id === q.id)!.correct)
  return (
    <div className="flex flex-col gap-4">
      <div className={`flex flex-col gap-2 rounded-xl border p-5 ${ok ? 'border-accent-line bg-accent-muted/30' : 'border-warn-line bg-warn-muted/40'}`} role="status">
        <span className={`text-[13px] font-semibold uppercase tracking-wide ${ok ? 'text-accent-ink' : 'text-warn'}`}>{ok ? 'Aprovado' : 'Não aprovado'}</span>
        <span className="font-mono text-[30px] leading-none text-ink">{result.pct}%</span>
        <span className="text-[13.5px] text-ink-2">
          {result.correct} de {result.total} corretas · mínimo {passPct}%{result.criticalFailed.length > 0 && <> · <strong className="text-warn">{result.criticalFailed.length} questão(ões) crítica(s) errada(s): reprovação automática</strong></>}
        </span>
      </div>
      {ok ? (
        <div className="flex flex-col gap-3">
          <span className="text-[14px] font-semibold text-ink">Correção</span>
          {questions.map((q, i) => (
            <div key={q.id} className="rounded-xl border border-line bg-surface p-4 sm:p-5">
              <QuestionCard q={q} n={i + 1} seed={0} value={answers[q.id]} onChange={() => {}} locked reveal />
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col gap-2 rounded-xl border border-line bg-surface p-5">
          <span className="text-[14px] font-semibold text-ink">O que revisar antes da próxima tentativa</span>
          <p className="m-0 text-[13px] text-ink-3">O gabarito não é exibido na reprovação. A próxima tentativa sorteia outras questões do banco.</p>
          <ul className="m-0 flex flex-col gap-1.5 pl-5 text-[13.5px] text-ink-2">
            {[...new Map(wrong.map((q) => [`${q.ref}|${q.competency}`, q])).values()].map((q) => (
              <li key={q.id}><strong className="text-ink">{SECTION_TITLES[q.ref]}</strong> · {competencyName(q.competency)}{q.critical && <span className="text-warn"> (tema crítico)</span>}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
