/**
 * Progressão: XP motiva, mas não libera nível. Cada nível tem critérios de
 * competência (provas, laboratórios, simulações, domínio das competências essenciais).
 */

export interface XpEvent {
  key: string // chave idempotente "origem:id" — o mesmo feito nunca conta duas vezes
  xp: number
  at: number
  label: string
}

export const XP = {
  lessonPassed: (durationMin: number) => Math.min(100, Math.max(50, Math.round(durationMin * 2))),
  practiceCorrect: 5,
  labPassed: { basico: 100, intermediario: 200, avancado: 300 } as const,
  labRepeatPct: 0.1,
  simSolved: { basico: 150, intermediario: 250, avancado: 400 } as const,
  examPassed: 500,
  dailyReview: 20,
  proficiencyFactor: 0.5,
}

/** Adiciona o evento somente se a chave ainda não existir. Retorna o novo mapa (imutável). */
export function addXp(events: Record<string, XpEvent>, ev: XpEvent): Record<string, XpEvent> {
  if (events[ev.key]) return events
  return { ...events, [ev.key]: ev }
}

export function totalXp(events: Record<string, XpEvent>): number {
  return Object.values(events).reduce((s, e) => s + e.xp, 0)
}

export interface ProgressSnapshot {
  examsPassed: ReadonlySet<string> // ids de trilhas com prova aprovada
  labsPassed: ReadonlySet<string>
  simsSolvedByLevel: Readonly<Record<'basico' | 'intermediario' | 'avancado', number>>
  essentialMastered: { mastered: number; total: number }
  capstoneDone: boolean
  mockExamN1Pct: number | null
}

export interface Criterion {
  label: string
  met: boolean
}

export interface LevelDef {
  n: number
  title: string
  criteria: (s: ProgressSnapshot) => Criterion[]
}

const exam = (s: ProgressSnapshot, id: string, label: string): Criterion => ({
  label: `Prova da ${label} aprovada`,
  met: s.examsPassed.has(id),
})

export const LEVELS: LevelDef[] = [
  { n: 1, title: 'Iniciante em TI', criteria: () => [] },
  { n: 2, title: 'Fundamentos de Hardware', criteria: (s) => [exam(s, 't01', 'Trilha 01')] },
  {
    n: 3,
    title: 'Técnico de Informática',
    criteria: (s) => [
      exam(s, 't02', 'Trilha 02'),
      exam(s, 't03', 'Trilha 03'),
      { label: 'Laboratório "Montagem virtual de PC" aprovado', met: s.labsPassed.has('pc-builder') },
    ],
  },
  {
    n: 4,
    title: 'Suporte Técnico Júnior',
    criteria: (s) => [
      exam(s, 't04', 'Trilha 04'),
      { label: 'Laboratório "Configuração IP e sub-redes" aprovado', met: s.labsPassed.has('ip-config') },
    ],
  },
  {
    n: 5,
    title: 'Help Desk N1',
    criteria: (s) => [
      exam(s, 't06', 'Trilha 06'),
      exam(s, 't07', 'Trilha 07'),
      {
        label: `Todas as competências essenciais dominadas (${s.essentialMastered.mastered}/${s.essentialMastered.total})`,
        met: s.essentialMastered.total > 0 && s.essentialMastered.mastered === s.essentialMastered.total,
      },
      { label: `10 simulações básicas resolvidas (${s.simsSolvedByLevel.basico}/10)`, met: s.simsSolvedByLevel.basico >= 10 },
    ],
  },
  {
    n: 6,
    title: 'Analista de Suporte',
    criteria: (s) => [
      exam(s, 't05', 'Trilha 05'),
      exam(s, 't08', 'Trilha 08'),
      exam(s, 't09', 'Trilha 09'),
      { label: 'Simulado profissional N1 com 80% ou mais', met: (s.mockExamN1Pct ?? 0) >= 80 },
    ],
  },
  {
    n: 7,
    title: 'Suporte N2',
    criteria: (s) => [
      exam(s, 't10', 'Trilha 10'),
      { label: `5 simulações avançadas resolvidas (${s.simsSolvedByLevel.avancado}/5)`, met: s.simsSolvedByLevel.avancado >= 5 },
    ],
  },
  {
    n: 8,
    title: 'Especialista em Infraestrutura',
    criteria: (s) => [{ label: 'Projeto final de infraestrutura concluído', met: s.capstoneDone }],
  },
]

/** Nível atual: o maior n tal que os critérios de todos os níveis até n estão cumpridos. */
export function currentLevel(s: ProgressSnapshot): { level: LevelDef; next: LevelDef | null; nextCriteria: Criterion[] } {
  let level = LEVELS[0]
  for (const l of LEVELS) {
    if (l.criteria(s).every((c) => c.met)) level = l
    else break
  }
  const next = LEVELS.find((l) => l.n === level.n + 1) ?? null
  return { level, next, nextCriteria: next ? next.criteria(s) : [] }
}
