/**
 * Motor de compatibilidade do laboratório "Montagem virtual de PC".
 *
 * Catálogo com especificações publicadas pelos fabricantes (AMD, Intel, NVIDIA).
 * Placas-mãe são genéricas por chipset para não depender de um modelo comercial
 * específico; na vida real, confira sempre a lista de CPUs suportadas (QVL/CPU
 * support list) do modelo exato.
 */

export type Socket = 'AM4' | 'AM5' | 'LGA1700' | 'LGA1851'
export type MemType = 'DDR4' | 'DDR5'
export type FormFactor = 'ATX' | 'micro-ATX'

export interface Cpu {
  id: string
  name: string
  socket: Socket
  cores: string
  mem: MemType[]
  /** TDP (AMD) ou Processor Base Power (Intel), em W. */
  tdp: number
  /** Consumo de pico: PPT (AMD) ou Maximum Turbo Power (Intel), em W. */
  peak: number
  igpu: boolean
  boxCooler: boolean
  unlocked: boolean
  launched: string
}

export interface Board {
  id: string
  name: string
  socket: Socket
  chipset: string
  mem: MemType
  form: FormFactor
  m2: string
  note?: string
  entryLevel?: boolean
  releasedBefore?: string // CPUs lançadas depois podem exigir atualização de BIOS
}

export interface Ram {
  id: string
  name: string
  type: MemType
  modules: number
  totalGb: number
}

export interface Storage {
  id: string
  name: string
  kind: 'nvme' | 'sata-ssd' | 'hdd'
}

export interface Gpu {
  id: string
  name: string
  power: number
  recommendedPsu: number
}

export interface Psu {
  id: string
  name: string
  watts: number
}

export interface Case {
  id: string
  name: string
  supports: FormFactor[]
}

export interface Cooler {
  id: string
  name: string
  sockets: Socket[]
}

