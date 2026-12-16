import type { Lesson } from '../../types'
import { figure, SRC, cases, code, dont, info, input, multi, p, single, table, tip, tree, ul, warn, widget } from '../../helpers'

export const t02l02: Lesson = {
  id: 't02-l02',
  trackId: 't02',
  module: 2,
  order: 2,
  title: 'Memória RAM: de SDRAM a DDR5, canais e latência',
  summary: 'SRAM × DRAM, gerações DDR, MT/s, latência, dual channel, XMP/EXPO e o diagnóstico de “não dá vídeo depois que coloquei memória”.',
  durationMin: 45,
  competencies: ['C04', 'C02'],
  reviewedAt: '2026-12-16',
  technologies: [
    { name: 'SDRAM, DDR, DDR2, DDR3', status: 'legado' },
    { name: 'DDR4 e DDR5 (DIMM e SO-DIMM), LPDDR5/5X', status: 'atual' },
  ],
  sources: [SRC.jedecDdr, SRC.getCim, SRC.intelLetters, SRC.comptiaAplus],
  sections: {
    oQueE: [
      p('A **memória RAM** guarda os programas e dados em uso. É **volátil**: perde tudo ao desligar. Existem dois tipos básicos de memória de semicondutor usados em computadores:'),
      table(
        ['', 'SRAM (estática)', 'DRAM (dinâmica)'],
        [
          ['Como guarda o bit', 'Circuito de vários transistores (flip-flop)', 'Carga em um capacitor, que vaza e precisa de **refresh** constante'],
          ['Velocidade', 'Muito rápida', 'Mais lenta'],
          ['Custo e densidade', 'Cara, pouca capacidade', 'Barata, muita capacidade'],
          ['Uso', 'Cache do processador (L1/L2/L3)', 'Memória principal (os “pentes” de RAM)'],
        ],
      ),
      p('Os módulos de desktop são **DIMM**; os de notebook, **SO-DIMM** (menores). Muitos notebooks finos usam **LPDDR** soldada na placa, que **não pode ser ampliada**.'),
      figure('modulos-memoria'),
    ],
    paraQueServe: [
      ul(
        'Pouca RAM faz o sistema paginar em disco, e tudo fica lento. É uma das causas mais comuns de “PC lento”.',
        'Upgrade de memória é barato e de grande impacto em estações de escritório (8 → 16 GB).',
        'Saber a geração (DDR4 × DDR5) evita comprar módulo que não encaixa.',
      ),
    ],
    comoFunciona: [
      p('**SDRAM** é a DRAM sincronizada com um clock. **DDR** (Double Data Rate) transfere dados nas duas bordas do clock. Por isso a velocidade é informada em **MT/s** (milhões de transferências por segundo): DDR4-3200 faz 3200 MT/s com clock de 1600 MHz. Anúncios costumam escrever “3200 MHz”, mas o correto é MT/s.'),
      table(
        ['Geração', 'Tensão típica (padrão)', 'Pinos DIMM / SO-DIMM', 'Situação'],
        [
          ['DDR3', '1,5 V (DDR3L: 1,35 V)', '240 / 204', 'Legado'],
          ['DDR4', '1,2 V', '288 / 260', 'Atual em plataformas AM4 e muitas LGA1700'],
          ['DDR5', '1,1 V', '288 / 262', 'Atual em AM5, LGA1851 e muitas LGA1700'],
        ],
        'Valores nominais do padrão JEDEC. Cada geração tem o chanfro (rasgo) em posição diferente: um módulo não encaixa no slot de outra geração.',
      ),
      p('**Largura de banda.** Cada canal de memória tem 64 bits (8 bytes). Banda teórica = MT/s × 8 bytes. DDR4-3200: 3200 × 8 = **25,6 GB/s por canal**. Com dois canais (**dual channel**), o dobro. Por isso dois módulos de 8 GB costumam render mais que um de 16 GB.'),
      p('**DDR5** divide cada módulo em dois subcanais independentes de 32 bits, traz um regulador de tensão (PMIC) no próprio módulo e correção de erros interna ao chip (*on-die ECC*). Essa correção interna **não** é a mesma coisa que memória ECC de servidor.'),
      p('**Latência.** O CL (CAS Latency) é contado em ciclos. Para comparar módulos, converta para nanossegundos: **ns = CL × 2000 ÷ MT/s**. DDR4-3200 CL16 → 16 × 2000 ÷ 3200 = **10 ns**. DDR5-6000 CL30 → 10 ns também: mesma latência real, muito mais banda.'),
      p('Teste onde colocar os módulos para ativar o dual channel:'),
      widget('ram-channels'),
      info('XMP e EXPO', 'Módulos “3600”, “6000” etc. funcionam na velocidade padrão JEDEC até que o perfil **XMP** (Intel) ou **EXPO** (AMD) seja ativado no firmware. Sem isso, o módulo roda mais devagar. Perfis acima do suportado pela plataforma podem causar instabilidade.'),
    ],
    ondeUsado: [
      ul(
        'Upgrade de estações: verificar slots livres, geração, capacidade máxima suportada e se a memória é soldada.',
        'Inventário: modelo e quantidade de módulos por máquina, para planejar compras.',
        'Servidores e estações críticas: memória **ECC** (corrige erros de bit), exige processador e placa compatíveis.',
        'Diagnóstico: travamentos aleatórios e telas azuis variadas podem ser memória com defeito.',
      ),
    ],
    exemplos: [
      cases(
        ['Upgrade que não dá vídeo', 'Depois de colocar um segundo pente, o PC liga as ventoinhas e não mostra imagem. O módulo novo não estava travado até o fim. Reencaixado, funcionou.'],
        ['16 GB rodando como 8 GB', 'O Windows mostra 16 GB instalados e 7,8 GB utilizáveis. Parte da memória está reservada para o vídeo integrado ou um módulo não foi reconhecido. Verifique no firmware e em Win32_PhysicalMemory.'],
        ['Dois pentes no mesmo canal', 'Os módulos estavam nos slots A1 e A2: single channel. Movendo para A2 e B2 (indicação do manual), o desempenho do vídeo integrado melhorou bastante.'],
        ['Primeiro boot demorado com DDR5', 'O PC novo fica com a tela preta por mais de um minuto no primeiro boot. É o treinamento de memória (memory training) da plataforma. Aguarde antes de concluir que há defeito.'],
      ),
    ],
    demonstracao: [
      p('**Gerenciador de Tarefas → Desempenho → Memória** mostra quantidade, velocidade, slots usados, formato e memória reservada para hardware.'),
      code('Get-CimInstance Win32_PhysicalMemory |\n  Select-Object BankLabel, DeviceLocator, Capacity, Speed, ConfiguredClockSpeed, Manufacturer, PartNumber', 'PowerShell — um registro por módulo instalado'),
      p('`Capacity` vem em bytes (17179869184 = 16 GiB). O `PartNumber` permite buscar a ficha exata do módulo. Para testar a memória, o Windows tem o **Diagnóstico de Memória do Windows** (`mdsched.exe`), que reinicia o computador e testa antes do sistema carregar.'),
    ],
    problemas: [
      ul(
        'Sem vídeo depois de mexer na memória (módulo mal encaixado, slot errado, módulo incompatível).',
        'Bipes ou LED “DRAM” aceso na placa-mãe.',
        'Telas azuis variadas, travamentos aleatórios, arquivos corrompidos ao salvar.',
        'Quantidade de memória menor que a instalada.',
        'Instabilidade depois de ativar XMP/EXPO.',
      ),
    ],
    diagnostico: [
      tree('Suspeita de problema de memória', [
        ['Não dá vídeo depois de instalar ou mover módulos?', 'Desligue da tomada, reencaixe os módulos até as travas fecharem e confira os slots no manual. Teste com um módulo por vez.'],
        ['Liga, mas a memória total está errada?', 'Compare o firmware com Win32_PhysicalMemory. Um módulo não detectado indica encaixe, slot ou módulo com defeito.'],
        ['Travamentos e telas azuis aleatórias?', 'Desative XMP/EXPO para testar. Rode o Diagnóstico de Memória do Windows. Se acusar erros, teste módulo a módulo para isolar o defeituoso.'],
        ['Ficou instável só depois do upgrade?', 'Módulos de modelos diferentes podem não conviver bem. Prefira kits iguais (mesmo part number).'],
      ]),
    ],
    erros: [
      dont('Mexer na memória com o PC na tomada', 'Mesmo desligada, a fonte mantém a linha de standby (5VSB) energizada. Desconecte da tomada e use proteção contra eletricidade estática (aula 8).'),
      dont('Misturar módulos ao acaso', 'Capacidades, velocidades e fabricantes diferentes podem funcionar na menor velocidade ou ficar instáveis. Para upgrade, compre o mesmo modelo ou um kit novo.'),
      dont('Comprar só pela capacidade', 'Verifique antes: DIMM × SO-DIMM, DDR4 × DDR5, capacidade máxima da placa e se a memória do notebook é soldada.'),
    ],
    dicas: [
      tip('Manual da placa', 'O manual indica a ordem dos slots para dual channel (frequentemente A2 e B2) e a lista de módulos testados (QVL).'),
      tip('Antes de abrir um notebook', 'Consulte o manual de serviço do fabricante: ele informa se há slot livre e como acessar a memória sem danificar travas.'),
      warn('Memória e dados', 'Memória com defeito pode corromper arquivos ao salvar. Se o diagnóstico apontar erros, oriente o usuário a não editar documentos importantes até a troca.'),
    ],
  },
  practice: [
    single({ id: 't02l02-p1', prompt: 'Qual memória é usada no cache do processador?', competency: 'C02', explanation: 'O cache usa SRAM: rápida, cara e sem necessidade de refresh.', ref: 'oQueE' }, ['DRAM', 'SRAM', 'Flash NAND', 'ROM'], 1),
    input({ id: 't02l02-p2', prompt: 'Qual a banda teórica, em GB/s, de **um** canal DDR4-3200? (só o número, use vírgula ou ponto)', competency: 'C04', explanation: '3200 MT/s × 8 bytes = 25.600 MB/s = 25,6 GB/s.', ref: 'comoFunciona' }, ['25,6', '25.6', '25,6 gb/s', '25.6 gb/s']),
    single({ id: 't02l02-p3', prompt: 'Um módulo DDR4 encaixa em um slot DDR5?', competency: 'C04', explanation: 'Não. O chanfro fica em posição diferente justamente para impedir a instalação.', ref: 'comoFunciona' }, ['Sim, funciona mais devagar', 'Não, o chanfro é diferente', 'Sim, com adaptador', 'Só em notebooks'], 1),
  ],
  bank: [
    single({ id: 't02l02-q1', prompt: 'Por que a DRAM precisa de refresh?', competency: 'C02', explanation: 'O bit é guardado em um capacitor, que perde carga com o tempo.', ref: 'oQueE' }, ['Porque é magnética', 'Porque o capacitor perde carga', 'Porque é somente leitura', 'Porque usa laser'], 1),
    single({ id: 't02l02-q2', prompt: 'DDR4-3200 CL16 e DDR5-6000 CL30: qual a latência real, em ns, de cada uma?', competency: 'C04', explanation: '16 × 2000 ÷ 3200 = 10 ns; 30 × 2000 ÷ 6000 = 10 ns. Latência igual, banda muito maior na DDR5.', ref: 'comoFunciona' }, ['10 ns e 20 ns', '10 ns e 10 ns', '16 ns e 30 ns', '5 ns e 10 ns'], 1),
    single({ id: 't02l02-q3', prompt: 'Dois módulos instalados nos slots A1 e A2. Qual o modo?', competency: 'C04', explanation: 'Os dois estão no mesmo canal (A): single channel. Para dual channel, um módulo em cada canal.', ref: 'comoFunciona' }, ['Dual channel', 'Single channel', 'Quad channel', 'ECC'], 1),
    single({ id: 't02l02-q4', prompt: 'Um kit DDR5-6000 está rodando a 4800 MT/s. Explicação mais provável:', competency: 'C04', explanation: 'Sem o perfil EXPO/XMP ativado, o módulo usa a velocidade padrão JEDEC.', ref: 'comoFunciona' }, ['Módulo com defeito', 'Perfil XMP/EXPO não ativado no firmware', 'Windows de 32 bits', 'Falta de driver de memória'], 1),
    single({ id: 't02l02-q5', prompt: 'Notebook ultrafino com 8 GB: o usuário pediu upgrade para 16 GB. O que verificar primeiro?', competency: 'C04', explanation: 'Muitos ultrafinos usam LPDDR soldada, sem slot: não há como ampliar.', ref: 'oQueE' }, ['A cor da memória', 'Se a memória é soldada (LPDDR) ou tem slot SO-DIMM', 'A versão do Office', 'O modelo do monitor'], 1),
    single({ id: 't02l02-q6', prompt: 'O que o “on-die ECC” da DDR5 representa?', competency: 'C04', explanation: 'É correção interna ao chip de DRAM; não substitui a memória ECC de servidor, que protege todo o caminho até o controlador.', ref: 'comoFunciona' }, ['O mesmo que memória ECC de servidor', 'Correção interna ao chip, diferente da ECC de servidor', 'Um tipo de cache L3', 'Overclock automático'], 1),
    multi({ id: 't02l02-q7', prompt: 'Quais são sinais possíveis de memória com defeito? (marque todos)', competency: 'C04', explanation: 'Telas azuis variadas, travamentos aleatórios e erros no Diagnóstico de Memória. Monitor sem sinal por cabo solto não tem relação.', ref: 'problemas' }, ['Telas azuis com códigos variados', 'Travamentos aleatórios', 'Erros no Diagnóstico de Memória do Windows', 'Ícone de rede com “Sem Internet”'], [0, 1, 2]),
    single({ id: 't02l02-q8', prompt: 'Qual ferramenta nativa do Windows testa a memória RAM?', competency: 'C04', explanation: 'O Diagnóstico de Memória do Windows (mdsched.exe) testa a RAM no reinício.', ref: 'demonstracao' }, ['chkdsk', 'mdsched.exe', 'ipconfig', 'diskmgmt.msc'], 1),
    single({ id: 't02l02-q9', prompt: 'Antes de reencaixar a memória de um desktop, você deve:', competency: 'C05', explanation: 'Desligar e retirar da tomada (a linha 5VSB fica energizada) e usar proteção antiestática.', ref: 'erros', critical: true }, ['Só desligar pelo Windows', 'Desligar, retirar da tomada e usar proteção antiestática', 'Manter ligado para ver o LED', 'Remover a bateria do monitor'], 1),
    single({ id: 't02l02-q10', prompt: 'O PC novo com DDR5 fica com a tela preta por mais de um minuto, só no primeiro boot. O mais provável é:', competency: 'C04', explanation: 'É o treinamento de memória da plataforma no primeiro boot. Aguarde antes de concluir defeito.', ref: 'exemplos' }, ['Defeito na fonte', 'Treinamento de memória (memory training)', 'Vírus no firmware', 'Monitor incompatível'], 1),
  ],
  drawCount: 5,
  glossary: [
    { term: 'DRAM', def: 'Memória dinâmica: guarda bits em capacitores e precisa de refresh. Usada na RAM principal.' },
    { term: 'SRAM', def: 'Memória estática, rápida e cara, usada nos caches do processador.' },
    { term: 'MT/s', def: 'Milhões de transferências por segundo: medida correta da velocidade das memórias DDR.' },
    { term: 'Dual channel', def: 'Uso de dois canais de memória em paralelo, dobrando a banda teórica.' },
    { term: 'CAS Latency (CL)', def: 'Atraso, em ciclos, entre o pedido de leitura e o dado disponível.' },
    { term: 'XMP / EXPO', def: 'Perfis gravados no módulo que ativam velocidade e temporizações acima do padrão JEDEC.' },
    { term: 'SO-DIMM', def: 'Formato compacto de módulo de memória usado em notebooks e mini PCs.' },
  ],
}

