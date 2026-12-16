import { useSyncExternalStore } from 'react'
import { DefaultScheduler, Rating } from 'ts-fsrs'
import { type AnswerValue, grade, passed, weakCompetencies } from '../engines/assessment'
import { addXp, XP } from '../engines/progression'
import type { Question } from '../content/types'
import { getLesson, getTrack } from '../content/trilhas'
import { type AppState, type Attempt, dayKey, initialState, loadState, migrate, saveState, STORAGE_KEY } from './state'
import { checkAchievements } from './selectors'

type Scheduler = Awaited<ReturnType<typeof DefaultScheduler>>
let scheduler: Scheduler | null = null

export async function initScheduler() {
  scheduler = await DefaultScheduler({ desiredRetention: 0.9, enableFuzz: true })
}

let state: AppState = typeof localStorage === 'undefined' ? initialState() : loadState()
const listeners = new Set<() => void>()

function set(next: AppState) {
  const withAch = checkAchievements(next, Date.now())
  state = withAch
  saveState(state)
  listeners.forEach((l) => l())
}

export function getState() {
  return state
}

export function useAppState(): AppState {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb)
      return () => listeners.delete(cb)
    },
    () => state,
  )
}

const now = () => Date.now()
const uid = () => Math.random().toString(36).slice(2, 10)

function lessonProg(s: AppState, id: string) {
  return s.lessons[id] ?? { sectionsSeen: [], practiceDone: [], attempts: 0, failsInRow: 0 }
}

function evidenceFromGrade(questions: readonly Question[], answersOk: { id: string; correct: boolean }[], source: string, weight: number) {
  const t = now()
  return answersOk.map((a) => ({
    competency: questions.find((q) => q.id === a.id)!.competency,
    value: a.correct ? 1 : 0,
    weight,
    at: t,
    source,
  }))
}

// ---------- ações ----------

