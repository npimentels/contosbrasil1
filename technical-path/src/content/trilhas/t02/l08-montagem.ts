import type { Lesson } from '../../types'
import { figure, SRC, cases, code, dont, info, multi, order, p, single, steps, table, tip, tree, ul, warn, widget } from '../../helpers'

export const t02l08: Lesson = {
  id: 't02-l08',
  trackId: 't02',
  module: 8,
  order: 8,
  title: 'Montagem, upgrade e manutenção preventiva',
  summary: 'ESD e segurança, ordem de montagem, primeiro boot, LEDs de diagnóstico, upgrade de SSD e RAM, limpeza, pasta térmica, bateria de notebook e descarte responsável.',
  durationMin: 55,
  competencies: ['C05', 'C04', 'C06'],
  reviewedAt: '2026-12-16',
  technologies: [
    { name: 'Códigos de bipe (variam por firmware), HD mecânico em estações de trabalho', status: 'legado' },
    { name: 'LEDs de diagnóstico (CPU/DRAM/VGA/BOOT), M.2 NVMe, perfis XMP/EXPO', status: 'atual' },
  ],
  sources: [SRC.comptiaAplus, SRC.msPowercfg, SRC.jedecDdr, SRC.nist80088, SRC.pnrs],
  sections: {
    oQueE: [
      p('**Montagem** é instalar os componentes de forma compatível e segura. **Upgrade** é trocar ou adicionar peças (SSD, RAM, placa de vídeo). **Manutenção preventiva** é a rotina que evita falhas: limpeza, verificação de temperatura e saúde do disco, inspeção de baterias e atualização de firmware conforme a política da empresa.'),
      p('Tudo isso começa por duas regras: **equipamento fora da tomada** e **proteção contra descarga eletrostática (ESD)**.'),
      warn('ESD', 'Uma descarga que você nem sente pode danificar componentes. Use pulseira antiestática presa ao chassi (parte metálica sem pintura) e trabalhe sobre manta antiestática. Segure placas e módulos pelas bordas, sem tocar contatos e chips.'),
      figure('pulseira-esd'),
    ],
    paraQueServe: [
      ul(
        'Upgrades baratos (SSD no lugar de HD, mais RAM) prolongam a vida de estações e notebooks.',
        'Preventiva reduz chamados de superaquecimento, ruído e travamento.',
        'Montar corretamente evita os defeitos mais comuns de bancada: memória mal encaixada, cabo de alimentação esquecido, curto por espaçador no lugar errado.',
      ),
    ],
    comoFunciona: [
      steps(
        [
          ['Preparação', 'Bancada limpa, manta e pulseira, componentes conferidos com a compatibilidade (soquete, memória, fonte, tamanho do gabinete).'],
          ['Fora do gabinete', 'Processador no soquete (alinhando a marca de orientação, sem força), memórias nos slots indicados pelo manual, SSD M.2.'],
          ['Gabinete', 'Espelho traseiro (I/O shield), se não for integrado à placa. Espaçadores (standoffs) **apenas** nos furos que coincidem com a placa-mãe.'],
          ['Placa-mãe e cooler', 'Fixar a placa; instalar o cooler com pasta térmica (ou a pasta pré-aplicada do cooler) e ligar o cabo no conector CPU_FAN.'],
          ['Fonte e cabos', 'ATX 24 pinos, EPS do processador, alimentação da placa de vídeo, SATA. Painel frontal conforme o manual.'],
          ['Placa de vídeo', 'No slot PCIe x16 principal, presa ao gabinete, com todos os conectores de energia.'],
          ['Primeiro boot', 'Entrar na UEFI: conferir processador, quantidade de memória, discos e temperaturas. Ativar XMP/EXPO só se a memória e a política permitirem.'],
        ],
        'Sequência de montagem de referência (o manual da placa-mãe prevalece)',
      ),
      p('**LEDs de diagnóstico.** Muitas placas atuais têm LEDs **CPU, DRAM, VGA e BOOT**. Durante o POST, eles acendem em sequência; se um ficar aceso, a inicialização parou naquela etapa. Simule abaixo:'),
      widget('debug-leds'),
      info('Bipes e códigos', 'Placas mais antigas indicam erros por bipes; outras têm visor de dois dígitos (Q-Code/POST code). O significado varia por fabricante e firmware: consulte sempre o manual do modelo.'),
    ],
    ondeUsado: [
      ul(
        'Bancada de TI: preparação de estações novas e reaproveitamento de equipamentos.',
        'Plano de preventiva: limpeza semestral ou anual, conforme o ambiente (fábrica e obra acumulam mais poeira que escritório).',
        'Upgrade de frota: troca de HD por SSD e ampliação de RAM em lote, com imagem corporativa.',
        'Fim de vida: sanitização de dados e descarte por logística reversa.',
      ),
    ],
    exemplos: [
      cases(
        ['Upgrade de RAM, PC não liga', 'Módulo novo não encaixou até o fim (travas não fecharam). O LED DRAM ficou aceso. Reencaixado com o PC fora da tomada, ligou.'],
        ['Estação lenta com HD', 'Troca por SSD SATA com reinstalação da imagem padrão da empresa. Tempo de inicialização caiu muito; o HD antigo foi sanitizado antes do descarte.'],
        ['Notebook com touchpad estufado', 'A bateria inchou e empurrava o touchpad. O uso foi suspenso, o equipamento ficou desligado em local seguro e a bateria foi substituída pela assistência e descartada corretamente.'],
        ['Desligamento por temperatura', 'Dissipador cheio de poeira em uma estação de fábrica. Limpeza com ar comprimido, troca da pasta térmica e inclusão do equipamento na preventiva trimestral.'],
      ),
    ],
    demonstracao: [
      p('**Relatório de bateria do notebook** (prompt de comando):'),
      code(
        'powercfg /batteryreport /output "C:\\Temp\\bateria.html"',
        'Abra o HTML gerado e compare DESIGN CAPACITY com FULL CHARGE CAPACITY e veja o histórico de uso.',
      ),
      table(
        ['Campo do relatório', 'Significado'],
        [
          ['DESIGN CAPACITY', 'Capacidade de fábrica (mWh)'],
          ['FULL CHARGE CAPACITY', 'Capacidade atual com carga completa'],
          ['CYCLE COUNT', 'Ciclos de carga registrados (quando o firmware informa)'],
        ],
        'Exemplo fictício: 50.000 mWh de projeto e 31.000 mWh atuais = 62% da capacidade original.',
      ),
      p('**Limpeza preventiva** com ar comprimido: equipamento desligado e fora da tomada, de preferência em área ventilada fora do escritório, **segurando as ventoinhas** para que não girem com o jato.'),
      p('**Pasta térmica**: remova a antiga com álcool isopropílico e pano que não solte fiapos, aplique uma pequena quantidade nova e reinstale o cooler com aperto cruzado e uniforme.'),
      figure('pasta-termica'),
    ],
    problemas: [
      ul(
        'Não liga após upgrade: peça mal encaixada, cabo de energia esquecido, incompatibilidade.',
        'LED DRAM aceso: memória mal encaixada, slot errado, módulo incompatível ou com defeito.',
        'LED VGA aceso: placa de vídeo mal encaixada, sem alimentação ou sem vídeo integrado disponível.',
        'Superaquecimento: poeira, ventoinha parada, pasta térmica ressecada, cooler mal fixado.',
        'Bateria estufada, aquecendo ou com autonomia muito baixa.',
      ),
    ],
    diagnostico: [
      tree('PC não inicia depois de manutenção ou upgrade', [
        ['Nenhum sinal de vida?', 'Energia, chave da fonte, botão do painel frontal (aula 5).'],
        ['LED CPU aceso?', 'Conector EPS, cooler e processador; confira suporte da BIOS ao processador.'],
        ['LED DRAM aceso?', 'Reencaixe a memória nos slots recomendados; teste um módulo de cada vez.'],
        ['LED VGA aceso?', 'Encaixe e alimentação da placa de vídeo; monitor na saída correta.'],
        ['LED BOOT aceso?', 'Disco não encontrado ou ordem de boot: confira na UEFI se o SSD aparece.'],
      ]),
    ],
    erros: [
      figure('bateria-estufada'),
      dont('Furar, apertar ou carregar bateria estufada', 'Bateria de lítio estufada pode pegar fogo. Interrompa o uso, não carregue, não perfure e mantenha em local seguro até a substituição e o descarte por canal adequado.'),
      dont('Deixar a ventoinha girar com ar comprimido', 'A rotação forçada pode danificar o rolamento e gerar tensão de volta na placa. Segure as pás.'),
      dont('Espaçador onde não há furo na placa', 'Espaçador extra encosta em trilhas da placa-mãe e pode causar curto.'),
      dont('Descartar disco sem sanitizar', 'Dados pessoais e corporativos em discos descartados são risco de vazamento (LGPD). Siga o procedimento de sanitização da empresa antes de doar, vender ou descartar.'),
    ],
    dicas: [
      tip('Fotografe antes de desmontar', 'Uma foto dos cabos e da posição dos módulos economiza tempo na remontagem.'),
      tip('Registre a preventiva', 'Anote no inventário a data da limpeza, temperaturas, saúde do disco e da bateria. Isso mostra tendências e justifica substituições.'),
      tip('Descarte responsável', 'A Política Nacional de Resíduos Sólidos (Lei 12.305/2010) prevê **logística reversa** para eletroeletrônicos, pilhas e baterias. Use os programas dos fabricantes ou empresas de reciclagem licenciadas.'),
      info('Sanitização', 'A NIST SP 800-88 Rev. 2 (2025) é referência internacional para programas de sanitização de mídia. Para SSDs, use as funções de apagamento seguro do fabricante ou a destruição física, conforme a política. Sobrescrever com várias passadas não é necessário nem confiável em SSDs.'),
    ],
  },
  practice: [
    order({ id: 't02l08-p1', prompt: 'Ordene a sequência de LEDs de diagnóstico durante o POST:', competency: 'C05', explanation: 'CPU, DRAM, VGA e BOOT: cada um apaga quando a etapa é concluída.', ref: 'comoFunciona' }, ['CPU', 'DRAM', 'VGA', 'BOOT']),
    single({ id: 't02l08-p2', prompt: 'Após um upgrade de memória, o LED DRAM fica aceso. Primeira ação:', competency: 'C05', explanation: 'Desligar da tomada e reencaixar a memória, conferindo slots e travas.', ref: 'diagnostico' }, ['Trocar a placa-mãe', 'Desligar da tomada e reencaixar a memória', 'Reinstalar o Windows', 'Atualizar o driver de vídeo'], 1),
  ],
  bank: [
    single({ id: 't02l08-q1', prompt: 'O touchpad de um notebook está sendo empurrado para cima por uma bateria estufada. O correto é:', competency: 'C05', explanation: 'Interromper o uso, não carregar nem perfurar, manter em local seguro e encaminhar para substituição e descarte adequado.', ref: 'erros', critical: true }, ['Pressionar a bateria para o touchpad voltar', 'Continuar usando até a troca', 'Interromper o uso, não carregar e encaminhar para substituição e descarte adequado', 'Furar a bateria para aliviar a pressão'], 2),
    single({ id: 't02l08-q2', prompt: 'Onde se prende a pulseira antiestática?', competency: 'C05', explanation: 'Em parte metálica sem pintura do chassi (ou no ponto de aterramento da manta).', ref: 'oQueE' }, ['Na placa-mãe', 'Em parte metálica sem pintura do chassi', 'No cabo de rede', 'No monitor'], 1),
    single({ id: 't02l08-q3', prompt: 'Qual comando gera um relatório da saúde da bateria do notebook?', competency: 'C05', explanation: 'powercfg /batteryreport gera um HTML com capacidade de projeto, capacidade atual e histórico.', ref: 'demonstracao' }, ['chkdsk /batt', 'powercfg /batteryreport', 'ipconfig /battery', 'mdsched'], 1),
    single({ id: 't02l08-q4', prompt: 'Ao limpar com ar comprimido, o que fazer com as ventoinhas?', competency: 'C05', explanation: 'Segurá-las para que não girem com o jato.', ref: 'demonstracao' }, ['Deixar girar livremente', 'Segurá-las para não girarem', 'Removê-las sempre', 'Lubrificar com óleo antes'], 1),
    single({ id: 't02l08-q5', prompt: 'Placa-mãe com LED BOOT aceso. O que verificar?', competency: 'C05', explanation: 'Se o disco aparece na UEFI e se a ordem de boot está correta.', ref: 'diagnostico' }, ['Encaixe da memória', 'Se o disco aparece na UEFI e a ordem de boot', 'Conector EPS', 'Cabo do monitor'], 1),
    multi({ id: 't02l08-q6', prompt: 'Quais itens fazem parte de uma manutenção preventiva? (marque todas)', competency: 'C05', explanation: 'Limpeza, verificação de temperaturas e de saúde do disco e da bateria. Formatar periodicamente não é preventiva.', ref: 'oQueE' }, ['Limpeza de poeira', 'Verificar temperaturas', 'Verificar saúde do disco e da bateria', 'Formatar o computador todo mês'], [0, 1, 2]),
    single({ id: 't02l08-q7', prompt: 'Por que não colocar espaçadores em furos do gabinete que não coincidem com a placa-mãe?', competency: 'C05', explanation: 'O espaçador encosta em trilhas e pode causar curto.', ref: 'erros' }, ['Deixa a placa torta só esteticamente', 'Pode causar curto em trilhas da placa', 'Impede o uso de SSD', 'Reduz a velocidade da RAM'], 1),
    single({ id: 't02l08-q8', prompt: 'Uma estação será doada. O que fazer com o disco antes?', competency: 'C06', explanation: 'Sanitizar conforme o procedimento da empresa: dados pessoais em disco descartado são risco de vazamento.', ref: 'erros' }, ['Apagar a pasta Documentos', 'Formatação rápida basta', 'Sanitizar conforme o procedimento da empresa', 'Nada; o novo dono formata'], 2),
    single({ id: 't02l08-q9', prompt: 'Qual lei brasileira prevê logística reversa para eletroeletrônicos e baterias?', competency: 'C05', explanation: 'A Política Nacional de Resíduos Sólidos, Lei 12.305/2010.', ref: 'dicas' }, ['Lei 13.709/2018 (LGPD)', 'Lei 12.305/2010 (PNRS)', 'Lei 12.965/2014 (Marco Civil)', 'Lei 8.078/1990 (CDC)'], 1),
    single({ id: 't02l08-q10', prompt: 'No relatório de bateria, DESIGN CAPACITY 50.000 mWh e FULL CHARGE CAPACITY 31.000 mWh. A bateria tem:', competency: 'C05', explanation: '31.000 / 50.000 = 62% da capacidade original.', ref: 'demonstracao' }, ['31% da capacidade original', '62% da capacidade original', '81% da capacidade original', '100%; os valores são independentes'], 1),
  ],
  drawCount: 5,
  glossary: [
    { term: 'ESD', def: 'Descarga eletrostática; pode danificar componentes sem ser percebida.' },
    { term: 'Espaçador (standoff)', def: 'Peça que fixa a placa-mãe ao gabinete mantendo distância da chapa.' },
    { term: 'I/O shield', def: 'Espelho traseiro que cobre a abertura das portas da placa-mãe no gabinete.' },
    { term: 'LEDs de diagnóstico', def: 'Indicadores CPU, DRAM, VGA e BOOT que mostram em que etapa o POST parou.' },
    { term: 'Pasta térmica', def: 'Composto que preenche irregularidades entre processador e dissipador para melhorar a troca de calor.' },
    { term: 'Logística reversa', def: 'Retorno de produtos e resíduos ao fabricante ou ao ciclo de reciclagem, previsto na PNRS.' },
    { term: 'Sanitização de mídia', def: 'Processo que torna dados irrecuperáveis antes de reutilizar ou descartar um dispositivo.' },
  ],
}
