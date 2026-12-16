import { describe, expect, it } from 'vitest'
import { drawQuestions, grade, isCorrect, passed, weakCompetencies } from './assessment'
import { computeMastery } from './mastery'
import { addXp, currentLevel, totalXp, type ProgressSnapshot } from './progression'
import { formatIp, isApipa, maskToPrefix, parseIp, subnetInfo, validateHostConfig } from './ipv4'
import { checkBuild, MISSIONS, missionResult, recommendedPsu } from './pcBuilder'
import { emptyRun, scoreRun, availableActions, type Scenario } from './ticketSim'
import { aspectRatio, memBandwidth, parseCpuName, ppi, ramLayout } from './hardware'
import type { Question } from '../content/types'

const q = (id: string, critical = false): Question => ({
  id, kind: 'single', prompt: id, options: ['a', 'b'], answer: 0, competency: 'C01', explanation: '', ref: 'oQueE', critical,
})

describe('avaliação', () => {
  const bank = Array.from({ length: 10 }, (_, i) => q(`q${i}`, i === 7))
  it('sorteia sem repetir e sempre inclui questões críticas', () => {
    for (let seed = 1; seed < 30; seed++) {
      const d = drawQuestions(bank, 5, seed)
      expect(d).toHaveLength(5)
      expect(new Set(d.map((x) => x.id)).size).toBe(5)
      expect(d.some((x) => x.id === 'q7')).toBe(true)
    }
  })
  it('é determinístico pela semente', () => {
    expect(drawQuestions(bank, 5, 42).map((x) => x.id)).toEqual(drawQuestions(bank, 5, 42).map((x) => x.id))
  })
  it('reprova por erro crítico mesmo com nota alta', () => {
    const qs = bank.slice(0, 10)
    const answers = Object.fromEntries(qs.map((x) => [x.id, x.id === 'q7' ? 1 : 0]))
    const r = grade(qs, answers)
    expect(r.pct).toBe(90)
    expect(passed('lesson', r)).toBe(false)
  })
  it('corrige múltipla, ordenação e texto', () => {
    expect(isCorrect({ ...q('m'), kind: 'multi', options: ['a', 'b', 'c'], answer: [0, 2] } as Question, [2, 0])).toBe(true)
    expect(isCorrect({ ...q('m'), kind: 'multi', options: ['a', 'b', 'c'], answer: [0, 2] } as Question, [0])).toBe(false)
    expect(isCorrect({ ...q('o'), kind: 'order', items: ['x', 'y'] } as Question, ['x', 'y'])).toBe(true)
    expect(isCorrect({ ...q('i'), kind: 'input', accept: ['1010'] } as Question, ' 1010 ')).toBe(true)
    expect(isCorrect({ ...q('i'), kind: 'input', accept: ['Requisição'] } as Question, 'requisicao')).toBe(true)
  })
  it('aponta competências fracas', () => {
    const r = grade([q('a'), { ...q('b'), competency: 'C02' }], { a: 1, b: 1 })
    expect(weakCompetencies(r).map((w) => w.competency).sort()).toEqual(['C01', 'C02'])
  })
})

describe('domínio', () => {
  const now = Date.UTC(2026, 11, 15)
  const day = 86_400_000
  it('exige peso mínimo de evidência para "dominado"', () => {
    expect(computeMastery('C01', [{ competency: 'C01', value: 1, weight: 1, at: now, source: 'x' }], now).state).toBe('consolidando')
    const ev = Array.from({ length: 4 }, () => ({ competency: 'C01', value: 1, weight: 1, at: now, source: 'x' }))
    expect(computeMastery('C01', ev, now).state).toBe('dominado')
  })
  it('decai sem prática', () => {
    const ev = Array.from({ length: 4 }, () => ({ competency: 'C01', value: 1, weight: 1, at: now - 200 * day, source: 'x' }))
    const m = computeMastery('C01', ev, now)
    expect(m.score).toBeLessThan(80)
  })
  it('evidência recente pesa mais', () => {
    const ev = [
      { competency: 'C01', value: 0, weight: 3, at: now - 90 * day, source: 'old' },
      { competency: 'C01', value: 1, weight: 3, at: now, source: 'new' },
    ]
    expect(computeMastery('C01', ev, now).score).toBeGreaterThan(70)
  })
})