export const actions = {
  setName(name: string) {
    set({ ...state, profile: { ...state.profile, name: name.trim() } })
  },

  visitLesson(lessonId: string) {
    const history = [{ lessonId, at: now() }, ...state.history.filter((h) => h.lessonId !== lessonId)].slice(0, 30)
    set({ ...state, history })
  },

  markSection(lessonId: string, key: string) {
    const lp = lessonProg(state, lessonId)
    if (lp.sectionsSeen.includes(key)) return
    set({ ...state, lessons: { ...state.lessons, [lessonId]: { ...lp, sectionsSeen: [...lp.sectionsSeen, key] } } })
  },

  practiceAnswered(lessonId: string, q: Question, correct: boolean) {
    const lp = lessonProg(state, lessonId)
    const first = !lp.practiceDone.includes(q.id)
    let xp = state.xp
    if (correct) xp = addXp(xp, { key: `practice:${q.id}`, xp: XP.practiceCorrect, at: now(), label: 'Exercício de fixação' })
    set({
      ...state,
      xp,
      lessons: { ...state.lessons, [lessonId]: { ...lp, practiceDone: first ? [...lp.practiceDone, q.id] : lp.practiceDone } },
      evidence: [...state.evidence, { competency: q.competency, value: correct ? 1 : 0, weight: 0.5, at: now(), source: `practice:${q.id}` }],
    })
  },

  reviewRecoverySection(lessonId: string, key: string) {
    const lp = lessonProg(state, lessonId)
    if (!lp.recovery || lp.recovery.reviewed.includes(key)) return
    set({ ...state, lessons: { ...state.lessons, [lessonId]: { ...lp, recovery: { ...lp.recovery, reviewed: [...lp.recovery.reviewed, key] } } } })
  },

  submitLessonAssessment(lessonId: string, questions: Question[], answers: Record<string, AnswerValue>) {
    const lesson = getLesson(lessonId)!
    const r = grade(questions, answers)
    const ok = passed('lesson', r)
    const lp = lessonProg(state, lessonId)
    const t = now()
    const attempt: Attempt = { id: uid(), kind: 'lesson', refId: lessonId, at: t, pct: r.pct, passed: ok, criticalFailed: r.criticalFailed.length > 0, weak: weakCompetencies(r).map((w) => w.competency) }
    const failsInRow = ok ? 0 : lp.failsInRow + 1
    let recovery = ok ? undefined : lp.recovery
    if (!ok && failsInRow >= 2) {
      const sections = [...new Set(questions.filter((q) => r.perQuestion.find((p) => p.id === q.id && !p.correct)).map((q) => q.ref as string))]
      recovery = { sections, reviewed: [], weak: attempt.weak, createdAt: t }
    }
    let xp = state.xp
    let cards = state.cards
    if (ok) {
      xp = addXp(xp, { key: `lesson:${lessonId}`, xp: XP.lessonPassed(lesson.durationMin), at: t, label: `Aula aprovada: ${lesson.title}` })
      cards = { ...cards }
      for (const g of lesson.glossary) {
        const id = `g:${lessonId}:${g.term}`
        if (!cards[id] && scheduler) {
          const c = scheduler.newCard({ now: new Date(t) })
          cards[id] = { data: c as unknown as Record<string, unknown>, front: g.term, back: g.def, lessonId, due: t }
        }
      }
    }
    set({
      ...state,
      xp,
      cards,
      attempts: [attempt, ...state.attempts],
      evidence: [...state.evidence, ...evidenceFromGrade(questions, r.perQuestion, `lesson:${lessonId}`, 1)],
      lessons: {
        ...state.lessons,
        [lessonId]: { ...lp, attempts: lp.attempts + 1, failsInRow, recovery, bestPct: Math.max(lp.bestPct ?? 0, r.pct), passedAt: lp.passedAt ?? (ok ? t : undefined) },
      },
    })
    return { result: r, passed: ok, recoveryRequired: !!recovery }
  },

  submitExam(trackId: string, questions: Question[], answers: Record<string, AnswerValue>) {
    const track = getTrack(trackId)!
    const r = grade(questions, answers)
    const ok = passed('exam', r, track.exam!.passPct)
    const t = now()
    const prev = state.exams[trackId] ?? { best: 0, attempts: 0 }
    let xp = state.xp
    if (ok) xp = addXp(xp, { key: `exam:${trackId}`, xp: XP.examPassed, at: t, label: `Prova aprovada: Trilha ${track.number}` })
    set({
      ...state,
      xp,
      attempts: [{ id: uid(), kind: 'exam', refId: trackId, at: t, pct: r.pct, passed: ok, criticalFailed: r.criticalFailed.length > 0, weak: weakCompetencies(r).map((w) => w.competency) }, ...state.attempts],
      evidence: [...state.evidence, ...evidenceFromGrade(questions, r.perQuestion, `exam:${trackId}`, 1)],
      exams: { ...state.exams, [trackId]: { attempts: prev.attempts + 1, best: Math.max(prev.best, r.pct), passedAt: prev.passedAt ?? (ok ? t : undefined), lastFailAt: ok ? prev.lastFailAt : t } },
    })
    return { result: r, passed: ok }
  },

  submitRandomQuiz(questions: Question[], answers: Record<string, AnswerValue>) {
    const r = grade(questions, answers)
    set({
      ...state,
      attempts: [{ id: uid(), kind: 'random', refId: 'aleatorio', at: now(), pct: r.pct, passed: r.pct >= 70, criticalFailed: r.criticalFailed.length > 0, weak: weakCompetencies(r).map((w) => w.competency) }, ...state.attempts],
      evidence: [...state.evidence, ...evidenceFromGrade(questions, r.perQuestion, 'random', 1)],
    })
    return r
  },

  labResult(labId: string, pct: number, ok: boolean, competencies: string[], level: keyof typeof XP.labPassed) {
    const t = now()
    const prev = state.labs[labId] ?? { best: 0, runs: 0 }
    const xp = ok
      ? prev.passedAt
        ? addXp(state.xp, { key: `lab:${labId}:${dayKey(t)}`, xp: Math.round(XP.labPassed[level] * XP.labRepeatPct), at: t, label: 'Laboratório (repetição)' })
        : addXp(state.xp, { key: `lab:${labId}`, xp: XP.labPassed[level], at: t, label: 'Laboratório aprovado' })
      : state.xp
    set({
      ...state,
      xp,
      labs: { ...state.labs, [labId]: { runs: prev.runs + 1, best: Math.max(prev.best, pct), passedAt: prev.passedAt ?? (ok ? t : undefined) } },
      evidence: [...state.evidence, ...competencies.map((c) => ({ competency: c, value: pct / 100, weight: 3, at: t, source: `lab:${labId}` }))],
    })
  },

  simResult(scenarioId: string, score: number, solved: boolean, hintShown: boolean, competencies: string[], level: keyof typeof XP.simSolved) {
    const t = now()
    const prev = state.sims[scenarioId] ?? { best: 0, runs: 0 }
    const base = Math.round((XP.simSolved[level] * score) / 100)
    const xp = solved
      ? prev.solvedAt
        ? addXp(state.xp, { key: `sim:${scenarioId}:${dayKey(t)}`, xp: Math.round(base * XP.labRepeatPct), at: t, label: 'Simulação (repetição)' })
        : addXp(state.xp, { key: `sim:${scenarioId}`, xp: base, at: t, label: 'Chamado simulado resolvido' })
      : state.xp
    set({
      ...state,
      xp,
      sims: { ...state.sims, [scenarioId]: { runs: prev.runs + 1, best: Math.max(prev.best, score), solvedAt: prev.solvedAt ?? (solved ? t : undefined), noHint: prev.noHint || (solved && !hintShown) } },
      evidence: [...state.evidence, ...competencies.map((c) => ({ competency: c, value: score / 100, weight: 3, at: t, source: `sim:${scenarioId}` }))],
    })
  },

  reviewCard(cardId: string, g: 1 | 2 | 3 | 4) {
    const stored = state.cards[cardId]
    if (!stored || !scheduler) return
    const d = stored.data as Record<string, unknown>
    const card = { ...d, dueAt: new Date(d.dueAt as string), lastReviewAt: d.lastReviewAt ? new Date(d.lastReviewAt as string) : null }
    const t = now()
    const gradeMap = { 1: Rating.Again, 2: Rating.Hard, 3: Rating.Good, 4: Rating.Easy } as const
    const res = scheduler.review({ card: card as never, grade: gradeMap[g], now: new Date(t) })
    const next = res.card as unknown as Record<string, unknown> & { dueAt: Date }
    const dk = dayKey(t)
    const reviewDays = { ...state.reviewDays, [dk]: (state.reviewDays[dk] ?? 0) + 1 }
    let xp = state.xp
    if (reviewDays[dk] >= 10) xp = addXp(xp, { key: `review:${dk}`, xp: XP.dailyReview, at: t, label: 'Revisão diária' })
    set({
      ...state,
      xp,
      reviewDays,
      cards: { ...state.cards, [cardId]: { ...stored, data: JSON.parse(JSON.stringify(next)), due: next.dueAt.getTime() } },
    })
  },

  toggleFavorite(key: string) {
    const favorites = state.favorites.includes(key) ? state.favorites.filter((f) => f !== key) : [key, ...state.favorites]
    set({ ...state, favorites })
  },

  setNote(lessonId: string, text: string) {
    set({ ...state, notes: { ...state.notes, [lessonId]: text } })
  },

  exportJson(): string {
    return JSON.stringify(state, null, 2)
  },

  importJson(text: string) {
    const next = migrate(JSON.parse(text))
    set(next)
  },

  reset() {
    localStorage.removeItem(STORAGE_KEY)
    set(initialState())
  },
}
