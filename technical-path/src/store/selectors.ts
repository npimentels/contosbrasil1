import { COMPETENCIES } from '../content/competencias'
import { ALL_LESSONS, getLesson, getTrack, TRACKS } from '../content/trilhas'
import type { Lesson, Track } from '../content/types'
import { SCENARIOS } from '../content/simulacoes'
import { computeAll, type Mastery } from '../engines/mastery'
import { currentLevel, totalXp, type ProgressSnapshot } from '../engines/progression'
import type { AppState } from './state'

export const EXAM_COOLDOWN_MS = 24 * 3600 * 1000

// ---------- trilhas e aulas ----------

export function trackUnlocked(s: AppState, t: Track): boolean {
  return t.prerequisites.every((p) => !!s.exams[p]?.passedAt)
}

export function lessonPassed(s: AppState, id: string) {
  return !!s.lessons[id]?.passedAt
}

export function lessonUnlocked(s: AppState, l: Lesson): boolean {
  const t = getTrack(l.trackId)!
  if (!trackUnlocked(s, t)) return false
  const idx = t.lessons.findIndex((x) => x.id === l.id)
  return idx === 0 || lessonPassed(s, t.lessons[idx - 1].id)
}

export type LessonStatus = 'bloqueada' | 'disponivel' | 'em-andamento' | 'aprovada'
export function lessonStatus(s: AppState, l: Lesson): LessonStatus {
  if (lessonPassed(s, l.id)) return 'aprovada'
  if (!lessonUnlocked(s, l)) return 'bloqueada'
  const p = s.lessons[l.id]
  return p && (p.sectionsSeen.length > 0 || p.attempts > 0) ? 'em-andamento' : 'disponivel'
}

export function trackProgress(s: AppState, t: Track) {
  const total = t.lessons.length
  const done = t.lessons.filter((l) => lessonPassed(s, l.id)).length
  return { total, done, pct: total ? Math.round((done / total) * 100) : 0 }
}

export type TrackStatus = 'planejada' | 'bloqueada' | 'liberada' | 'em-curso' | 'concluida'
export function trackStatus(s: AppState, t: Track): TrackStatus {
  if (t.planned) return 'planejada'
  if (s.exams[t.id]?.passedAt) return 'concluida'
  if (!trackUnlocked(s, t)) return 'bloqueada'
  return trackProgress(s, t).done > 0 ? 'em-curso' : 'liberada'
}

/** Prova liberada: todas as aulas aprovadas, labs exigidos aprovados e fora do intervalo após reprovação. */
export function examState(s: AppState, t: Track, now: number) {
  if (!t.exam) return { available: false, reasons: ['A prova será publicada quando todos os módulos da trilha estiverem disponíveis.'] }
  const reasons: string[] = []
  const pending = t.lessons.filter((l) => !lessonPassed(s, l.id))
  if (pending.length) reasons.push(`Aprovação em todas as aulas (faltam ${pending.length}).`)
  for (const lab of t.exam.requiredLabs) if (!s.labs[lab]?.passedAt) reasons.push(`Laboratório “${LABS.find((x) => x.id === lab)?.title ?? lab}” aprovado.`)
  const e = s.exams[t.id]
  if (e?.lastFailAt && !e.passedAt && now - e.lastFailAt < EXAM_COOLDOWN_MS) {
    const h = Math.ceil((EXAM_COOLDOWN_MS - (now - e.lastFailAt)) / 3600000)
    reasons.push(`Intervalo após reprovação: nova tentativa em ~${h} h. Use esse tempo para revisar as competências indicadas.`)
  }
  return { available: reasons.length === 0, reasons }
}

// ---------- laboratórios e simulações ----------

export interface LabMeta {
  id: string
  title: string
  track: string
  level: 'basico' | 'intermediario' | 'avancado'
  competencies: string[]
  description: string
  requiresLesson: string
}

export const LABS: LabMeta[] = [
  { id: 'bases', title: 'Conversão de bases numéricas', track: 't01', level: 'basico', competencies: ['C01'], description: '12 conversões aleatórias entre decimal, binário e hexadecimal, sem calculadora. Aprovação com 80%.', requiresLesson: 't01-l02' },
  { id: 'ip-config', title: 'Configuração IP e sub-redes', track: 't04', level: 'intermediario', competencies: ['C15', 'C16'], description: 'Calcule redes, broadcast e faixas de hosts. Depois, corrija a configuração de 3 estações com problemas.', requiresLesson: 't01-l03' },
  { id: 'pc-builder', title: 'Montagem virtual de PC', track: 't02', level: 'intermediario', competencies: ['C04', 'C05'], description: 'Monte dois computadores para necessidades reais, com verificação de soquete, memória, formato, vídeo, cooler e fonte.', requiresLesson: 't02-l05' },
]