export const CATALOG = {
  cpus: [
    { id: 'r5-5600', name: 'AMD Ryzen 5 5600', socket: 'AM4', cores: '6 núcleos / 12 threads', mem: ['DDR4'], tdp: 65, peak: 88, igpu: false, boxCooler: true, unlocked: true, launched: '2022-04' },
    { id: 'r5-5600g', name: 'AMD Ryzen 5 5600G', socket: 'AM4', cores: '6 núcleos / 12 threads', mem: ['DDR4'], tdp: 65, peak: 88, igpu: true, boxCooler: true, unlocked: true, launched: '2021-04' },
    { id: 'r5-7600', name: 'AMD Ryzen 5 7600', socket: 'AM5', cores: '6 núcleos / 12 threads', mem: ['DDR5'], tdp: 65, peak: 88, igpu: true, boxCooler: true, unlocked: true, launched: '2023-01' },
    { id: 'r7-7700x', name: 'AMD Ryzen 7 7700X', socket: 'AM5', cores: '8 núcleos / 16 threads', mem: ['DDR5'], tdp: 105, peak: 142, igpu: true, boxCooler: false, unlocked: true, launched: '2022-09' },
    { id: 'i5-12400', name: 'Intel Core i5-12400', socket: 'LGA1700', cores: '6 núcleos (P) / 12 threads', mem: ['DDR4', 'DDR5'], tdp: 65, peak: 117, igpu: true, boxCooler: true, unlocked: false, launched: '2022-01' },
    { id: 'i5-12400f', name: 'Intel Core i5-12400F', socket: 'LGA1700', cores: '6 núcleos (P) / 12 threads', mem: ['DDR4', 'DDR5'], tdp: 65, peak: 117, igpu: false, boxCooler: true, unlocked: false, launched: '2022-01' },
    { id: 'i5-14600k', name: 'Intel Core i5-14600K', socket: 'LGA1700', cores: '14 núcleos (6P + 8E) / 20 threads', mem: ['DDR4', 'DDR5'], tdp: 125, peak: 181, igpu: true, boxCooler: false, unlocked: true, launched: '2023-10' },
    { id: 'u5-245k', name: 'Intel Core Ultra 5 245K', socket: 'LGA1851', cores: '14 núcleos (6P + 8E) / 14 threads', mem: ['DDR5'], tdp: 125, peak: 159, igpu: true, boxCooler: false, unlocked: true, launched: '2024-10' },
  ] satisfies Cpu[],
  boards: [
    { id: 'a520', name: 'Placa-mãe A520 micro-ATX', socket: 'AM4', chipset: 'AMD A520', mem: 'DDR4', form: 'micro-ATX', m2: '1× M.2 PCIe 3.0', entryLevel: true, releasedBefore: '2020-11' },
    { id: 'b550', name: 'Placa-mãe B550 ATX', socket: 'AM4', chipset: 'AMD B550', mem: 'DDR4', form: 'ATX', m2: '1× M.2 PCIe 4.0 + 1× M.2 PCIe 3.0', releasedBefore: '2020-11' },
    { id: 'b650', name: 'Placa-mãe B650 ATX', socket: 'AM5', chipset: 'AMD B650', mem: 'DDR5', form: 'ATX', m2: '2× M.2 PCIe 4.0' },
    { id: 'h610', name: 'Placa-mãe H610 micro-ATX (DDR4)', socket: 'LGA1700', chipset: 'Intel H610', mem: 'DDR4', form: 'micro-ATX', m2: '1× M.2 PCIe 3.0', entryLevel: true, releasedBefore: '2022-10' },
    { id: 'b760-d4', name: 'Placa-mãe B760 micro-ATX (DDR4)', socket: 'LGA1700', chipset: 'Intel B760', mem: 'DDR4', form: 'micro-ATX', m2: '2× M.2 PCIe 4.0' },
    { id: 'b760-d5', name: 'Placa-mãe B760 ATX (DDR5)', socket: 'LGA1700', chipset: 'Intel B760', mem: 'DDR5', form: 'ATX', m2: '2× M.2 PCIe 4.0' },
    { id: 'b860', name: 'Placa-mãe B860 ATX', socket: 'LGA1851', chipset: 'Intel B860', mem: 'DDR5', form: 'ATX', m2: '2× M.2 PCIe 4.0' },
  ] satisfies Board[],
  ram: [
    { id: 'd4-1x8', name: 'DDR4-3200 1× 8 GB', type: 'DDR4', modules: 1, totalGb: 8 },
    { id: 'd4-2x8', name: 'DDR4-3200 2× 8 GB', type: 'DDR4', modules: 2, totalGb: 16 },
    { id: 'd5-1x16', name: 'DDR5-5600 1× 16 GB', type: 'DDR5', modules: 1, totalGb: 16 },
    { id: 'd5-2x16', name: 'DDR5-5600 2× 16 GB', type: 'DDR5', modules: 2, totalGb: 32 },
  ] satisfies Ram[],
  storage: [
    { id: 'nvme', name: 'SSD NVMe M.2 2280 PCIe 4.0 — 1 TB', kind: 'nvme' },
    { id: 'sata-ssd', name: 'SSD SATA 2,5" — 480 GB', kind: 'sata-ssd' },
    { id: 'hdd', name: 'HDD 3,5" 7200 rpm — 2 TB', kind: 'hdd' },
  ] satisfies Storage[],
  gpus: [
    { id: 'rtx4060', name: 'NVIDIA GeForce RTX 4060 8 GB', power: 115, recommendedPsu: 550 },
    { id: 'rx7600', name: 'AMD Radeon RX 7600 8 GB', power: 165, recommendedPsu: 550 },
    { id: 'rtx4070s', name: 'NVIDIA GeForce RTX 4070 SUPER 12 GB', power: 220, recommendedPsu: 650 },
  ] satisfies Gpu[],
  psus: [
    { id: 'psu400', name: 'Fonte ATX 400 W 80 Plus Bronze', watts: 400 },
    { id: 'psu550', name: 'Fonte ATX 550 W 80 Plus Bronze', watts: 550 },
    { id: 'psu650', name: 'Fonte ATX 650 W 80 Plus Gold', watts: 650 },
    { id: 'psu750', name: 'Fonte ATX 750 W 80 Plus Gold', watts: 750 },
  ] satisfies Psu[],
  cases: [
    { id: 'matx', name: 'Gabinete mini torre (micro-ATX)', supports: ['micro-ATX'] },
    { id: 'atx', name: 'Gabinete mid tower (ATX)', supports: ['ATX', 'micro-ATX'] },
  ] satisfies Case[],
  coolers: [
    { id: 'tower', name: 'Cooler a ar torre 120 mm (AM4/AM5/LGA1700/LGA1851)', sockets: ['AM4', 'AM5', 'LGA1700', 'LGA1851'] },
  ] satisfies Cooler[],
}

