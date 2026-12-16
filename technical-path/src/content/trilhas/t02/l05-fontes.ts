import type { Lesson } from '../../types'
import { figure, SRC, cases, dont, info, legacy, multi, p, single, steps, table, tip, tree, ul, warn, widget } from '../../helpers'

export const t02l05: Lesson = {
  id: 't02-l05',
  trackId: 't02',
  module: 5,
  order: 5,
  title: 'Fontes ATX e energia: tensões, conectores, potência e proteção',
  summary: 'O que a fonte entrega, como dimensionar a potência, o que o 80 PLUS mede, conectores de 24 pinos a 12V-2x6, nobreak e a regra: fonte não se abre.',
  durationMin: 45,
  competencies: ['C04', 'C05'],
  reviewedAt: '2026-12-16',
  technologies: [
    { name: 'Chave seletora 127/220 V, conector Molex de 4 pinos, AT', status: 'legado' },
    { name: 'ATX 3.x com PFC ativo, 12V-2x6 (antes 12VHPWR)', status: 'atual' },
  ],
  sources: [SRC.intelAtx3, SRC.plus80, SRC.pcisig, SRC.comptiaAplus],
  sections: {
    oQueE: [
      p('A **fonte de alimentação** (PSU) converte a corrente alternada da tomada (127 V ou 220 V no Brasil) nas tensões contínuas usadas pelo computador:'),
      table(
        ['Saída', 'Alimenta'],
        [
          ['+12 V', 'Processador (via VRM), placa de vídeo, motores de HD, ventoinhas. É a linha que carrega quase toda a potência.'],
          ['+5 V', 'USB, parte dos circuitos de armazenamento e lógica'],
          ['+3,3 V', 'Lógica da placa-mãe, alguns slots e memórias'],
          ['+5 VSB (standby)', 'Fica ligada sempre que a fonte está na tomada: permite ligar pelo botão, pela rede (Wake-on-LAN) e carregar USB com o PC desligado'],
        ],
      ),
      p('O padrão **ATX** (o guia de projeto atual é o ATX 3.x, da Intel) define tensões, tolerâncias, conectores e sinais como o **Power Good**, que avisa a placa-mãe que as tensões estabilizaram.'),
      legacy('Chave 127/220 V', 'Fontes antigas tinham chave seletora de tensão. Ligar uma fonte em “115 V” numa tomada de 220 V a danifica. Fontes atuais com **PFC ativo** aceitam automaticamente de ~100 a 240 V. Ao encontrar a chave em uma máquina antiga, confira antes de ligar.'),
    ],
    paraQueServe: [
      ul(
        'Fonte subdimensionada ou de baixa qualidade causa desligamentos sob carga, reinicializações e, em casos graves, danos a outros componentes.',
        'Dimensionar a fonte corretamente é parte de qualquer upgrade de placa de vídeo.',
        'Diagnosticar “não liga” passa obrigatoriamente pela energia: tomada, cabo, fonte, conectores.',
      ),
    ],
    comoFunciona: [
      figure('conectores-fonte'),
      p('**Conectores principais:**'),
      table(
        ['Conector', 'Destino', 'Observação'],
        [
          ['ATX 24 pinos (20+4)', 'Placa-mãe', 'Alimentação principal'],
          ['EPS 8 pinos (4+4)', 'Processador (VRM)', 'Placas de alto consumo podem ter dois'],
          ['PCIe 6+2 pinos', 'Placa de vídeo', 'Até 150 W por conector de 8 pinos; o slot fornece até 75 W'],
          ['12V-2x6 (16 pinos)', 'Placas de vídeo recentes', 'Até 600 W em um conector; sucessor do 12VHPWR. Deve encaixar até o fim'],
          ['SATA power', 'SSDs 2,5", HDs, periféricos', '15 pinos, em L'],
          ['Molex 4 pinos', 'Periféricos antigos, alguns acessórios', 'Legado'],
        ],
      ),
      p('**Potência.** O rótulo informa a potência contínua total (ex.: 650 W) e quanto dela está disponível no +12 V. Para dimensionar: some o consumo de pico estimado dos componentes e aplique uma margem. Para a placa de vídeo, respeite também a **fonte recomendada pelo fabricante**, que já considera o sistema inteiro.'),
      widget('psu-calculator'),
      p('**Eficiência e 80 PLUS.** Eficiência é quanto da energia retirada da tomada chega aos componentes; o resto vira calor. A certificação **80 PLUS** (programa da CLEAResult) define níveis mínimos de eficiência em diferentes cargas:'),
      table(
        ['Nível', 'Eficiência mínima a 50% da carga (115 V interno)'],
        [['80 PLUS (Standard)', '80%'], ['Bronze', '85%'], ['Silver', '88%'], ['Gold', '90%'], ['Platinum', '92%'], ['Titanium', '94%']],
        'Os requisitos também valem para 20% e 100% de carga (Titanium inclui 10%). Valores para redes de 230 V são mais altos.',
      ),
      info('80 PLUS não mede qualidade de proteção', 'A certificação mede eficiência. Não informa a qualidade dos componentes, das proteções ou a estabilidade das tensões. Fontes confiáveis informam proteções como **OVP** (sobretensão), **UVP** (subtensão), **OCP** (sobrecorrente), **OPP** (sobrepotência), **SCP** (curto-circuito) e **OTP** (sobretemperatura).'),
    ],
    ondeUsado: [
      ul(
        'Especificação de estações e upgrades de placa de vídeo.',
        'Atendimento de “não liga” e “desliga sozinho”.',
        'Proteção elétrica: **nobreak** (UPS) em estações críticas, servidores e equipamentos de rede.',
        'Ambientes com instalação elétrica ruim: aterramento e tomadas no padrão brasileiro (NBR 14136) feitos por eletricista.',
      ),
    ],
    exemplos: [
      cases(
        ['Desliga ao abrir jogos ou renderizar', 'Placa de vídeo nova de 220 W em fonte genérica de “500 W” sem certificação. Sob carga, a proteção da fonte desarma. Com fonte dimensionada e de qualidade, o problema acabou.'],
        ['Não liga, nenhum LED', 'A chave traseira da fonte (I/O) estava em O depois da limpeza. Antes de suspeitar da fonte, confira tomada, filtro de linha, cabo e chave.'],
        ['Conector da placa de vídeo derretido', 'Conector 12VHPWR mal encaixado aqueceu. O padrão foi revisado (12V-2x6), mas a regra continua: encaixe completo, sem curvas forçadas junto ao conector.'],
        ['Queda de energia todos os dias às 14h', 'Estação de faturamento perde trabalho com quedas rápidas de energia. A solução foi um nobreak, com desligamento automático configurado.'],
      ),
    ],
    demonstracao: [
      steps(
        [
          ['Energia externa', 'Tomada funcionando (teste com outro aparelho), filtro de linha ligado, cabo de força firme, chave I/O da fonte em “I”.'],
          ['Sinais de vida', 'LED da placa-mãe aceso (5VSB presente)? Ventoinhas giram por um instante?'],
          ['Botão do gabinete', 'Confira o conector POWER SW. Em bancada, um técnico pode acionar os pinos do painel frontal para descartar o botão.'],
          ['Conectores internos', '24 pinos e EPS firmes, sem pinos recuados.'],
          ['Teste da fonte', 'Use um **testador de fonte ATX** ou substitua por uma fonte sabidamente boa. Não abra a fonte.'],
        ],
        'Roteiro de verificação de “não liga” (em bancada, PC desconectado durante as mudanças)',
      ),
    ],
    problemas: [
      ul(
        'Não liga: energia externa, chave I/O, botão, conectores, fonte com defeito.',
        'Desliga sob carga: fonte subdimensionada, proteção desarmando, superaquecimento.',
        'Cheiro de queimado ou estalo: desligue da tomada imediatamente e não religue.',
        'Ventoinha da fonte parada: a fonte vai superaquecer.',
        'Conector de vídeo aquecendo ou derretido: encaixe incompleto ou cabo forçado.',
      ),
    ],
    diagnostico: [
      tree('PC não liga ou desliga sozinho', [
        ['Nenhum sinal de vida (sem LED, sem ventoinha)?', 'Energia externa e chave I/O; depois cabo de força; depois testador de fonte ou fonte de teste.'],
        ['Ventoinhas giram, mas sem imagem?', 'A fonte provavelmente está entregando energia. Siga para memória, vídeo e LEDs de diagnóstico (aulas 2, 6 e 8).'],
        ['Desliga só sob carga pesada?', 'Compare o consumo estimado com a fonte; verifique temperatura de CPU e GPU.'],
        ['Cheiro de queimado?', 'Retire da tomada, não religue e encaminhe a fonte para substituição.'],
      ]),
    ],
    erros: [
      dont('Abrir a fonte', 'Capacitores internos podem manter tensão perigosa mesmo com a fonte fora da tomada. Fonte com defeito se substitui; o reparo é para técnico especializado em eletrônica.'),
      dont('Usar adaptadores improvisados', 'Adaptador de Molex/SATA para alimentar placa de vídeo ou conectores forçados sobrecarregam cabos e podem derreter conectores.'),
      dont('Escolher pela potência estampada', 'Fonte genérica de “600 W” pode entregar bem menos com segurança. Prefira fabricante confiável, com potência no +12 V e proteções informadas.'),
    ],
    dicas: [
      tip('Margem saudável', 'Dimensione com folga (nesta plataforma usamos 25% sobre o pico estimado). Fonte trabalhando com folga esquenta menos e costuma ser mais silenciosa.'),
      tip('Nobreak e estabilizador', 'Fontes com PFC ativo já operam em ampla faixa de tensão. Para quedas e oscilações, o equipamento de proteção indicado é o **nobreak**. Siga a política da empresa.'),
      warn('Segurança elétrica', 'Trabalhe sempre com o equipamento fora da tomada. Tomada sem aterramento ou com fios expostos é assunto para eletricista, não para o suporte.'),
    ],
  },
  practice: [
    single({ id: 't02l05-p1', prompt: 'Qual linha da fonte fica energizada mesmo com o PC desligado, enquanto ele está na tomada?', competency: 'C04', explanation: 'A +5 VSB (standby), usada para ligar pelo botão, Wake-on-LAN e USB carregando.', ref: 'oQueE' }, ['+12 V', '+5 VSB', '+3,3 V', '−12 V'], 1),
    single({ id: 't02l05-p2', prompt: 'O que a certificação 80 PLUS mede?', competency: 'C04', explanation: 'Eficiência energética em diferentes cargas. Não mede qualidade de proteções.', ref: 'comoFunciona' }, ['Potência máxima', 'Eficiência', 'Tempo de garantia', 'Ruído'], 1),
  ],
  bank: [
    single({ id: 't02l05-q1', prompt: 'Uma fonte com defeito exala cheiro de queimado. O técnico N1 deve:', competency: 'C05', explanation: 'Desligar da tomada, não religar e substituir a fonte. Fontes não se abrem: capacitores podem guardar tensão perigosa.', ref: 'erros', critical: true }, ['Abrir a fonte e procurar o componente queimado', 'Desligar da tomada, não religar e substituir a fonte', 'Ligar novamente para confirmar', 'Trocar só o fusível interno'], 1),
    single({ id: 't02l05-q2', prompt: 'Qual linha da fonte carrega quase toda a potência de CPU e GPU?', competency: 'C04', explanation: '+12 V alimenta o VRM do processador e a placa de vídeo.', ref: 'oQueE' }, ['+3,3 V', '+5 V', '+12 V', '+5 VSB'], 2),
    single({ id: 't02l05-q3', prompt: 'Quanto um conector PCIe de 8 pinos pode fornecer à placa de vídeo, pela especificação?', competency: 'C04', explanation: 'Até 150 W por conector de 8 pinos; o slot PCIe x16 fornece até 75 W.', ref: 'comoFunciona' }, ['75 W', '150 W', '300 W', '600 W'], 1),
    single({ id: 't02l05-q4', prompt: 'Uma fonte 80 PLUS Gold, em 115 V, deve ter eficiência mínima de quanto a 50% da carga?', competency: 'C04', explanation: 'Gold exige 90% a 50% da carga (115 V interno).', ref: 'comoFunciona' }, ['80%', '85%', '90%', '94%'], 2),
    single({ id: 't02l05-q5', prompt: 'O PC não dá nenhum sinal de vida depois de uma limpeza. O primeiro item a conferir é:', competency: 'C05', explanation: 'Energia externa e chave I/O da fonte: verificações simples antes de suspeitar de componentes.', ref: 'demonstracao' }, ['Reinstalar o Windows', 'Tomada, cabo de força e chave I/O da fonte', 'Trocar a placa-mãe', 'Atualizar a BIOS'], 1),
    multi({ id: 't02l05-q6', prompt: 'Quais são proteções de uma fonte de qualidade? (marque todas)', competency: 'C04', explanation: 'OVP, OCP e SCP são proteções. PFC é correção do fator de potência, não proteção.', ref: 'comoFunciona' }, ['OVP (sobretensão)', 'OCP (sobrecorrente)', 'SCP (curto-circuito)', 'XMP'], [0, 1, 2]),
    single({ id: 't02l05-q7', prompt: 'Uma máquina antiga tem chave seletora na fonte em “115 V” e será ligada em tomada de 220 V. O que acontece?', competency: 'C05', explanation: 'A fonte pode ser danificada. Ajuste a chave para 230 V antes de ligar.', ref: 'oQueE' }, ['Funciona normalmente', 'A fonte pode ser danificada', 'Fica só mais lenta', 'O PC liga em modo de segurança'], 1),
    single({ id: 't02l05-q8', prompt: 'Uma estação de faturamento perde trabalho com quedas rápidas de energia. Solução indicada:', competency: 'C05', explanation: 'Nobreak (UPS), que mantém a alimentação durante a queda e permite desligamento seguro.', ref: 'dicas' }, ['Fonte de maior potência', 'Nobreak', 'Filtro de linha simples', 'Mais memória RAM'], 1),
    single({ id: 't02l05-q9', prompt: 'Qual cuidado evita o aquecimento do conector 12V-2x6/12VHPWR?', competency: 'C05', explanation: 'Encaixe completo e sem curvas forçadas junto ao conector.', ref: 'exemplos' }, ['Usar adaptador Molex', 'Encaixar até o fim, sem curvas forçadas junto ao conector', 'Deixar o conector meio encaixado', 'Usar fonte sem PFC'], 1),
    single({ id: 't02l05-q10', prompt: 'Ventoinhas giram ao ligar, mas não há imagem. Isso sugere:', competency: 'C05', explanation: 'A fonte está entregando energia; investigue memória, vídeo e LEDs de diagnóstico.', ref: 'diagnostico' }, ['Fonte totalmente morta', 'Fonte provavelmente entregando energia; investigar memória e vídeo', 'Tomada sem energia', 'Chave I/O desligada'], 1),
  ],
  drawCount: 5,
  glossary: [
    { term: 'PSU', def: 'Power Supply Unit: fonte de alimentação do computador.' },
    { term: '+5 VSB', def: 'Linha de standby da fonte, energizada sempre que ela está na tomada.' },
    { term: 'Power Good', def: 'Sinal da fonte que informa à placa-mãe que as tensões estão estáveis.' },
    { term: '80 PLUS', def: 'Certificação de eficiência energética de fontes, em níveis de Standard a Titanium.' },
    { term: 'PFC ativo', def: 'Correção ativa do fator de potência; permite operar em ampla faixa de tensão de entrada.' },
    { term: 'Nobreak (UPS)', def: 'Equipamento com bateria que mantém a alimentação durante quedas de energia.' },
    { term: '12V-2x6', def: 'Conector de 16 pinos para placas de vídeo de alto consumo, até 600 W.' },
  ],
}