export function labUnlocked(s: AppState, lab: LabMeta) {
  // Quem já foi aprovado no laboratório (ex.: antes de uma mudança de pré-requisito) mantém o acesso.
  return lessonPassed(s, lab.requiresLesson) || !!s.labs[lab.id]?.passedAt
}

export const SIM_REQUIRES_LESSON = 't06-l01'
export function simsUnlocked(s: AppState) {
  return lessonPassed(s, SIM_REQUIRES_LESSON)
}

// ---------- progressão ----------

const ESSENTIAL = COMPETENCIES.filter((c) => c.relevance === 'E').map((c) => c.id)

export function masteryAll(s: AppState, now: number): Mastery[] {
  return computeAll(
    COMPETENCIES.map((c) => c.id),
    s.evidence,
    now,
  )
}

export function snapshot(s: AppState, now: number): ProgressSnapshot {
  const m = masteryAll(s, now)
  const solved = { basico: 0, intermediario: 0, avancado: 0 }
  for (const sc of SCENARIOS) if (s.sims[sc.id]?.solvedAt) solved[sc.level]++
  return {
    examsPassed: new Set(Object.entries(s.exams).filter(([, e]) => e.passedAt).map(([k]) => k)),
    labsPassed: new Set(Object.entries(s.labs).filter(([, l]) => l.passedAt).map(([k]) => k)),
    simsSolvedByLevel: solved,
    essentialMastered: { mastered: m.filter((x) => (ESSENTIAL as string[]).includes(x.competency) && x.state === 'dominado').length, total: ESSENTIAL.length },
    capstoneDone: false,
    mockExamN1Pct: null,
  }
}

export function levelInfo(s: AppState, now: number) {
  return { ...currentLevel(snapshot(s, now)), xp: totalXp(s.xp) }
}

export function dueCards(s: AppState, now: number) {
  return Object.entries(s.cards)
    .filter(([, c]) => c.due <= now)
    .map(([id, c]) => ({ id, ...c }))
}

// ---------- conquistas ----------

export interface AchievementDef {
  id: string
  title: string
  description: string
  test: (s: AppState) => boolean
}

export const ACHIEVEMENTS: AchievementDef[] = [
  { id: 'primeira-aula', title: 'Primeiro passo', description: 'Ser aprovado na primeira aula.', test: (s) => Object.values(s.lessons).some((l) => l.passedAt) },
  { id: 'gabarito', title: 'Gabarito', description: 'Tirar 100% em uma avaliação de aula.', test: (s) => s.attempts.some((a) => a.kind === 'lesson' && a.pct === 100) },
  { id: 'persistencia', title: 'Persistência', description: 'Ser aprovado em uma aula depois de cumprir um plano de recuperação.', test: (s) => s.attempts.some((a) => a.kind === 'lesson' && !a.passed) && Object.entries(s.lessons).some(([, l]) => l.passedAt && l.attempts >= 3) },
  { id: 'binario', title: 'Fluente em binário', description: 'Laboratório de bases numéricas com 100%.', test: (s) => (s.labs['bases']?.best ?? 0) === 100 },
  { id: 'trilha-01', title: 'Fundamentos sólidos', description: 'Aprovação na prova da Trilha 01.', test: (s) => !!s.exams['t01']?.passedAt },
  { id: 'trilha-02', title: 'Mãos no hardware', description: 'Aprovação na prova da Trilha 02.', test: (s) => !!s.exams['t02']?.passedAt },
  { id: 'trilha-03', title: 'Sistema sob controle', description: 'Aprovação na prova da Trilha 03.', test: (s) => !!s.exams['t03']?.passedAt },
  { id: 'escada-recuperacao', title: 'Degrau por degrau', description: 'Resolver o chamado de loop após atualização com nota de 80 ou mais.', test: (s) => !!s.sims['loop-pos-atualizacao']?.solvedAt && (s.sims['loop-pos-atualizacao']?.best ?? 0) >= 80 },
  { id: 'dados-salvos', title: 'Dados em primeiro lugar', description: 'Resolver o chamado de disco falhando com nota de 80 ou mais.', test: (s) => !!s.sims['disco-falhando']?.solvedAt && (s.sims['disco-falhando']?.best ?? 0) >= 80 },
  { id: 'montador', title: 'Bancada virtual', description: 'Concluir as duas missões de montagem de PC.', test: (s) => !!s.labs['pc-builder']?.passedAt },
  { id: 'sub-redes', title: 'Endereçamento em dia', description: 'Aprovação no laboratório de configuração IP.', test: (s) => !!s.labs['ip-config']?.passedAt },
  { id: 'causa-raiz', title: 'Causa raiz', description: 'Resolver o primeiro chamado simulado.', test: (s) => Object.values(s.sims).some((x) => x.solvedAt) },
  { id: 'sem-dicas', title: 'Sem rodinhas', description: 'Resolver um chamado básico sem ver a dica.', test: (s) => Object.values(s.sims).some((x) => x.noHint) },
  { id: 'identidade', title: 'Porta bem trancada', description: 'Resolver o chamado de conta bloqueada sem nenhuma ação insegura.', test: (s) => (s.sims['conta-bloqueada']?.best ?? 0) >= 95 },
  { id: 'revisao-7', title: 'Constância', description: 'Revisar flashcards em 7 dias diferentes.', test: (s) => Object.keys(s.reviewDays).length >= 7 },
]