export interface Build {
  cpu?: string
  board?: string
  ram?: string
  storage: string[]
  gpu?: string
  psu?: string
  case?: string
  cooler?: string
}

export interface BuildIssue {
  severity: 'erro' | 'aviso' | 'info'
  code: string
  message: string
}

const by = <T extends { id: string }>(list: readonly T[], id?: string) => list.find((x) => x.id === id)

/** Margem didática: fonte com ao menos 25% acima do pico estimado. */
export const PSU_MARGIN = 1.25
/** Consumo estimado de placa-mãe, memória, armazenamento, ventoinhas e USB. */
export const PLATFORM_BASE_W = 60

export function estimatePeakWatts(b: Build): number {
  const cpu = by(CATALOG.cpus, b.cpu)
  const gpu = by(CATALOG.gpus, b.gpu)
  return PLATFORM_BASE_W + (cpu?.peak ?? 0) + (gpu?.power ?? 0)
}

export function recommendedPsu(b: Build): number {
  const gpu = by(CATALOG.gpus, b.gpu)
  const byMargin = Math.ceil((estimatePeakWatts(b) * PSU_MARGIN) / 50) * 50
  return Math.max(byMargin, gpu?.recommendedPsu ?? 0)
}

export function checkBuild(b: Build): BuildIssue[] {
  const issues: BuildIssue[] = []
  const cpu = by(CATALOG.cpus, b.cpu)
  const board = by(CATALOG.boards, b.board)
  const ram = by(CATALOG.ram, b.ram)
  const gpu = by(CATALOG.gpus, b.gpu)
  const psu = by(CATALOG.psus, b.psu)
  const cs = by(CATALOG.cases, b.case)
  const cooler = by(CATALOG.coolers, b.cooler)
  const missing: string[] = []
  if (!cpu) missing.push('processador')
  if (!board) missing.push('placa-mãe')
  if (!ram) missing.push('memória')
  if (b.storage.length === 0) missing.push('armazenamento')
  if (!psu) missing.push('fonte')
  if (!cs) missing.push('gabinete')
  if (missing.length) issues.push({ severity: 'erro', code: 'faltando', message: `Faltam componentes: ${missing.join(', ')}.` })

  if (cpu && board && cpu.socket !== board.socket)
    issues.push({ severity: 'erro', code: 'soquete', message: `Soquete incompatível: ${cpu.name} usa ${cpu.socket}, a placa-mãe é ${board.socket}. O processador fisicamente não encaixa.` })
  if (cpu && board && cpu.socket === board.socket && !(cpu.mem as readonly MemType[]).includes(board.mem))
    issues.push({ severity: 'erro', code: 'cpu-mem', message: `${cpu.name} não suporta ${board.mem}.` })
  if (board && ram && ram.type !== board.mem)
    issues.push({ severity: 'erro', code: 'ram-tipo', message: `Memória ${ram.type} em placa ${board.mem}: os pentes têm chanfro (notch) em posições diferentes e não encaixam.` })
  if (ram && ram.modules === 1)
    issues.push({ severity: 'aviso', code: 'single-channel', message: 'Um único pente: a memória opera em single channel, com metade da largura de banda. Prefira dois pentes iguais nos slots indicados no manual.' })
  if (board && cs && !cs.supports.includes(board.form))
    issues.push({ severity: 'erro', code: 'formato', message: `Placa ${board.form} não cabe em ${cs.name}.` })
  if (cpu && !cpu.igpu && !gpu)
    issues.push({ severity: 'erro', code: 'sem-video', message: `${cpu.name} não tem vídeo integrado. Sem placa de vídeo dedicada, o computador não terá imagem.` })
  if (cpu && !cpu.boxCooler && !cooler)
    issues.push({ severity: 'erro', code: 'sem-cooler', message: `${cpu.name} é vendido sem cooler. Selecione um cooler compatível.` })
  if (cpu && cooler && !cooler.sockets.includes(cpu.socket))
    issues.push({ severity: 'erro', code: 'cooler-soquete', message: 'O cooler não tem suporte de fixação para este soquete.' })
  if (cpu && board && board.entryLevel && cpu.tdp >= 125)
    issues.push({ severity: 'aviso', code: 'vrm', message: `Placa de entrada (${board.chipset}) com processador de ${cpu.tdp} W de potência base: o VRM pode limitar o desempenho (throttling). Confira a lista de CPUs suportadas do modelo exato.` })
  if (cpu && board && board.releasedBefore && cpu.socket === board.socket && cpu.launched >= board.releasedBefore)
    issues.push({ severity: 'info', code: 'bios', message: `${cpu.name} é mais novo que as primeiras placas ${board.chipset}. Unidades de estoque antigo podem precisar de atualização de BIOS antes de reconhecer o processador.` })
  if (b.storage.length > 0 && b.storage.every((s) => by(CATALOG.storage, s)?.kind === 'hdd'))
    issues.push({ severity: 'aviso', code: 'so-em-hdd', message: 'Sistema operacional em HDD: inicialização e abertura de programas bem mais lentas. Use um SSD para o sistema.' })
  if (board && b.storage.includes('nvme') && board.m2.startsWith('1× M.2 PCIe 3.0'))
    issues.push({ severity: 'info', code: 'nvme-pcie3', message: 'SSD PCIe 4.0 em slot M.2 PCIe 3.0: funciona, mas limitado à velocidade do PCIe 3.0.' })
  if (psu && cpu) {
    const need = recommendedPsu(b)
    if (gpu && psu.watts < gpu.recommendedPsu)
      issues.push({ severity: 'erro', code: 'psu-gpu', message: `Fonte de ${psu.watts} W abaixo dos ${gpu.recommendedPsu} W recomendados pelo fabricante para ${gpu.name}.` })
    else if (psu.watts < need)
      issues.push({ severity: 'erro', code: 'psu', message: `Fonte de ${psu.watts} W abaixo do recomendado (${need} W) para um pico estimado de ${estimatePeakWatts(b)} W.` })
  }
  return issues
}