describe('progressão', () => {
  it('XP é idempotente', () => {
    let e = addXp({}, { key: 'lesson:a', xp: 80, at: 0, label: '' })
    e = addXp(e, { key: 'lesson:a', xp: 80, at: 1, label: '' })
    expect(totalXp(e)).toBe(80)
  })
  it('nível exige critérios, não XP', () => {
    const base: ProgressSnapshot = {
      examsPassed: new Set(), labsPassed: new Set(), simsSolvedByLevel: { basico: 0, intermediario: 0, avancado: 0 },
      essentialMastered: { mastered: 0, total: 10 }, capstoneDone: false, mockExamN1Pct: null,
    }
    expect(currentLevel(base).level.n).toBe(1)
    expect(currentLevel({ ...base, examsPassed: new Set(['t01']) }).level.n).toBe(2)
    // não pula nível: prova da 04 sem as da 02/03 não leva ao nível 4
    expect(currentLevel({ ...base, examsPassed: new Set(['t01', 't04']) }).level.n).toBe(2)
  })
})

describe('IPv4', () => {
  it('calcula sub-rede', () => {
    const s = subnetInfo(parseIp('192.168.10.77')!, 26)
    expect(s).toMatchObject({ network: '192.168.10.64', broadcast: '192.168.10.127', mask: '255.255.255.192', firstHost: '192.168.10.65', lastHost: '192.168.10.126', usableHosts: 62 })
    expect(subnetInfo(parseIp('10.0.0.1')!, 31).usableHosts).toBe(2)
  })
  it('valida máscara contígua', () => {
    expect(maskToPrefix(parseIp('255.255.255.0')!)).toBe(24)
    expect(maskToPrefix(parseIp('255.0.255.0')!)).toBeNull()
  })
  it('detecta APIPA e erros de configuração', () => {
    expect(isApipa(parseIp('169.254.12.7')!)).toBe(true)
    expect(formatIp(parseIp('8.8.4.4')!)).toBe('8.8.4.4')
    expect(validateHostConfig({ ip: '192.168.1.10', mask: '255.255.255.0', gateway: '192.168.2.1', dns: '192.168.1.1' })).toContain('gateway-fora-da-rede')
    expect(validateHostConfig({ ip: '192.168.1.255', mask: '255.255.255.0', gateway: '192.168.1.1', dns: '192.168.1.1' })).toContain('ip-e-broadcast')
    expect(validateHostConfig({ ip: '192.168.1.10', mask: '255.255.255.0', gateway: '192.168.1.1', dns: '192.168.1.1' })).toEqual([])
  })
})

describe('montagem de PC', () => {
  it('acusa soquete, memória e vídeo', () => {
    const codes = checkBuild({ cpu: 'i5-12400f', board: 'b650', ram: 'd4-2x8', storage: ['nvme'], psu: 'psu550', case: 'atx' }).map((i) => i.code)
    expect(codes).toEqual(expect.arrayContaining(['soquete', 'ram-tipo', 'sem-video']))
  })
  it('as duas missões têm solução', () => {
    const office = { cpu: 'r5-5600g', board: 'a520', ram: 'd4-2x8', storage: ['nvme'], psu: 'psu400', case: 'matx' }
    expect(missionResult(MISSIONS[0], office).done).toBe(true)
    const cad = { cpu: 'r5-7600', board: 'b650', ram: 'd5-2x16', storage: ['nvme'], gpu: 'rtx4070s', psu: 'psu650', case: 'atx' }
    expect(recommendedPsu(cad)).toBe(650)
    expect(missionResult(MISSIONS[1], cad).done).toBe(true)
  })
  it('exige cooler para CPU sem cooler de caixa', () => {
    expect(checkBuild({ cpu: 'r7-7700x', board: 'b650', ram: 'd5-2x16', storage: ['nvme'], psu: 'psu650', case: 'atx' }).map((i) => i.code)).toContain('sem-cooler')
  })
})

