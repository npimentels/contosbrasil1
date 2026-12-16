import type { Lesson } from '../../types'
import { figure, SRC, cases, dont, info, legacy, multi, order, p, single, table, tip, tree, ul, warn, widget } from '../../helpers'

export const t01l01: Lesson = {
  id: 't01-l01',
  trackId: 't01',
  module: 1,
  order: 1,
  title: 'História e gerações da computação',
  summary: 'Das válvulas ao microprocessador: o que mudou, por que mudou e como isso ainda aparece no parque de máquinas das empresas.',
  durationMin: 30,
  competencies: ['C02'],
  reviewedAt: '2026-12-15',
  technologies: [
    { name: 'ENIAC, válvulas, cartões perfurados', status: 'legado', note: 'interesse histórico' },
    { name: 'Arquitetura x86 (desde o Intel 8086, 1978)', status: 'atual', note: 'base dos PCs corporativos' },
  ],
  sources: [SRC.chmTimeline, SRC.edvac, SRC.intel4004, SRC.comptiaAplus],
  sections: {
    oQueE: [
      p('A história da computação é a sequência de tecnologias usadas para construir máquinas que **processam informação automaticamente**. A divisão em **gerações** é uma classificação didática: cada geração é marcada pelo componente eletrônico usado como “chave” para representar 0 e 1.'),
      table(
        ['Geração', 'Período aproximado', 'Componente-chave', 'Marco'],
        [
          ['1ª', '1940–1950s', 'Válvulas termiônicas', 'ENIAC (concluído em 1945, apresentado em 1946)'],
          ['2ª', 'fim dos 1950s–1960s', 'Transistores discretos', 'Transistor inventado nos Bell Labs (1947)'],
          ['3ª', '1960s–1970s', 'Circuitos integrados (CIs)', 'CI de Kilby (1958) e Noyce (1959)'],
          ['4ª', '1971 → hoje', 'Microprocessador', 'Intel 4004 (1971), primeiro microprocessador comercial'],
        ],
        'As datas de transição variam entre autores; os marcos são consenso.',
      ),
    ],
    paraQueServe: [
      p('Para o profissional de suporte, conhecer a evolução não é curiosidade: explica **por que** as coisas são como são. A compatibilidade x86 vem de 1978. Algumas portas e conectores antigos continuam existindo, e certos sistemas industriais ainda rodam em hardware de décadas atrás.'),
      ul(
        'Entender por que um PC moderno ainda executa programas feitos para gerações anteriores (compatibilidade retroativa da arquitetura x86).',
        'Reconhecer equipamentos legados no parque da empresa e os riscos que eles trazem.',
        'Ler documentação e anúncios que citam termos históricos (“PC compatível IBM”, “x86”, “x64”).',
      ),
    ],
    comoFunciona: [
      figure('geracoes-computador', 'Toque nos números para ver cada geração.'),
      p('Todo computador digital precisa de um elemento que funcione como **chave elétrica**: conduzindo (1) ou não conduzindo (0). O que mudou ao longo das gerações foi o componente que faz esse papel e, com ele, tamanho, consumo, velocidade e confiabilidade.'),
      widget('computing-timeline'),
      ul(
        '**Válvula**: um filamento aquecido emite elétrons; uma grade controla a passagem da corrente. Funciona, mas esquenta, consome muita energia e queima com frequência. O ENIAC usava cerca de 18 mil válvulas.',
        '**Transistor**: faz a mesma função de chave com material semicondutor (germânio e, depois, silício). É muito menor e mais frio, consome menos e dura muito mais.',
        '**Circuito integrado**: vários transistores, resistores e ligações fabricados juntos em uma única pastilha de silício. Isso elimina a montagem manual de componentes.',
        '**Microprocessador**: a unidade central de processamento inteira em um único CI. O Intel 4004 (1971) tinha cerca de 2.300 transistores; processadores atuais têm bilhões.',
      ),
      p('Outro marco conceitual é o **programa armazenado**, descrito no relatório do EDVAC (von Neumann, 1945): instruções e dados ficam na mesma memória. Isso permite trocar o programa sem refazer a fiação, como era necessário no ENIAC original. Esse modelo é o tema da aula “Arquitetura de von Neumann”.'),
      info('Lei de Moore', 'Em 1965, Gordon Moore observou que o número de componentes por circuito integrado dobrava em ritmo regular. Em 1975 ele revisou a projeção para aproximadamente a cada dois anos. É uma observação empírica sobre a indústria, não uma lei física, e o ritmo vem desacelerando nas últimas gerações.'),
    ],
    ondeUsado: [
      p('No dia a dia de TI, a história aparece como **legado ainda em produção**:'),
      ul(
        'Máquinas industriais, balanças, equipamentos médicos e de automação controlados por PCs antigos, às vezes com Windows XP ou 7, porque o software do fabricante não roda em sistemas novos.',
        'Interfaces seriais (RS-232) ainda usadas em impressoras fiscais e térmicas antigas, leitores, CLPs e na porta de console de switches.',
        'Sistemas de gestão antigos que exigem versões específicas de sistema operacional ou de componentes de 32 bits.',
      ),
    ],
    exemplos: [
      cases(
        ['Chão de fábrica', 'Um PC com Windows XP controla uma injetora. O fabricante da máquina não oferece software para versões novas. O papel do suporte é **isolar** esse PC da rede corporativa e da internet, documentar a exceção e manter uma imagem de backup.'],
        ['Inventário', 'No inventário do GLPI, aparecem estações com processadores de 2012. Saber a geração e a data de lançamento ajuda a classificar o que precisa ser substituído primeiro.'],
        ['Anúncio de vaga', '“Conhecimento em equipamentos legados e impressoras matriciais” é comum em vagas de varejo e indústria. Reconhecer a tecnologia evita surpresa no primeiro dia.'],
      ),
    ],
    demonstracao: [
      p('**Descubra a “idade” do processador de um computador Windows.** Abra o PowerShell (não precisa de administrador) e execute:'),
      { t: 'code', text: 'Get-CimInstance Win32_Processor | Select-Object Name, NumberOfCores, NumberOfLogicalProcessors', caption: 'PowerShell — consulta somente leitura ao WMI/CIM' },
      p('Com o nome do processador (ex.: “Intel(R) Core(TM) i5-8250U”), consulte o site do fabricante (Intel ARK ou AMD) para ver a data de lançamento. Assim você estima a geração e a idade do equipamento antes de recomendar um upgrade ou uma substituição.'),
      tip('Na prática', 'Programas de inventário como o agente do GLPI coletam essa informação automaticamente em todos os computadores. O comando manual serve para conferir uma máquina específica.'),
    ],
    problemas: [
      ul(
        'Software antigo que não instala em Windows 64 bits (instaladores de 16 bits não rodam em Windows x64).',
        'Equipamento com porta serial, sem porta equivalente no PC novo.',
        'Sistema legado sem atualizações de segurança conectado à rede corporativa.',
        'Peças de reposição indisponíveis para máquinas antigas.',
      ),
    ],
    diagnostico: [
      tree('Encontrei um equipamento legado. E agora?', [
        ['Ele precisa estar na rede?', 'Se não precisa, desconecte. Se precisa, peça ao N2/Redes uma VLAN isolada ou regras de firewall restritivas.'],
        ['O software exige aquele sistema?', 'Confirme com o fornecedor. Às vezes existe versão nova, ou a aplicação roda em máquina virtual.'],
        ['Falta porta física?', 'Adaptadores USB-serial resolvem muitos casos. Teste com o equipamento real antes de trocar o PC.'],
        ['Está documentado?', 'Registre a exceção no inventário e na base de conhecimento: motivo, responsável e prazo de revisão.'],
      ]),
    ],
    erros: [
      dont('Atualizar “no impulso”', 'Atualizar o sistema de um PC que controla uma máquina sem validar com o fornecedor pode parar uma linha de produção.'),
      dont('Confundir antigo com inútil', 'Um equipamento legado pode ser crítico para o negócio. Trate como ativo de risco, não como lixo.'),
      dont('Achar que “x86” significa “32 bits”', 'x86 é a família de arquitetura. Hoje ela é quase sempre de 64 bits (x86-64, também chamada x64 ou AMD64).'),
    ],
    dicas: [
      tip('Datas que caem em prova e entrevista', 'Transistor (1947), circuito integrado (1958–59), microprocessador Intel 4004 (1971), IBM PC (1981), Intel 8086 (1978, origem do x86), AMD64 (primeiro Opteron em 2003).'),
      legacy('Sinalize o legado', 'Na plataforma, todo conteúdo legado traz este selo. No trabalho, faça o mesmo no inventário: uma etiqueta “legado” evita que alguém trate o equipamento como padrão.'),
      warn('Segurança', 'Sistemas sem suporte do fabricante (como o Windows XP) não recebem correções de segurança. Isolamento de rede não é opcional.'),
    ],
  },
  practice: [
    single({ id: 'l01-p1', prompt: 'Qual componente caracteriza a 3ª geração de computadores?', competency: 'C02', explanation: 'A 3ª geração é marcada pelos circuitos integrados, que reúnem vários transistores em uma pastilha de silício.', ref: 'oQueE' }, ['Válvulas', 'Transistores discretos', 'Circuitos integrados', 'Computação quântica'], 2),
    order({ id: 'l01-p2', prompt: 'Ordene do mais antigo para o mais recente:', competency: 'C02', explanation: 'Transistor (1947) → circuito integrado (1958–59) → Intel 4004 (1971) → IBM PC (1981).', ref: 'comoFunciona' }, ['Transistor', 'Circuito integrado', 'Intel 4004', 'IBM PC']),
    single({ id: 'l01-p3', prompt: 'O que significa dizer que um computador usa “programa armazenado”?', competency: 'C02', explanation: 'Instruções e dados ficam na memória. O programa pode ser trocado sem refazer ligações físicas.', ref: 'comoFunciona' }, ['O programa fica gravado em cartões perfurados', 'Instruções e dados ficam na mesma memória', 'O programa é gravado permanentemente no processador', 'O computador não precisa de memória'], 1),
  ],
  bank: [
    single({ id: 'l01-q1', prompt: 'Qual foi o principal problema operacional dos computadores de válvulas?', competency: 'C02', explanation: 'Válvulas aquecem, consomem muita energia e queimam com frequência, o que reduz a confiabilidade.', ref: 'comoFunciona' }, ['Eram lentos demais para cálculos', 'Calor, alto consumo e falhas frequentes', 'Não podiam ser programados', 'Usavam apenas números decimais em papel'], 1),
    single({ id: 'l01-q2', prompt: 'O Intel 4004 (1971) é historicamente reconhecido como:', competency: 'C02', explanation: 'Foi o primeiro microprocessador comercial: uma CPU inteira em um único chip.', ref: 'oQueE' }, ['O primeiro transistor', 'O primeiro microprocessador comercial', 'O primeiro processador de 64 bits', 'O primeiro computador pessoal'], 1),
    single({ id: 'l01-q3', prompt: 'Qual destas afirmações sobre a Lei de Moore está correta?', competency: 'C02', explanation: 'É uma observação empírica sobre a indústria. Não é uma lei física, e o ritmo tem desacelerado.', ref: 'comoFunciona' }, ['É uma lei da física que garante dobro de velocidade a cada ano', 'É uma observação sobre a densidade de componentes em CIs, não uma lei física', 'Afirma que o preço dos computadores dobra a cada dois anos', 'Foi formulada pela IBM em 1981'], 1),
    single({ id: 'l01-q4', prompt: 'Um PC com Windows XP controla uma máquina de produção e não pode ser atualizado. A conduta mais adequada do suporte é:', competency: 'C02', explanation: 'Sistemas sem suporte não recebem correções de segurança. O correto é isolar, documentar a exceção e manter backup, envolvendo N2/Redes para a segmentação.', ref: 'diagnostico', critical: true }, ['Atualizar para Windows 11 imediatamente', 'Deixá-lo na rede normal, já que sempre funcionou', 'Isolar da rede corporativa, documentar a exceção e manter backup da imagem', 'Desligar a máquina de produção'], 2),
    single({ id: 'l01-q5', prompt: 'A família de arquitetura usada pela grande maioria dos PCs corporativos tem origem em qual processador?', competency: 'C02', explanation: 'O Intel 8086 (1978) deu origem à família x86, estendida para 64 bits como x86-64 (x64/AMD64).', ref: 'dicas' }, ['Intel 4004', 'Intel 8086', 'Motorola 68000', 'ARM1'], 1),
    multi({ id: 'l01-q6', prompt: 'Marque as vantagens do transistor sobre a válvula:', competency: 'C02', explanation: 'O transistor é menor, aquece e consome menos e é mais confiável. A função lógica (chave liga/desliga) é a mesma.', ref: 'comoFunciona' }, ['Menor tamanho', 'Menor consumo e aquecimento', 'Maior confiabilidade', 'Permite representar mais de dois estados lógicos por chave'], [0, 1, 2]),
    single({ id: 'l01-q7', prompt: '“x64”, “x86-64” e “AMD64” se referem a:', competency: 'C02', explanation: 'São nomes da mesma extensão de 64 bits da arquitetura x86, introduzida pela AMD.', ref: 'erros' }, ['Três arquiteturas incompatíveis entre si', 'A mesma extensão de 64 bits da arquitetura x86', 'Arquiteturas exclusivas de servidores', 'Versões do Windows'], 1),
    order({ id: 'l01-q8', prompt: 'Ordene as gerações pelo componente-chave, da 1ª à 4ª:', competency: 'C02', explanation: 'Válvulas → transistores → circuitos integrados → microprocessador.', ref: 'oQueE' }, ['Válvulas', 'Transistores', 'Circuitos integrados', 'Microprocessador']),
    single({ id: 'l01-q9', prompt: 'Um software antigo de 16 bits não instala em um Windows 11. A explicação técnica é:', competency: 'C02', explanation: 'O Windows de 64 bits não executa aplicações de 16 bits. Alternativas: versão nova do software ou máquina virtual com sistema antigo isolado.', ref: 'problemas' }, ['Falta de memória RAM', 'Windows de 64 bits não executa aplicações de 16 bits', 'O antivírus sempre bloqueia programas antigos', 'O processador é de outra marca'], 1),
    single({ id: 'l01-q10', prompt: 'Qual a principal contribuição do relatório do EDVAC (1945)?', competency: 'C02', explanation: 'Descreveu o conceito de programa armazenado, base da arquitetura de von Neumann.', ref: 'comoFunciona' }, ['Inventou o transistor', 'Descreveu o conceito de programa armazenado', 'Criou a internet', 'Definiu o padrão USB'], 1),
  ],
  drawCount: 5,
  glossary: [
    { term: 'Válvula termiônica', def: 'Componente que controla corrente elétrica no vácuo; foi a chave lógica da 1ª geração de computadores.' },
    { term: 'Transistor', def: 'Componente semicondutor que atua como chave ou amplificador; base de toda a eletrônica digital moderna.' },
    { term: 'Circuito integrado (CI)', def: 'Pastilha de silício que contém muitos componentes eletrônicos fabricados em conjunto.' },
    { term: 'Microprocessador', def: 'CPU completa implementada em um único circuito integrado.' },
    { term: 'Programa armazenado', def: 'Conceito em que instruções e dados residem na mesma memória do computador.' },
    { term: 'Sistema legado', def: 'Tecnologia antiga ainda em uso porque o negócio depende dela, normalmente sem suporte do fabricante.' },
  ],
}