export function checkAchievements(s: AppState, now: number): AppState {
  let changed = false
  const achievements = { ...s.achievements }
  for (const a of ACHIEVEMENTS)
    if (!achievements[a.id] && a.test(s)) {
      achievements[a.id] = now
      changed = true
    }
  return changed ? { ...s, achievements } : s
}

// ---------- recomendações (regras transparentes) ----------

export interface Recommendation {
  kind: 'revisao' | 'recuperacao' | 'aula' | 'prova' | 'lab' | 'simulacao' | 'competencia'
  title: string
  detail: string
  href: string
}

export function recommendations(s: AppState, now: number): Recommendation[] {
  const out: Recommendation[] = []
  for (const [id, lp] of Object.entries(s.lessons))
    if (lp.recovery) {
      const l = getLesson(id)!
      out.push({ kind: 'recuperacao', title: `Plano de recuperação: ${l.title}`, detail: `${lp.recovery.sections.length - lp.recovery.reviewed.length} seção(ões) para revisar antes da nova tentativa.`, href: `#/aula/${id}` })
    }
  const due = dueCards(s, now).length
  if (due > 0) out.push({ kind: 'revisao', title: 'Revisão de flashcards', detail: `${due} cartão(ões) vencido(s). Revisão espaçada consolida a memória de longo prazo.`, href: '#/revisao' })
  const weak = masteryAll(s, now).filter((m) => m.state === 'revisar' && m.evidenceWeight >= 2).sort((a, b) => a.score - b.score)[0]
  if (weak) {
    const name = COMPETENCIES.find((c) => c.id === weak.competency)?.name
    out.push({ kind: 'competencia', title: `Revisar: ${name}`, detail: `Domínio em ${weak.score}%. Faça questões aleatórias para reforçar.`, href: '#/avaliacoes' })
  }
  for (const t of TRACKS) {
    if (t.planned || !trackUnlocked(s, t)) continue
    const next = t.lessons.find((l) => !lessonPassed(s, l.id))
    if (next) {
      out.push({ kind: 'aula', title: next.title, detail: `Trilha ${t.number} · aula ${t.lessons.indexOf(next) + 1} de ${t.lessons.length} · ~${next.durationMin} min`, href: `#/aula/${next.id}` })
    } else if (t.exam && !s.exams[t.id]?.passedAt) {
      const ex = examState(s, t, now)
      out.push(ex.available
        ? { kind: 'prova', title: `Prova da Trilha ${t.number}`, detail: `${t.exam.drawCount} questões · aprovação com ${t.exam.passPct}% e nenhum erro crítico.`, href: `#/prova/${t.id}` }
        : { kind: 'prova', title: `Prepare-se para a prova da Trilha ${t.number}`, detail: ex.reasons.join(' '), href: `#/trilha/${t.id}` })
    }
  }
  for (const lab of LABS) if (labUnlocked(s, lab) && !s.labs[lab.id]?.passedAt) out.push({ kind: 'lab', title: `Laboratório: ${lab.title}`, detail: lab.description, href: `#/lab/${lab.id}` })
  if (simsUnlocked(s)) {
    const sc = SCENARIOS.find((x) => !s.sims[x.id]?.solvedAt)
    if (sc) out.push({ kind: 'simulacao', title: `Chamado: ${sc.title}`, detail: `Simulação · ${sc.level === 'basico' ? 'Básico' : sc.level === 'intermediario' ? 'Intermediário' : 'Avançado'}`, href: `#/simulacao/${sc.id}` })
  }
  return out
}

export function lastLesson(s: AppState) {
  const h = s.history.find((x) => !lessonPassed(s, x.lessonId)) ?? s.history[0]
  return h ? getLesson(h.lessonId) : undefined
}

export { ALL_LESSONS }
