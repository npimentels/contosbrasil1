import type { Evidence } from '../engines/mastery'
import type { XpEvent } from '../engines/progression'

/** Cartão FSRS serializado (datas como ISO string). */
export interface StoredCard {
  data: Record<string, unknown>
  front: string
  back: string
  lessonId: string
  due: number
}

export interface Attempt {
  id: string
  kind: 'lesson' | 'exam' | 'random'
  refId: string
  at: number
  pct: number
  passed: boolean
  criticalFailed: boolean
  weak: string[]
}

export interface LessonProgress {
  sectionsSeen: string[]
  practiceDone: string[]
  passedAt?: number
  bestPct?: number
  attempts: number
  failsInRow: number
  /** Plano de recuperação ativo: seções a revisar antes da nova tentativa. */
  recovery?: { sections: string[]; reviewed: string[]; weak: string[]; createdAt: number }
}

export interface AppState {
  version: 1
  profile: { name: string; createdAt: number }
  lessons: Record<string, LessonProgress>
  attempts: Attempt[]
  evidence: Evidence[]
  xp: Record<string, XpEvent>
  cards: Record<string, StoredCard>
  reviewDays: Record<string, number> // yyyy-mm-dd → cartões revisados
  notes: Record<string, string>
  favorites: string[]
  history: { lessonId: string; at: number }[]
  labs: Record<string, { passedAt?: number; best: number; runs: number }>
  sims: Record<string, { solvedAt?: number; best: number; runs: number; noHint?: boolean }>
  exams: Record<string, { passedAt?: number; best: number; lastFailAt?: number; attempts: number }>
  achievements: Record<string, number>
}

export const STORAGE_KEY = 'technical-path:v1'

export function initialState(now = Date.now()): AppState {
  return {
    version: 1,
    profile: { name: '', createdAt: now },
    lessons: {},
    attempts: [],
    evidence: [],
    xp: {},
    cards: {},
    reviewDays: {},
    notes: {},
    favorites: [],
    history: [],
    labs: {},
    sims: {},
    exams: {},
    achievements: {},
  }
}

export function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return initialState()
    return migrate(JSON.parse(raw))
  } catch {
    return initialState()
  }
}

/** Preenche campos ausentes (versões futuras do formato podem adicionar campos). */
export function migrate(data: unknown): AppState {
  const base = initialState()
  if (!data || typeof data !== 'object') return base
  const d = data as Partial<AppState>
  if (d.version !== 1) throw new Error('Formato de progresso desconhecido')
  return { ...base, ...d, profile: { ...base.profile, ...(d.profile ?? {}) } }
}

export function saveState(s: AppState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(s))
  } catch {
    // armazenamento cheio ou bloqueado: a interface avisa via exportação manual
  }
}

export function dayKey(t: number): string {
  const d = new Date(t)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}
