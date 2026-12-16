/**
 * Domínio por competência.
 *
 * Cada resposta, laboratório ou simulação gera uma evidência (valor 0..1, peso).
 * A pontuação é a média ponderada das evidências, com peso maior para as recentes
 * (meia-vida de 45 dias). Sem evidência nova por mais de 30 dias, o domínio decai
 * lentamente, e a competência volta para a fila de revisão.
 */

export interface Evidence {
  competency: string
  value: number // 0..1
  weight: number // questão = 1, exercício = 0.5, lab/simulação = 3
  at: number // epoch ms
  source: string
}

export type MasteryState = 'dominado' | 'consolidando' | 'revisar' | 'nao-avaliado'

export interface Mastery {
  competency: string
  score: number // 0..100
  state: MasteryState
  evidenceWeight: number
  lastAt: number | null
}

const DAY = 86_400_000
export const RECENCY_HALF_LIFE_DAYS = 45
export const DECAY_GRACE_DAYS = 30
export const DECAY_HALF_LIFE_DAYS = 180
/** Peso mínimo de evidências para que uma competência possa ser considerada dominada. */
export const MIN_WEIGHT_FOR_MASTERY = 3

export function computeMastery(competency: string, evidence: readonly Evidence[], now: number): Mastery {
  const ev = evidence.filter((e) => e.competency === competency)
  if (ev.length === 0) return { competency, score: 0, state: 'nao-avaliado', evidenceWeight: 0, lastAt: null }
  let num = 0
  let den = 0
  let lastAt = 0
  let evidenceWeight = 0
  for (const e of ev) {
    const ageDays = Math.max(0, (now - e.at) / DAY)
    const r = Math.pow(0.5, ageDays / RECENCY_HALF_LIFE_DAYS)
    num += e.weight * r * e.value
    den += e.weight * r
    evidenceWeight += e.weight
    lastAt = Math.max(lastAt, e.at)
  }
  let score = den > 0 ? (num / den) * 100 : 0
  const idleDays = (now - lastAt) / DAY
  if (idleDays > DECAY_GRACE_DAYS) score *= Math.pow(0.5, (idleDays - DECAY_GRACE_DAYS) / DECAY_HALF_LIFE_DAYS)
  score = Math.round(score)
  let state: MasteryState
  if (score >= 80 && evidenceWeight >= MIN_WEIGHT_FOR_MASTERY) state = 'dominado'
  else if (score >= 60) state = 'consolidando'
  else state = 'revisar'
  return { competency, score, state, evidenceWeight, lastAt }
}

export function computeAll(competencies: readonly string[], evidence: readonly Evidence[], now: number): Mastery[] {
  return competencies.map((c) => computeMastery(c, evidence, now))
}
