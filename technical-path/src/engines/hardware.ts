// Funções puras usadas pelos widgets da Trilha 02 (testadas em engines.test.ts).

// ------------------------------------------------------------ nomes de processador
export type IgpuInfo = 'sim' | 'não' | 'verificar'

export interface CpuDecoded {
  ok: boolean
  vendor?: 'Intel' | 'AMD'
  family?: string
  tier?: string
  generation?: string
  sku?: string
  suffix?: string
  suffixMeaning: string[]
  segment?: 'desktop' | 'notebook' | 'indefinido'
  igpu?: IgpuInfo
  notes: string[]
}

// Significados conforme a página oficial da Intel sobre letras de sufixo (artigo 000058567).
const INTEL_SUFFIX: Record<string, string> = {
  K: 'Desbloqueado (permite overclock em chipsets que suportam)',
  F: 'Requer placa de vídeo dedicada (sem gráfico integrado)',
  KF: 'Desbloqueado e sem gráfico integrado',
  KS: 'Edição especial desbloqueada (clocks mais altos)',
  T: 'Consumo otimizado (desktops compactos)',
  H: 'Alto desempenho para notebooks',
  HX: 'Desempenho máximo para notebooks',
  U: 'Baixo consumo para notebooks finos',
  P: 'Desempenho otimizado para notebooks finos (12ª e 13ª geração)',
  V: 'Notebooks de baixo consumo com memória no encapsulamento (Core Ultra 200V)',
  G: 'Nível de gráfico integrado (notebooks da 10ª e 11ª geração)',
}
const INTEL_MOBILE = new Set(['H', 'HX', 'U', 'P', 'V', 'G'])

const AMD_SUFFIX: Record<string, string> = {
  X: 'Clocks mais altos que o modelo sem sufixo',
  XT: 'Clocks mais altos que o modelo X equivalente',
  X3D: 'AMD 3D V-Cache: cache L3 adicional empilhado',
  G: 'Gráfico integrado (APU de desktop)',
  GE: 'Gráfico integrado com consumo reduzido',
  F: 'Sem gráfico integrado',
  U: 'Notebook de baixo consumo',
  H: 'Notebook de alto desempenho',
  HS: 'Notebook fino de alto desempenho',
  HX: 'Notebook de desempenho máximo',
}

export function parseCpuName(raw: string): CpuDecoded {
  const s = raw.trim().replace(/\s+/g, ' ').replace(/®|™|\(r\)|\(tm\)/gi, '')
  const fail = (note: string): CpuDecoded => ({ ok: false, suffixMeaning: [], notes: [note] })
  if (!s) return fail('Digite um nome de processador.')

  // Intel Core Ultra (ex.: Core Ultra 7 155H, Core Ultra 5 245K)
  let m = s.match(/^(?:intel )?core ultra ([3579]) (\d{3})([a-z]{0,2})$/i)
  if (m) {
    const [, tier, num, sufRaw] = m
    const suffix = sufRaw.toUpperCase()
    const meaning = suffix ? INTEL_SUFFIX[suffix] : undefined
    const mobile = INTEL_MOBILE.has(suffix)
    const desktop = ['K', 'KF', 'F', 'T', ''].includes(suffix)
    return {
      ok: true, vendor: 'Intel', family: 'Core Ultra', tier: `Ultra ${tier}`,
      generation: `Série ${num[0]}`, sku: num, suffix: suffix || '—',
      suffixMeaning: suffix ? [meaning ?? 'Sufixo não reconhecido: consulte a ficha oficial'] : ['Sem sufixo'],
      segment: mobile ? 'notebook' : desktop && suffix ? 'desktop' : 'indefinido',
      igpu: suffix.includes('F') ? 'não' : mobile || desktop ? 'sim' : 'verificar',
      notes: ['O primeiro dígito do número indica a série (geração de produto).'],
    }
  }

  // Intel Core i3/i5/i7/i9 (ex.: i5-12400F, Core i7-1165G7, i5-8400)
  m = s.match(/^(?:intel )?(?:core )?i([3579])[- ]?(\d{3,5})([a-z]{0,2})(\d?)$/i)
  if (m) {
    const [, tier, num, sufRaw, gfxLevel] = m
    const suffix = sufRaw.toUpperCase()
    let gen: number
    if (num.length === 5) gen = Number(num.slice(0, 2))
    else if (num.length === 4 && num[0] === '1') gen = Number(num.slice(0, 2)) // 10ª–13ª geração de notebooks (ex.: 1165G7, 1255U)
    else if (num.length === 4) gen = Number(num[0])
    else gen = 1
    const sku = num.length === 3 ? num : num.slice(String(gen).length)
    if (gfxLevel && suffix !== 'G') return fail('Formato não reconhecido. Exemplos: i5-12400F, i7-1165G7, Core Ultra 7 155H, Ryzen 5 7600X.')
    const meaning = suffix ? INTEL_SUFFIX[suffix] : undefined
    const mobile = INTEL_MOBILE.has(suffix)
    const notes = [`O(s) primeiro(s) dígito(s) do número indicam a geração: ${gen}ª.`]
    if (gen <= 7) notes.push('Geração antiga: não está na lista de processadores suportados pelo Windows 11.')
    if (gen >= 12) notes.push('Da 12ª geração em diante, muitos modelos combinam P-cores e E-cores.')
    return {
      ok: true, vendor: 'Intel', family: 'Core', tier: `i${tier}`, generation: `${gen}ª geração`, sku,
      suffix: suffix ? suffix + gfxLevel : '—',
      suffixMeaning: suffix ? [meaning ? (gfxLevel ? `${meaning}: G${gfxLevel}` : meaning) : 'Sufixo não reconhecido: consulte a ficha oficial'] : ['Sem sufixo: modelo padrão de desktop'],
      segment: mobile ? 'notebook' : 'desktop',
      igpu: suffix.includes('F') ? 'não' : 'sim',
      notes,
    }
  }

  // AMD Ryzen (ex.: Ryzen 5 5600G, Ryzen 7 7800X3D, Ryzen 5 7600)
  m = s.match(/^(?:amd )?ryzen ([3579]) (?:pro )?(\d{4})(x3d|xt|x|ge|g|f|hx|hs|h|u)?$/i)
  if (m) {
    const [, tier, num, sufRaw = ''] = m
    const suffix = sufRaw.toUpperCase()
    const series = Number(num[0]) * 1000
    const mobile = ['U', 'H', 'HS', 'HX'].includes(suffix)
    let igpu: IgpuInfo
    const notes: string[] = []
    if (mobile) {
      igpu = 'verificar'
      notes.push('Desde 2023, a AMD usa outra lógica de numeração para notebooks (o terceiro dígito indica a arquitetura). Confira a ficha do modelo.')
    } else if (suffix === 'F') igpu = 'não'
    else if (suffix === 'G' || suffix === 'GE') igpu = 'sim'
    else if (series >= 7000) {
      igpu = 'sim'
      notes.push('Ryzen de desktop das séries 7000 e 9000 (soquete AM5) trazem gráfico integrado básico, exceto os modelos F.')
    } else {
      igpu = 'não'
      notes.push('Ryzen de desktop até a série 5000 só têm gráfico integrado nos modelos G/GE.')
    }
    if (!mobile) notes.push(series >= 7000 ? 'Séries 7000 e 9000 de desktop usam soquete AM5 e DDR5 (a série 8000G também é AM5).' : series === 5000 ? 'Série 5000 de desktop usa soquete AM4 e DDR4.' : 'Série antiga: confira soquete e suporte do sistema operacional.')
    return {
      ok: true, vendor: 'AMD', family: 'Ryzen', tier: `Ryzen ${tier}`, generation: `Série ${series}`, sku: num.slice(1),
      suffix: suffix || '—',
      suffixMeaning: suffix ? [AMD_SUFFIX[suffix]] : ['Sem sufixo: modelo padrão'],
      segment: mobile ? 'notebook' : 'desktop', igpu, notes,
    }
  }

  return fail('Formato não reconhecido. Exemplos: i5-12400F, i7-1165G7, Core Ultra 7 155H, Ryzen 5 7600X. Nomes como “Ryzen AI 9 HX 370” ou “Core 5 120U” seguem outras regras: consulte a ficha oficial.')
}

