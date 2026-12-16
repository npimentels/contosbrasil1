import type { Question } from '../content/types'

/** Resposta do aluno para cada tipo de questão. */
export type AnswerValue = number | number[] | string[] | string | null

/** PRNG determinístico (mulberry32) para sorteios reproduzíveis em testes. */
export function rng(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function shuffle<T>(items: readonly T[], rand: () => number): T[] {
  const out = [...items]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

/**
 * Sorteia `count` questões do banco. Questões críticas são sempre incluídas
 * (até o limite), porque representam conhecimento de segurança obrigatório.
 */
export function drawQuestions(bank: readonly Question[], count: number, seed: number): Question[] {
  const rand = rng(seed)
  const critical = shuffle(
    bank.filter((q) => q.critical),
    rand,
  )
  const normal = shuffle(
    bank.filter((q) => !q.critical),
    rand,
  )
  const picked = [...critical.slice(0, count), ...normal].slice(0, Math.min(count, bank.length))
  return shuffle(picked, rand)
}

export function normalizeText(s: string): string {
  return s
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/\s+/g, ' ')
}

export function isCorrect(q: Question, a: AnswerValue): boolean {
  if (a === null || a === undefined) return false
  switch (q.kind) {
    case 'single':
      return a === q.answer
    case 'multi': {
      if (!Array.isArray(a)) return false
      const set = new Set(a as number[])
      return set.size === q.answer.length && q.answer.every((x) => set.has(x))
    }
    case 'order':
      return Array.isArray(a) && a.length === q.items.length && (a as string[]).every((x, i) => x === q.items[i])
    case 'input':
      return typeof a === 'string' && q.accept.some((acc) => normalizeText(acc) === normalizeText(a))
  }
}

export interface GradeResult {
  total: number
  correct: number
  pct: number
  criticalFailed: string[]
  perQuestion: { id: string; correct: boolean; competency: string; critical: boolean }[]
}

export function grade(questions: readonly Question[], answers: Record<string, AnswerValue>): GradeResult {
  const perQuestion = questions.map((q) => ({
    id: q.id,
    correct: isCorrect(q, answers[q.id] ?? null),
    competency: q.competency,
    critical: !!q.critical,
  }))
  const correct = perQuestion.filter((p) => p.correct).length
  const total = questions.length
  return {
    total,
    correct,
    pct: total === 0 ? 0 : Math.round((correct / total) * 100),
    criticalFailed: perQuestion.filter((p) => p.critical && !p.correct).map((p) => p.id),
    perQuestion,
  }
}

export type AssessmentKind = 'lesson' | 'exam'

export const PASS_RULES: Record<AssessmentKind, { minPct: number }> = {
  lesson: { minPct: 70 },
  exam: { minPct: 75 },
}

export function passed(kind: AssessmentKind, r: GradeResult, minPct = PASS_RULES[kind].minPct): boolean {
  return r.pct >= minPct && r.criticalFailed.length === 0
}

/** Competências em que o aluno errou, ordenadas pelo número de erros (base do plano de recuperação). */
export function weakCompetencies(r: GradeResult): { competency: string; misses: number }[] {
  const map = new Map<string, number>()
  for (const p of r.perQuestion) if (!p.correct) map.set(p.competency, (map.get(p.competency) ?? 0) + 1)
  return [...map.entries()].map(([competency, misses]) => ({ competency, misses })).sort((a, b) => b.misses - a.misses)
}