describe('simulação de chamado', () => {
  const s: Scenario = {
    id: 's', title: '', level: 'basico', track: 't06', competencies: [], priority: '', slaMinutes: 240, optimalMinutes: 10,
    user: { name: '', dept: '', ext: '', initials: '' }, opening: '',
    actions: [
      { id: 'a', group: 'testar', label: 'a', minutes: 5, response: '' },
      { id: 'b', group: 'agir', label: 'b', minutes: 5, response: '', requires: ['a'], communicates: true },
      { id: 'x', group: 'agir', label: 'x', minutes: 1, response: '', unsafe: true },
    ],
    conclusions: [{ id: 'ok', label: '', correct: true, feedback: '', validation: ['b'] }, { id: 'no', label: '', correct: false, feedback: '' }],
    causeKeywords: ['cabo'], explanation: '',
  }
  it('libera ações dependentes', () => {
    expect(availableActions(s, emptyRun()).map((a) => a.id)).toEqual(['a', 'x'])
    expect(availableActions(s, { ...emptyRun(), done: ['a'] }).map((a) => a.id)).toContain('b')
  })
  it('pontua a rubrica', () => {
    const rec = { sintoma: 'sem internet desde cedo', testes: 'ipconfig mostrou APIPA', causa: 'cabo de rede solto', solucao: 'cabo reconectado e IP renovado' }
    const good = scoreRun(s, { done: ['a', 'b'], conclusion: 'ok', record: rec, hintShown: false })
    expect(good.total).toBe(100)
    expect(good.solved).toBe(true)
    const unsafe = scoreRun(s, { done: ['a', 'b', 'x'], conclusion: 'ok', record: rec, hintShown: false })
    expect(unsafe.total).toBe(95)
    expect(scoreRun(s, { done: ['a'], conclusion: 'no', record: rec, hintShown: false }).solved).toBe(false)
  })
})

describe('simulação — ordem de segurança', () => {
  it('ação é insegura se feita antes do pré-requisito de segurança', async () => {
    const { unsafeActions } = await import('./ticketSim')
    const s = {
      actions: [
        { id: 'id', group: 'agir', label: 'verificar identidade', minutes: 2, response: '' },
        { id: 'unlock', group: 'agir', label: 'desbloquear', minutes: 1, response: '', unsafeUnless: ['id'] },
      ],
    } as unknown as Scenario
    expect(unsafeActions(s, { done: ['unlock', 'id'], conclusion: null, record: null, hintShown: false })).toHaveLength(1)
    expect(unsafeActions(s, { done: ['id', 'unlock'], conclusion: null, record: null, hintShown: false })).toHaveLength(0)
  })
})

