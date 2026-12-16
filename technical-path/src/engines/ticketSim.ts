/**
 * Motor das simulações de chamado.
 *
 * O cenário guarda o estado oculto (causa raiz) apenas implicitamente: nas
 * respostas das ações e nas conclusões. O aluno vê só o que perguntou ou testou.
 * Ações consomem minutos do SLA; algumas só aparecem depois de outras.
 */

export type SimLevel = 'basico' | 'intermediario' | 'avancado'

export interface SimAction {
  id: string
  group: 'perguntar' | 'testar' | 'agir'
  label: string
  minutes: number
  response: string
  /** Exibe a resposta como saída de terminal. */
  mono?: boolean
  /** Só aparece depois que todas estas ações foram executadas. */
  requires?: string[]
  /** Ação inadequada para o N1 ou insegura (ex.: pedir senha). Zera o item de segurança. */
  unsafe?: boolean
  /** Inseguro se executado ANTES destas ações (ex.: desbloquear conta antes de verificar identidade). */
  unsafeUnless?: string[]
  /** Ação de comunicação com o usuário (conta para o item de comunicação). */
  communicates?: boolean
  /** Resposta alternativa quando as ações listadas NÃO foram feitas antes desta. */
  alt?: { unless: string[]; response: string }
}

export interface SimConclusion {
  id: string
  label: string
  correct: boolean
  feedback: string
  /** Ações de validação exigidas para crédito total (ex.: confirmar com o usuário). */
  validation?: string[]
}

export interface Scenario {
  id: string
  title: string
  level: SimLevel
  track: string
  competencies: string[]
  priority: string
  slaMinutes: number
  /** Tempo de uma investigação eficiente, para o item de eficiência da rubrica. */
  optimalMinutes: number
  user: { name: string; dept: string; ext: string; initials: string }
  opening: string
  actions: SimAction[]
  conclusions: SimConclusion[]
  hint?: { afterActions: number; text: string }
  /** Palavras que indicam que a causa raiz foi registrada corretamente. */
  causeKeywords: string[]
  explanation: string
}

export interface TicketRecord {
  sintoma: string
  testes: string
  causa: string
  solucao: string
}

export interface SimRunState {
  done: string[]
  conclusion: string | null
  record: TicketRecord | null
  hintShown: boolean
}

export const emptyRun = (): SimRunState => ({ done: [], conclusion: null, record: null, hintShown: false })

export function availableActions(s: Scenario, run: SimRunState): SimAction[] {
  return s.actions.filter((a) => !a.requires || a.requires.every((r) => run.done.includes(r)))
}

/** Resposta efetiva da ação, considerando o que foi feito antes dela. */
export function responseFor(s: Scenario, run: SimRunState, actionId: string): string {
  const a = s.actions.find((x) => x.id === actionId)
  if (!a) return ''
  if (!a.alt) return a.response
  const at = run.done.indexOf(actionId)
  const ok = a.alt.unless.every((r) => {
    const i = run.done.indexOf(r)
    return i >= 0 && (at < 0 || i < at)
  })
  return ok ? a.response : a.alt.response
}

export function minutesSpent(s: Scenario, run: SimRunState): number {
  return run.done.reduce((sum, id) => sum + (s.actions.find((a) => a.id === id)?.minutes ?? 0), 0)
}

export function canShowHint(s: Scenario, run: SimRunState): boolean {
  return s.level === 'basico' && !!s.hint && run.done.length >= s.hint.afterActions && !run.conclusion
}

export interface RubricItem {
  key: 'diagnostico' | 'eficiencia' | 'validacao' | 'comunicacao' | 'registro' | 'seguranca'
  label: string
  max: number
  got: number
  note: string
}

export function unsafeActions(s: Scenario, run: SimRunState): SimAction[] {
  return s.actions.filter((a) => {
    const at = run.done.indexOf(a.id)
    if (at < 0) return false
    if (a.unsafe) return true
    return !!a.unsafeUnless && !a.unsafeUnless.every((r) => {
      const i = run.done.indexOf(r)
      return i >= 0 && i < at
    })
  })
}

const norm = (t: string) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')

export function scoreRun(s: Scenario, run: SimRunState): { items: RubricItem[]; total: number; solved: boolean } {
  const c = s.conclusions.find((x) => x.id === run.conclusion)
  const mins = minutesSpent(s, run)
  const correct = !!c?.correct
  const validationOk = !!c?.correct && (c.validation ?? []).every((v) => run.done.includes(v))
  const communicated = s.actions.some((a) => a.communicates && run.done.includes(a.id))
  const unsafe = unsafeActions(s, run)
  const r = run.record
  const fieldsOk = !!r && [r.sintoma, r.testes, r.causa, r.solucao].every((f) => f.trim().length >= 10)
  const causeOk = !!r && s.causeKeywords.some((k) => norm(r.causa).includes(norm(k)))
  const eff = mins <= s.optimalMinutes * 1.5 ? 15 : mins <= s.optimalMinutes * 2.5 ? 8 : 0
  const items: RubricItem[] = [
    { key: 'diagnostico', label: 'Diagnóstico correto', max: 40, got: correct ? 40 : 0, note: correct ? 'Causa raiz identificada.' : 'Conclusão incompatível com as evidências.' },
    { key: 'eficiencia', label: 'Eficiência (SLA)', max: 15, got: correct ? eff : 0, note: `${mins} min usados; investigação eficiente ≈ ${s.optimalMinutes} min.` },
    { key: 'validacao', label: 'Validação com o usuário', max: 15, got: validationOk ? 15 : 0, note: validationOk ? 'Solução confirmada antes de encerrar.' : 'Faltou confirmar que o problema foi resolvido.' },
    { key: 'comunicacao', label: 'Comunicação', max: 10, got: communicated ? 10 : 0, note: communicated ? 'Usuário mantido informado.' : 'Nenhuma ação de comunicação com o usuário.' },
    { key: 'registro', label: 'Registro do chamado', max: 15, got: (fieldsOk ? 8 : 0) + (causeOk ? 7 : 0), note: !fieldsOk ? 'Preencha os quatro campos com detalhes (mín. 10 caracteres).' : causeOk ? 'Registro completo e com causa raiz.' : 'A causa registrada não corresponde à causa raiz.' },
    { key: 'seguranca', label: 'Segurança e conformidade', max: 5, got: unsafe.length ? 0 : 5, note: unsafe.length ? `Ação inadequada: ${unsafe.map((a) => a.label).join('; ')}.` : 'Nenhuma ação insegura.' },
  ]
  const total = items.reduce((s2, i) => s2 + i.got, 0)
  return { items, total, solved: correct && total >= 70 }
}
