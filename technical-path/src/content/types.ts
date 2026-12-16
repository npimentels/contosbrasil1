// Tipos do conteúdo pedagógico. Todo conteúdo é dado (não componente),
// para que possa ser validado automaticamente e expandido sem mexer em telas.

export type CompetencyId = `C${string}`

/** Bloco de conteúdo de uma seção de aula. Texto aceita **negrito**, *itálico* e `código`. */
export type Block =
  | { t: 'p'; text: string }
  | { t: 'list'; items: string[]; ordered?: boolean }
  | { t: 'callout'; tone: 'warn' | 'tip' | 'dont' | 'info' | 'legacy'; title: string; text: string }
  | { t: 'code'; text: string; caption?: string }
  | { t: 'table'; head: string[]; rows: string[][]; caption?: string }
  | { t: 'steps'; title?: string; items: { title: string; text: string }[] }
  | { t: 'widget'; name: WidgetName }
  | { t: 'figure'; name: FigureName; caption?: string }
  | { t: 'cases'; items: { title: string; text: string }[] }
  | { t: 'tree'; title: string; nodes: { if: string; then: string }[] }

export type WidgetName =
  | 'bit-toggler'
  | 'unit-converter'
  | 'von-neumann-cycle'
  | 'boot-sequence'
  | 'priority-matrix'
  | 'ticket-classifier'
  | 'computing-timeline'
  | 'interface-explorer'
  | 'support-tiers'
  | 'cpu-decoder'
  | 'ram-channels'
  | 'smart-reader'
  | 'motherboard-map'
  | 'psu-calculator'
  | 'ppi-calculator'
  | 'laser-process'
  | 'debug-leds'
  | 'chmod-calc'
  | 'shell-translator'
  | 'event-filter'

export type FigureName =
  | 'geracoes-computador' | 'texto-em-bits' | 'rotulo-vs-windows' | 'fluxo-dados' | 'hierarquia-memoria' | 'tela-firmware' | 'conectores-externos'
  | 'cpu-anatomia' | 'cpu-die' | 'modulos-memoria' | 'hdd-por-dentro' | 'formatos-ssd' | 'formatos-placa' | 'painel-frontal'
  | 'conectores-fonte' | 'saidas-video-pc' | 'resolucoes' | 'caminho-papel-laser' | 'pulseira-esd' | 'pasta-termica' | 'bateria-estufada'
  | 'niveis-suporte' | 'ciclo-chamado' | 'relogio-sla'
  | T03FigureName

export type T03FigureName =
  | 'camadas-so' | 'linha-windows' | 'particoes-gpt' | 'gerenciamento-computador' | 'arvore-registro' | 'inicializacao-windows'
  | 'uac-prompts' | 'permissoes-efetivas' | 'winre-menu' | 'pipeline-powershell' | 'arvore-linux' | 'permissoes-linux'

export const SECTION_KEYS = [
  'oQueE',
  'paraQueServe',
  'comoFunciona',
  'ondeUsado',
  'exemplos',
  'demonstracao',
  'problemas',
  'diagnostico',
  'erros',
  'dicas',
] as const
export type SectionKey = (typeof SECTION_KEYS)[number]

export const SECTION_TITLES: Record<SectionKey | 'fixacao' | 'avaliacao' | 'referencias', string> = {
  oQueE: 'O que é?',
  paraQueServe: 'Para que serve?',
  comoFunciona: 'Como funciona internamente',
  ondeUsado: 'Onde é utilizado profissionalmente',
  exemplos: 'Exemplos reais do cotidiano de TI',
  demonstracao: 'Demonstração prática',
  problemas: 'Problemas comuns',
  diagnostico: 'Como diagnosticar e resolver',
  erros: 'Erros frequentes',
  dicas: 'Dicas profissionais',
  fixacao: 'Exercício de fixação',
  avaliacao: 'Avaliação de conhecimento',
  referencias: 'Referências e revisão',
}

interface QuestionBase {
  id: string
  prompt: string
  /** Bloco opcional exibido junto ao enunciado (ex.: saída de comando). */
  code?: string
  competency: CompetencyId
  explanation: string
  /** Seção da aula onde o assunto foi ensinado (validado automaticamente). */
  ref: SectionKey
  /** Questão crítica: errar reprova a avaliação independentemente da nota. */
  critical?: boolean
}

export type Question =
  | (QuestionBase & { kind: 'single'; options: string[]; answer: number })
  | (QuestionBase & { kind: 'multi'; options: string[]; answer: number[] })
  | (QuestionBase & { kind: 'order'; items: string[] }) // items já na ordem correta
  | (QuestionBase & { kind: 'input'; accept: string[]; placeholder?: string })

export interface Source {
  title: string
  org: string
  url: string
}

export interface Technology {
  name: string
  status: 'atual' | 'legado'
  note?: string
}

export interface Lesson {
  id: string // ex.: "t01-l02"
  trackId: string
  module: number
  order: number
  title: string
  summary: string
  durationMin: number
  competencies: CompetencyId[]
  reviewedAt: string // ISO yyyy-mm-dd
  technologies?: Technology[]
  sources: Source[]
  sections: Record<SectionKey, Block[]>
  /** Exercício de fixação: feedback imediato, sem nota. */
  practice: Question[]
  /** Banco da avaliação: são sorteadas `drawCount` questões. */
  bank: Question[]
  drawCount: number
  glossary: { term: string; def: string }[]
}

export interface TrackModule {
  n: number
  title: string
}

export interface Track {
  id: string // "t01"
  number: string // "01"
  title: string
  short: string
  description: string
  prerequisites: string[] // ids de trilhas
  modules: TrackModule[]
  /** Aulas já publicadas (ordem de estudo). */
  lessons: Lesson[]
  /** Trilha com conteúdo em produção: exibida como planejada, não navegável. */
  planned?: boolean
  plannedPhase?: string
  exam?: {
    drawCount: number
    passPct: number
    extraBank: Question[]
    /** Labs que precisam estar aprovados para liberar a prova (parte prática). */
    requiredLabs: string[]
  }
}

export interface Competency {
  id: CompetencyId
  name: string
  track: string
  relevance: 'E' | 'I' | 'D' | 'N2' | 'B'
}