export interface Mission {
  id: string
  title: string
  brief: string
  requirements: { label: string; test: (b: Build) => boolean }[]
}

const hasErrors = (b: Build) => checkBuild(b).some((i) => i.severity === 'erro')

export const MISSIONS: Mission[] = [
  {
    id: 'office',
    title: 'Missão 1 — Estação administrativa',
    brief: 'O setor financeiro precisa de um computador para planilhas, sistema web e videochamadas. Não haverá placa de vídeo dedicada. Pede-se 16 GB de RAM em dual channel e sistema em SSD, em gabinete compacto.',
    requirements: [
      { label: 'Nenhum erro de compatibilidade', test: (b) => !hasErrors(b) },
      { label: 'Sem placa de vídeo dedicada', test: (b) => !b.gpu },
      { label: 'Exatamente 16 GB em dois pentes (dual channel)', test: (b) => { const r = by(CATALOG.ram, b.ram); return !!r && r.totalGb === 16 && r.modules === 2 } },
      { label: 'Sistema em SSD', test: (b) => b.storage.some((s) => s === 'nvme' || s === 'sata-ssd') },
      { label: 'Gabinete mini torre (micro-ATX)', test: (b) => b.case === 'matx' },
    ],
  },
  {
    id: 'cad',
    title: 'Missão 2 — Estação gráfica',
    brief: 'O time de projetos usará software 3D com a placa NVIDIA GeForce RTX 4070 SUPER. A plataforma deve ser DDR5, com 32 GB de RAM, SSD NVMe e fonte dimensionada corretamente (sem exagero de mais de 150 W acima do recomendado).',
    requirements: [
      { label: 'Nenhum erro de compatibilidade', test: (b) => !hasErrors(b) },
      { label: 'Placa de vídeo RTX 4070 SUPER', test: (b) => b.gpu === 'rtx4070s' },
      { label: '32 GB DDR5', test: (b) => { const r = by(CATALOG.ram, b.ram); return !!r && r.type === 'DDR5' && r.totalGb === 32 } },
      { label: 'SSD NVMe', test: (b) => b.storage.includes('nvme') },
      { label: 'Fonte entre o recomendado e +150 W', test: (b) => { const p = by(CATALOG.psus, b.psu); const need = recommendedPsu(b); return !!p && p.watts >= need && p.watts <= need + 150 } },
    ],
  },
]

export function missionResult(m: Mission, b: Build) {
  const reqs = m.requirements.map((r) => ({ label: r.label, met: r.test(b) }))
  return { reqs, done: reqs.every((r) => r.met) }
}