describe('hardware (Trilha 02)', () => {
  it('decodifica nomes Intel', () => {
    const a = parseCpuName('Intel Core i5-12400F')
    expect(a).toMatchObject({ ok: true, vendor: 'Intel', tier: 'i5', generation: '12ª geração', sku: '400', suffix: 'F', igpu: 'não', segment: 'desktop' })
    expect(parseCpuName('i7-1165G7')).toMatchObject({ generation: '11ª geração', suffix: 'G7', segment: 'notebook', igpu: 'sim' })
    expect(parseCpuName('i5-8400')).toMatchObject({ generation: '8ª geração', igpu: 'sim' })
    expect(parseCpuName('Core i5-1235U')).toMatchObject({ generation: '12ª geração', segment: 'notebook' })
    expect(parseCpuName('Core Ultra 7 155H')).toMatchObject({ family: 'Core Ultra', generation: 'Série 1', segment: 'notebook' })
    expect(parseCpuName('Core Ultra 5 245KF')).toMatchObject({ igpu: 'não', segment: 'desktop' })
  })
  it('decodifica nomes AMD', () => {
    expect(parseCpuName('AMD Ryzen 5 5600')).toMatchObject({ ok: true, igpu: 'não', generation: 'Série 5000' })
    expect(parseCpuName('Ryzen 5 5600G')).toMatchObject({ igpu: 'sim' })
    expect(parseCpuName('Ryzen 5 7600')).toMatchObject({ igpu: 'sim' })
    expect(parseCpuName('Ryzen 5 7500F')).toMatchObject({ igpu: 'não' })
    expect(parseCpuName('Ryzen 7 7800X3D')).toMatchObject({ suffix: 'X3D' })
    expect(parseCpuName('Ryzen 7 7840U')).toMatchObject({ segment: 'notebook', igpu: 'verificar' })
  })
  it('rejeita formatos desconhecidos', () => {
    expect(parseCpuName('Pentium 4').ok).toBe(false)
    expect(parseCpuName('').ok).toBe(false)
  })
  it('interpreta canais de memória', () => {
    expect(ramLayout([]).mode).toBe('sem memória')
    expect(ramLayout(['A1', 'A2'])).toMatchObject({ mode: 'single channel', channels: 1 })
    expect(ramLayout(['A2', 'B2'])).toMatchObject({ mode: 'dual channel', recommended: true })
    expect(ramLayout(['A1', 'B1'])).toMatchObject({ mode: 'dual channel', recommended: false })
    expect(ramLayout(['A1', 'A2', 'B2']).mode).toBe('dual channel parcial (flex)')
    expect(memBandwidth(3200, 1)).toBeCloseTo(25.6)
    expect(memBandwidth(5600, 2)).toBeCloseTo(89.6)
  })
  it('calcula PPI e proporção', () => {
    expect(Math.round(ppi(1920, 1080, 24))).toBe(92)
    expect(Math.round(ppi(2560, 1440, 27))).toBe(109)
    expect(Math.round(ppi(3840, 2160, 27))).toBe(163)
    expect(aspectRatio(1920, 1080)).toBe('16:9')
    expect(aspectRatio(1920, 1200)).toBe('8:5')
    expect(Number.isNaN(ppi(0, 1080, 24))).toBe(true)
  })
})

import { EVENTS, filterEvents, octalToPerms, parseSymbolic, permString, permsToOctal, permWarnings, searchShell } from './os'

describe('sistemas operacionais (Trilha 03)', () => {
  it('converte permissões Linux entre octal e simbólico', () => {
    const b = octalToPerms('750')!
    expect(permString(b)).toBe('-rwxr-x---')
    expect(permsToOctal(b)).toBe('750')
    expect(permsToOctal(parseSymbolic('-rw-r--r--')!)).toBe('644')
    expect(permsToOctal(parseSymbolic('rwxrwxrwx')!)).toBe('777')
    expect(octalToPerms('789')).toBeNull()
    expect(parseSymbolic('rwz------')).toBeNull()
    expect(permWarnings(octalToPerms('777')!).length).toBe(2)
    expect(permWarnings(octalToPerms('644')!)).toEqual([])
  })
  it('filtra eventos por log, nível, origem e ID', () => {
    const all = { log: 'todos' as const, levels: [], source: '', id: '' }
    expect(filterEvents(EVENTS, all)).toHaveLength(EVENTS.length)
    expect(filterEvents(EVENTS, { ...all, id: '41, 6008' }).map((e) => e.id)).toEqual([41, 6008])
    expect(filterEvents(EVENTS, { ...all, log: 'Sistema', levels: ['Crítico'] }).map((e) => e.source)).toEqual(['Kernel-Power'])
    expect(filterEvents(EVENTS, { ...all, source: 'Service Control Manager', levels: ['Erro'] }).map((e) => e.id)).toEqual([7000])
    expect(filterEvents(EVENTS, { ...all, log: 'Aplicativo' }).every((e) => e.log === 'Aplicativo')).toBe(true)
  })
  it('busca equivalências de comandos sem diferenciar acentos', () => {
    expect(searchShell('servico').map((r) => r.ps)).toContain('Get-Service Spooler')
    expect(searchShell('grep')).toHaveLength(1)
    expect(searchShell('').length).toBeGreaterThan(15)
  })
})