// ------------------------------------------------------------ memória
export type Slot = 'A1' | 'A2' | 'B1' | 'B2'
export interface RamLayout {
  modules: number
  channels: 0 | 1 | 2
  mode: 'sem memória' | 'single channel' | 'dual channel' | 'dual channel parcial (flex)'
  recommended: boolean
}

/** Interpreta a ocupação de uma placa com 4 slots (2 por canal). */
export function ramLayout(filled: Slot[]): RamLayout {
  const set = new Set(filled)
  const a = ['A1', 'A2'].filter((x) => set.has(x as Slot)).length
  const b = ['B1', 'B2'].filter((x) => set.has(x as Slot)).length
  const modules = a + b
  const channels = ((a > 0 ? 1 : 0) + (b > 0 ? 1 : 0)) as 0 | 1 | 2
  const mode: RamLayout['mode'] = modules === 0 ? 'sem memória' : channels === 1 ? 'single channel' : a === b ? 'dual channel' : 'dual channel parcial (flex)'
  const recommended = (modules === 2 && set.has('A2') && set.has('B2')) || modules === 4
  return { modules, channels, mode, recommended }
}

/** Banda teórica em GB/s: MT/s × 8 bytes × canais. */
export const memBandwidth = (mts: number, channels: number) => (mts * 8 * channels) / 1000

// ------------------------------------------------------------ telas
export function ppi(w: number, h: number, diagonalIn: number): number {
  if (!(w > 0 && h > 0 && diagonalIn > 0)) return NaN
  return Math.sqrt(w * w + h * h) / diagonalIn
}

const gcd = (a: number, b: number): number => (b === 0 ? a : gcd(b, a % b))
export function aspectRatio(w: number, h: number): string {
  if (!(w > 0 && h > 0) || !Number.isInteger(w) || !Number.isInteger(h)) return '—'
  const g = gcd(w, h)
  return `${w / g}:${h / g}`
}

/** Largura e altura físicas aproximadas (cm) da área de imagem. */
export function screenSizeCm(w: number, h: number, diagonalIn: number) {
  const d = Math.sqrt(w * w + h * h)
  return { width: (diagonalIn * w * 2.54) / d, height: (diagonalIn * h * 2.54) / d }
}

// ------------------------------------------------------------ fontes
/** Eficiência mínima 80 PLUS a 50% de carga, rede interna de 115 V. */
export const PLUS80_50: Record<string, number> = { Standard: 0.8, Bronze: 0.85, Silver: 0.88, Gold: 0.9, Platinum: 0.92, Titanium: 0.94 }

/** Potência retirada da tomada para uma carga DC, dada a eficiência. */
export const wallWatts = (dcWatts: number, efficiency: number) => dcWatts / efficiency
