import { describe, expect, it } from 'vitest'
import { TRACKS, ALL_LESSONS } from './trilhas'
import { SECTION_KEYS, type Question } from './types'
import { COMPETENCIES } from './competencias'
import { SCENARIOS } from './simulacoes'
import { LIBRARY } from './biblioteca'
import { availableActions, emptyRun, scoreRun, type SimRunState } from '../engines/ticketSim'

const compIds = new Set(COMPETENCIES.map((c) => c.id))

function checkQuestion(q: Question) {
  expect(compIds.has(q.competency), `${q.id}: competência ${q.competency}`).toBe(true)
  expect(q.explanation.length, `${q.id}: explicação`).toBeGreaterThan(10)
  if (q.kind === 'single') expect(q.answer >= 0 && q.answer < q.options.length, q.id).toBe(true)
  if (q.kind === 'multi') expect(q.answer.every((a) => a >= 0 && a < q.options.length) && q.answer.length > 0, q.id).toBe(true)
  if (q.kind === 'order') expect(q.items.length, q.id).toBeGreaterThanOrEqual(2)
  if (q.kind === 'input') expect(q.accept.length, q.id).toBeGreaterThan(0)
}

describe('conteúdo das aulas', () => {
  it('ids de questões são únicos', () => {
    const ids = [...ALL_LESSONS.flatMap((l) => [...l.practice, ...l.bank]), ...TRACKS.flatMap((t) => t.exam?.extraBank ?? [])].map((q) => q.id)
    expect(new Set(ids).size).toBe(ids.length)
  })
  for (const l of ALL_LESSONS) {
    describe(l.id, () => {
      it('tem as 10 seções de conteúdo, fontes e data de revisão', () => {
        for (const k of SECTION_KEYS) expect(l.sections[k].length, `${l.id}.${k}`).toBeGreaterThan(0)
        expect(l.sources.length).toBeGreaterThan(0)
        expect(l.reviewedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/)
        expect(l.competencies.every((c) => compIds.has(c))).toBe(true)
      })
      it('banco tem pelo menos 2× as questões sorteadas', () => {
        expect(l.bank.length).toBeGreaterThanOrEqual(l.drawCount * 2)
      })
      it('questões válidas e referenciadas a seções existentes', () => {
        for (const q of [...l.practice, ...l.bank]) {
          checkQuestion(q)
          expect(l.sections[q.ref]?.length, `${q.id} → ${q.ref}`).toBeGreaterThan(0)
        }
      })
    })
  }
  it('provas de trilha são válidas', () => {
    for (const t of TRACKS) if (t.exam) {
      t.exam.extraBank.forEach(checkQuestion)
      const pool = t.lessons.flatMap((l) => l.bank).length + t.exam.extraBank.length
      expect(pool).toBeGreaterThanOrEqual(t.exam.drawCount * 2)
    }
  })
  it('pré-requisitos apontam para trilhas existentes', () => {
    const ids = new Set(TRACKS.map((t) => t.id))
    for (const t of TRACKS) expect(t.prerequisites.every((p) => ids.has(p))).toBe(true)
  })
})

describe('simulações', () => {
  for (const s of SCENARIOS) {
    it(`${s.id}: estrutura e solução alcançável com nota máxima`, () => {
      const ids = new Set(s.actions.map((a) => a.id))
      expect(ids.size).toBe(s.actions.length)
      for (const a of s.actions) for (const r of [...(a.requires ?? []), ...(a.unsafeUnless ?? []), ...(a.alt?.unless ?? [])]) expect(ids.has(r), `${s.id}.${a.id} → ${r}`).toBe(true)
      expect(s.conclusions.filter((c) => c.correct)).toHaveLength(1)
      const good = s.conclusions.find((c) => c.correct)!
      // Busca gulosa: executa ações seguras até liberar as de validação, na ordem em que aparecem.
      let run: SimRunState = emptyRun()
      for (let i = 0; i < 20; i++) {
        const next = availableActions(s, run).find((a) => !run.done.includes(a.id) && !a.unsafe && !['a-driver', 'a-reset', 'a-cache', 'a-reboot', 'a-desliga'].includes(a.id))
        if (!next) break
        run = { ...run, done: [...run.done, next.id] }
      }
      for (const v of good.validation ?? []) expect(run.done, `${s.id}: validação ${v} alcançável`).toContain(v)
      run = { ...run, conclusion: good.id, record: { sintoma: 'sintoma relatado pelo usuário', testes: 'testes executados no atendimento', causa: s.causeKeywords[0] + ' identificado como causa', solucao: 'solução aplicada e validada' } }
      const r = scoreRun(s, run)
      expect(r.solved).toBe(true)
      expect(r.items.find((i) => i.key === 'seguranca')!.got).toBe(5)
    })
  }
})

describe('biblioteca', () => {
  it('ids únicos e fontes presentes', () => {
    expect(new Set(LIBRARY.map((e) => e.id)).size).toBe(LIBRARY.length)
    for (const e of LIBRARY) expect(e.sources.length, e.id).toBeGreaterThan(0)
  })
})
