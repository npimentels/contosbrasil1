import type { ReactNode } from 'react'
import type { FigureName } from '../../content/types'
import { ConectoresExternos, FluxoDados, GeracoesComputador, HierarquiaMemoria, RotuloVsWindows, TelaFirmware, TextoEmBits } from './f-t01'
import { CpuAnatomia, CpuDie, FormatosPlaca, FormatosSsd, HddPorDentro, ModulosMemoria, PainelFrontal } from './f-t02a'
import { BateriaEstufada, CaminhoPapelLaser, ConectoresFonte, PastaTermica, PulseiraEsd, Resolucoes, SaidasVideoPc } from './f-t02b'
import { CicloChamado, NiveisSuporte, RelogioSla } from './f-t06'
import { T03_FIGURES } from './f-t03'

type FigC = (p: { caption?: string }) => ReactNode

const MAP: Record<FigureName, FigC> = {
  'geracoes-computador': GeracoesComputador, 'texto-em-bits': TextoEmBits, 'rotulo-vs-windows': RotuloVsWindows, 'fluxo-dados': FluxoDados,
  'hierarquia-memoria': HierarquiaMemoria, 'tela-firmware': TelaFirmware, 'conectores-externos': ConectoresExternos,
  'cpu-anatomia': CpuAnatomia, 'cpu-die': CpuDie, 'modulos-memoria': ModulosMemoria, 'hdd-por-dentro': HddPorDentro, 'formatos-ssd': FormatosSsd,
  'formatos-placa': FormatosPlaca, 'painel-frontal': PainelFrontal, 'conectores-fonte': ConectoresFonte, 'saidas-video-pc': SaidasVideoPc,
  'resolucoes': Resolucoes, 'caminho-papel-laser': CaminhoPapelLaser, 'pulseira-esd': PulseiraEsd, 'pasta-termica': PastaTermica, 'bateria-estufada': BateriaEstufada,
  'niveis-suporte': NiveisSuporte, 'ciclo-chamado': CicloChamado, 'relogio-sla': RelogioSla,
  ...T03_FIGURES,
}

export function Figure({ name, caption }: { name: FigureName; caption?: string }) {
  const F = MAP[name]
  return <F caption={caption} />
}
