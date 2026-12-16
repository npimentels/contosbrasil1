import type { Lesson } from '../../types'
import { figure, SRC, cases, code, dont, info, input, legacy, multi, p, single, table, tip, tree, ul, warn, widget } from '../../helpers'

export const t02l06: Lesson = {
  id: 't02-l06',
  trackId: 't02',
  module: 6,
  order: 6,
  title: 'Placa de vídeo e monitores: GPU, resolução, taxa de atualização e painéis',
  summary: 'GPU integrada × dedicada, drivers, resolução nativa, escala, Hz, tipos de painel, HDR, limites de cabos e o diagnóstico de “tela preta” e “imagem borrada”.',
  durationMin: 45,
  competencies: ['C04', 'C02'],
  reviewedAt: '2026-12-16',
  technologies: [
    { name: 'VGA, painéis TN em estações novas, HDMI 1.4 para 4K', status: 'legado' },
    { name: 'HDMI 2.x, DisplayPort 1.4/2.x, USB-C com DisplayPort Alt Mode, OLED', status: 'atual' },
  ],
  sources: [SRC.hdmi, SRC.vesaDp, SRC.displayHdr, SRC.msWin11Req, SRC.comptiaAplus],
  sections: {
    oQueE: [
      p('A **GPU** (unidade de processamento gráfico) gera a imagem enviada ao monitor. Ela pode estar:'),
      table(
        ['Tipo', 'Onde fica', 'Memória', 'Uso típico'],
        [
          ['Integrada (iGPU)', 'No mesmo chip do processador', 'Compartilha a RAM do sistema', 'Escritório, navegação, vídeo, dois ou três monitores'],
          ['Dedicada', 'Placa de vídeo no slot PCIe x16 (ou chip separado em notebooks)', '**VRAM** própria (GDDR)', 'Jogos, CAD, edição de vídeo, IA local'],
        ],
      ),
      p('O **monitor** exibe a imagem. Suas características principais: **resolução** (pixels na horizontal × vertical), **tamanho** (diagonal em polegadas), **taxa de atualização** (quantas imagens por segundo, em Hz) e **tipo de painel**.'),
      legacy('VGA', 'Saída analógica, ainda encontrada em projetores e monitores antigos. Monitores e PCs novos usam HDMI, DisplayPort ou USB-C.'),
    ],
    paraQueServe: [
      ul(
        'Especificar estações: um analista financeiro com planilhas grandes se beneficia de dois monitores; um projetista de CAD precisa de GPU dedicada certificada pelo software.',
        'Resolver chamados frequentes: “segundo monitor não aparece”, “imagem borrada”, “tela preta”, “cores estranhas”.',
        'Escolher o cabo e a porta certos para a resolução e taxa de atualização desejadas.',
      ),
    ],
    comoFunciona: [
      figure('resolucoes'),
      p('**Resolução e densidade.** O mesmo número de pixels em uma tela maior fica menos nítido. A medida é o **PPI** (pixels por polegada): a diagonal em pixels dividida pela diagonal em polegadas.'),
      widget('ppi-calculator'),
      table(
        ['Nome comum', 'Resolução', 'Proporção'],
        [['Full HD (1080p)', '1920 × 1080', '16:9'], ['QHD (1440p)', '2560 × 1440', '16:9'], ['4K UHD', '3840 × 2160', '16:9'], ['WUXGA', '1920 × 1200', '16:10'], ['Ultrawide QHD', '3440 × 1440', '≈21:9']],
      ),
      p('**Resolução nativa.** Monitores LCD e OLED têm uma grade física de pixels. Fora da resolução nativa, a imagem é interpolada e fica borrada. Para aumentar textos, use a **escala** do Windows (100%, 125%, 150%…) e mantenha a resolução nativa.'),
      p('**Taxa de atualização.** 60 Hz é o padrão de escritório; monitores de 120, 144, 165 Hz ou mais dão movimento mais fluido. O Windows não usa automaticamente a taxa máxima: configure em *Configurações > Sistema > Tela > Tela avançada*. O cabo e a porta também precisam suportá-la.'),
      table(
        ['Interface', 'Exemplo de capacidade'],
        [
          ['HDMI 1.4', '4K a 30 Hz'],
          ['HDMI 2.0', '4K a 60 Hz'],
          ['HDMI 2.1', '4K a 120 Hz, 8K a 60 Hz (resoluções maiores com compressão DSC)'],
          ['DisplayPort 1.2', '4K a 60 Hz'],
          ['DisplayPort 1.4', '4K a 120 Hz; 8K a 60 Hz com DSC'],
        ],
        'Valores de referência; o limite real depende de porta, cabo, monitor e profundidade de cor.',
      ),
      p('**Tipos de painel.**'),
      table(
        ['Painel', 'Pontos fortes', 'Pontos fracos'],
        [
          ['IPS', 'Cores e ângulos de visão bons', 'Contraste menor; brilho em fundo preto (“IPS glow”)'],
          ['VA', 'Alto contraste', 'Ângulos e tempo de resposta piores que IPS em muitos modelos'],
          ['TN', 'Rápido e barato', 'Cores e ângulos de visão fracos'],
          ['OLED', 'Preto perfeito, contraste, resposta rápida', 'Risco de retenção de imagem (burn-in) com elementos fixos por longos períodos'],
        ],
      ),
      info('HDR', 'HDR amplia o brilho e a faixa de cores. A certificação **VESA DisplayHDR** define níveis como DisplayHDR 400, 600 e 1000 (o número indica o brilho de pico mínimo em cd/m²). Um monitor “HDR” sem certificação pode ter ganho visual pequeno.'),
    ],
    ondeUsado: [
      ul(
        'Postos de trabalho com dois monitores (estender a área de trabalho com **Win + P** ou em *Configurações > Tela*).',
        'Salas de reunião: projetores e TVs via HDMI ou USB-C.',
        'Estações de engenharia e mídia com GPU dedicada e drivers certificados pelo fabricante do software.',
        'Notebooks em docking stations USB-C/Thunderbolt com monitores externos.',
      ),
    ],
    exemplos: [
      cases(
        ['Monitor 4K “travado” em 30 Hz', 'Cabo HDMI antigo, ou porta HDMI 1.4 no PC. Com DisplayPort, 60 Hz apareceu.'],
        ['Texto borrado no monitor novo', 'Usuário reduziu a resolução para 1920×1080 num monitor 2560×1440 “para aumentar as letras”. Voltar à nativa e usar escala de 125% resolveu.'],
        ['Monitor de 144 Hz funcionando a 60 Hz', 'Configuração padrão do Windows. A taxa foi ajustada em Tela avançada.'],
        ['Resolução máxima 1024×768, tudo lento', 'Após atualização, o sistema estava com o **Adaptador de Vídeo Básico da Microsoft**: o driver do fabricante não estava instalado.'],
      ),
    ],
    demonstracao: [
      p('Comandos e atalhos úteis do Windows:'),
      code(
        'Win + P                   → modos de projeção: Somente tela do PC, Duplicar, Estender, Somente segunda tela\nWin + Ctrl + Shift + B    → reinicia o driver de vídeo (a tela pisca)\ndxdiag                    → aba Tela: nome da GPU, memória, versão do driver\ndevmgmt.msc               → Gerenciador de Dispositivos > Adaptadores de vídeo',
        'Executar em estação de teste ou do próprio usuário com acompanhamento',
      ),
      p('No Gerenciador de Dispositivos, “Adaptador de Vídeo Básico da Microsoft” indica que o driver do fabricante não está instalado.'),
      p('Na seção “Como funciona”, use a calculadora de PPI para comparar 24" Full HD, 27" QHD e 27" 4K antes de recomendar um monitor.'),
    ],
    problemas: [
      ul(
        'Tela preta após ligar: cabo, entrada errada do monitor, monitor ligado na saída da placa-mãe havendo placa de vídeo dedicada.',
        'Segundo monitor não detectado: cabo, porta, modo de projeção, driver.',
        'Imagem borrada: resolução fora da nativa.',
        'Taxa de atualização baixa: configuração, cabo ou porta.',
        'Telas piscando ou artefatos: driver, cabo, temperatura ou falha da GPU.',
        '“Driver de vídeo parou de responder e foi recuperado”: driver, superaquecimento ou instabilidade da GPU.',
      ),
    ],
    diagnostico: [
      figure('saidas-video-pc'),
      tree('Sem imagem ou imagem errada', [
        ['Monitor mostra “Sem sinal”?', 'Confira a entrada selecionada no menu do monitor e o cabo. Em PCs com placa de vídeo dedicada, o cabo deve ir na placa, não nas saídas da placa-mãe.'],
        ['Imagem congelou ou ficou preta com o PC funcionando?', 'Tente Win + Ctrl + Shift + B. Se voltar, investigue o driver.'],
        ['Resolução baixa e sem opção da nativa?', 'Verifique se o adaptador é o “Adaptador de Vídeo Básico da Microsoft” e instale o driver do fabricante.'],
        ['Artefatos (riscos, quadrados coloridos) até na BIOS?', 'Provável falha de hardware da GPU, do cabo ou do monitor: teste com outro cabo e outro monitor.'],
      ]),
    ],
    erros: [
      dont('Baixar a resolução para aumentar texto', 'Use a escala do Windows. Fora da nativa, a imagem fica borrada.'),
      dont('Ligar o monitor na placa-mãe com placa dedicada instalada', 'Na maioria das configurações, a saída da placa-mãe fica desativada quando há GPU dedicada.'),
      dont('Instalar driver de site desconhecido', 'Use o site do fabricante da GPU ou do notebook, ou o Windows Update.'),
    ],
    dicas: [
      tip('Teste por substituição', 'Para isolar o defeito, troque uma peça por vez: cabo, porta, monitor. Anote cada resultado no chamado.'),
      tip('OLED em estações fixas', 'Em estações com elementos fixos o dia inteiro (barra de tarefas, painéis de monitoramento), considere o risco de retenção de imagem. Ative as proteções do fabricante.'),
      warn('Notebooks corporativos', 'Prefira o driver de vídeo fornecido pelo fabricante do notebook: ele pode incluir ajustes de energia e de tela específicos do modelo.'),
    ],
  },
  practice: [
    input({ id: 't02l06-p1', prompt: 'Use a calculadora: qual é o PPI aproximado (inteiro) de um monitor de 24" Full HD (1920×1080)?', competency: 'C04', explanation: '√(1920² + 1080²) ≈ 2203 pixels na diagonal; 2203 / 24 ≈ 92 PPI.', ref: 'comoFunciona' }, ['92', '91,8', '91.8', '92 ppi'], 'ex.: 100'),
    single({ id: 't02l06-p2', prompt: 'Um usuário quer letras maiores sem perder nitidez. O que fazer?', competency: 'C04', explanation: 'Manter a resolução nativa e aumentar a escala do Windows.', ref: 'comoFunciona' }, ['Reduzir a resolução', 'Manter a resolução nativa e aumentar a escala', 'Trocar o cabo', 'Reduzir a taxa de atualização'], 1),
  ],
  bank: [
    single({ id: 't02l06-q1', prompt: 'Monitor 4K está limitado a 30 Hz numa porta HDMI. Causa mais provável:', competency: 'C04', explanation: 'HDMI 1.4 (porta ou cabo) chega a 4K a 30 Hz; 4K a 60 Hz exige HDMI 2.0 ou DisplayPort.', ref: 'comoFunciona' }, ['Monitor com defeito', 'Porta ou cabo HDMI 1.4', 'Driver de áudio', 'Pouca memória RAM'], 1),
    single({ id: 't02l06-q2', prompt: 'O Gerenciador de Dispositivos mostra “Adaptador de Vídeo Básico da Microsoft”. Isso indica:', competency: 'C04', explanation: 'O driver do fabricante da GPU não está instalado; o Windows usa um driver genérico.', ref: 'demonstracao' }, ['GPU queimada', 'Driver do fabricante não instalado', 'Monitor incompatível', 'BIOS desatualizada'], 1),
    single({ id: 't02l06-q3', prompt: 'Qual atalho reinicia o driver de vídeo no Windows?', competency: 'C04', explanation: 'Win + Ctrl + Shift + B reinicia o driver de vídeo; a tela pisca.', ref: 'demonstracao' }, ['Win + P', 'Win + Ctrl + Shift + B', 'Ctrl + Alt + Del', 'Win + R'], 1),
    single({ id: 't02l06-q4', prompt: 'PC com placa de vídeo dedicada, monitor ligado na saída HDMI da placa-mãe, “Sem sinal”. Primeira ação:', competency: 'C04', explanation: 'Ligar o cabo na saída da placa de vídeo dedicada.', ref: 'diagnostico' }, ['Trocar o monitor', 'Ligar o cabo na saída da placa de vídeo', 'Reinstalar o Windows', 'Atualizar a BIOS'], 1),
    single({ id: 't02l06-q5', prompt: 'Qual tipo de painel oferece preto perfeito, mas exige cuidado com retenção de imagem?', competency: 'C04', explanation: 'OLED: cada pixel emite luz própria; elementos fixos por longos períodos podem causar burn-in.', ref: 'comoFunciona' }, ['IPS', 'VA', 'TN', 'OLED'], 3),
    single({ id: 't02l06-q6', prompt: 'Monitor de 144 Hz recém-instalado funciona a 60 Hz. O que fazer primeiro?', competency: 'C04', explanation: 'Ajustar a taxa em Tela avançada; depois confirmar cabo e porta compatíveis.', ref: 'exemplos' }, ['Trocar a placa de vídeo', 'Ajustar a taxa em Configurações > Tela > Tela avançada', 'Reinstalar o driver de rede', 'Abrir chamado de garantia'], 1),
    multi({ id: 't02l06-q7', prompt: 'Quais características pertencem a uma GPU integrada? (marque todas)', competency: 'C04', explanation: 'Fica no chip do processador e compartilha a RAM do sistema. VRAM GDDR própria é característica de GPU dedicada.', ref: 'oQueE' }, ['Fica no mesmo chip do processador', 'Compartilha a RAM do sistema', 'Possui VRAM GDDR própria', 'Atende bem tarefas de escritório'], [0, 1, 3]),
    single({ id: 't02l06-q8', prompt: 'Qual é o efeito de usar resolução abaixo da nativa num monitor LCD?', competency: 'C04', explanation: 'A imagem é interpolada e fica borrada.', ref: 'comoFunciona' }, ['Imagem mais nítida', 'Imagem borrada', 'Mais Hz', 'Cores mais vivas'], 1),
    single({ id: 't02l06-q9', prompt: 'Riscos e quadrados coloridos aparecem até na tela da BIOS. Isso sugere:', competency: 'C04', explanation: 'Como aparece antes do Windows, aponta para hardware (GPU, cabo ou monitor), não driver.', ref: 'diagnostico' }, ['Problema de driver do Windows', 'Problema de hardware: GPU, cabo ou monitor', 'Vírus', 'Escala errada'], 1),
    single({ id: 't02l06-q10', prompt: 'Qual atalho abre os modos de projeção (Duplicar, Estender…)?', competency: 'C04', explanation: 'Win + P abre os modos de projeção do Windows.', ref: 'demonstracao' }, ['Win + P', 'Win + D', 'Win + L', 'Alt + Tab'], 0),
  ],
  drawCount: 5,
  glossary: [
    { term: 'GPU', def: 'Unidade de processamento gráfico; gera a imagem enviada ao monitor.' },
    { term: 'iGPU', def: 'GPU integrada ao processador; compartilha a RAM do sistema.' },
    { term: 'VRAM', def: 'Memória dedicada da placa de vídeo.' },
    { term: 'PPI', def: 'Pixels por polegada: densidade de pixels de uma tela.' },
    { term: 'Resolução nativa', def: 'Grade física de pixels do painel; a única com imagem totalmente nítida.' },
    { term: 'Taxa de atualização', def: 'Quantas vezes por segundo o monitor atualiza a imagem, em Hz.' },
    { term: 'DisplayHDR', def: 'Certificação VESA de desempenho HDR de monitores.' },
  ],
}
