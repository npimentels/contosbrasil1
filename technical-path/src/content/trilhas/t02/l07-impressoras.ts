import type { Lesson } from '../../types'
import { figure, SRC, cases, code, dont, info, legacy, multi, order, p, single, table, tip, tree, ul, warn, widget } from '../../helpers'

export const t02l07: Lesson = {
  id: 't02-l07',
  trackId: 't02',
  module: 7,
  order: 7,
  title: 'Impressoras: tecnologias, conexão, fila de impressão e defeitos comuns',
  summary: 'Laser, jato de tinta, térmica e matricial; o processo laser em 7 etapas e os defeitos de cada uma; drivers, impressão em rede, fila travada, atolamento e impressão segura.',
  durationMin: 50,
  competencies: ['C07', 'C04'],
  reviewedAt: '2026-12-16',
  technologies: [
    { name: 'Impressora matricial (ainda usada em formulários com cópias carbono), conexão paralela', status: 'legado' },
    { name: 'Laser e tanque de tinta em rede, impressão segura com liberação por PIN ou crachá', status: 'atual' },
  ],
  sources: [SRC.comptiaAplus, SRC.msPrintMgmt],
  sections: {
    oQueE: [
      p('Impressoras são o equipamento com mais peças móveis e consumíveis que o suporte atende. As principais tecnologias:'),
      table(
        ['Tecnologia', 'Como imprime', 'Onde aparece'],
        [
          ['Laser', 'Toner (pó) atraído eletrostaticamente para um cilindro e fundido no papel pelo calor', 'Escritórios, alto volume de texto'],
          ['Jato de tinta / tanque de tinta', 'Gotas de tinta líquida lançadas por um cabeçote', 'Fotos, cor, baixo volume; tanque reduz o custo por página'],
          ['Térmica direta', 'Papel termossensível escurece com o calor da cabeça; sem tinta', 'Cupons, senhas, etiquetas temporárias. A impressão desbota com o tempo'],
          ['Térmica por transferência', 'Calor transfere tinta de uma fita (ribbon) para a etiqueta', 'Etiquetas duráveis, códigos de barras em logística'],
          ['Matricial (impacto)', 'Agulhas batem numa fita contra o papel', 'Formulários contínuos com cópias carbono'],
        ],
      ),
      legacy('Matricial e porta paralela', 'A impressora matricial ainda existe onde se precisa de cópias carbono. A porta paralela (LPT) é legada; equipamentos atuais usam USB ou rede.'),
    ],
    paraQueServe: [
      ul(
        'Impressão está entre os motivos mais frequentes de chamados de N1: fila travada, atolamento, qualidade ruim, impressora “offline”.',
        'Saber a tecnologia ajuda a ligar o defeito à peça: mancha que sai com o dedo numa laser aponta para o fusor; faixas numa jato de tinta apontam para o cabeçote.',
        'Impressoras de rede exigem conhecimento de IP, drivers e servidores de impressão.',
      ),
    ],
    comoFunciona: [
      figure('caminho-papel-laser'),
      p('**O processo laser em 7 etapas.** Clique em cada etapa para ver o que acontece e qual defeito ela costuma causar:'),
      widget('laser-process'),
      p('**Conexão e driver.** A impressora pode ser ligada por USB, rede cabeada ou Wi-Fi. Em empresas, o padrão é a impressora em rede com **IP fixo ou reservado no DHCP**, instalada nos computadores diretamente (porta TCP/IP) ou por um **servidor de impressão** que distribui as filas e drivers.'),
      p('**Spooler.** No Windows, o serviço **Spooler de Impressão** recebe os trabalhos e os entrega à impressora. Um trabalho corrompido pode travar a fila inteira.'),
      info('Impressão segura (liberação)', 'Em muitas empresas, o documento só sai quando o usuário se identifica na impressora (PIN ou crachá). Isso evita documentos com dados pessoais esquecidos na bandeja, um cuidado alinhado à LGPD.'),
    ],
    ondeUsado: [
      ul(
        'Escritórios: multifuncionais laser em rede (impressão, cópia, digitalização para e-mail ou pasta).',
        'Varejo e saúde: térmicas para cupons, pulseiras e etiquetas.',
        'Logística: térmicas por transferência para etiquetas de código de barras.',
        'Contratos de **outsourcing de impressão**: o fornecedor faz a manutenção; o suporte interno faz a primeira triagem e abre o chamado com o fornecedor.',
      ),
    ],
    exemplos: [
      cases(
        ['Fila travada no setor', 'Um PDF corrompido parou a fila. Cancelar pelo Windows não funcionou; foi preciso parar o spooler, limpar os arquivos da fila e reiniciar o serviço.'],
        ['Mancha que sai ao passar o dedo', 'Impressão laser com toner que não fixa: fusor com defeito ou no fim da vida útil. Substituição via kit de manutenção.'],
        ['Imagem fantasma (ghosting)', 'Impressão laser repete uma imagem mais clara mais abaixo na página: limpeza ou cilindro com problema.'],
        ['Impressora “offline” após troca de roteador', 'A impressora recebeu outro IP via DHCP. Uma reserva de IP no DHCP evitou a repetição.'],
        ['Cupom fiscal desbotado em meses', 'Papel térmico direto se degrada com calor, luz e o tempo. Para guardar, digitalize.'],
      ),
    ],
    demonstracao: [
      p('Consultar e cancelar trabalhos com PowerShell (módulo **PrintManagement**):'),
      code(
        'Get-Printer | Select-Object Name, DriverName, PortName, PrinterStatus\nGet-PrintJob -PrinterName "RH-Laser-01"\nGet-PrintJob -PrinterName "RH-Laser-01" | Where-Object Id -eq 7 | Remove-PrintJob',
        'Nome de impressora fictício. Remover trabalhos de outros usuários exige permissão.',
      ),
      p('Se a fila não limpa, o procedimento clássico, em **prompt de comando como administrador**:'),
      code(
        'net stop spooler\nREM apague os ARQUIVOS dentro de C:\\Windows\\System32\\spool\\PRINTERS (não a pasta)\nnet start spooler',
        'Todos os trabalhos pendentes daquele computador são descartados: avise os usuários antes.',
      ),
      warn('Servidor de impressão', 'Em um servidor de impressão, parar o spooler interrompe a impressão de todo o setor. É ação de N2 ou deve seguir a mudança autorizada. Não faça em horário crítico sem avisar.'),
    ],
    problemas: [
      ul(
        'Fila travada ou documentos “Na fila” que não saem.',
        'Impressora offline: cabo, Wi-Fi, mudança de IP, impressora em economia de energia.',
        'Atolamento de papel: papel úmido ou fora da especificação, roletes gastos, bandeja mal ajustada, objeto estranho.',
        'Qualidade: falhas, faixas, manchas, fantasma, impressão clara.',
        'Driver errado: caracteres estranhos ou páginas com códigos em vez do documento.',
      ),
    ],
    diagnostico: [
      tree('Usuário não consegue imprimir', [
        ['Só esse usuário ou o setor inteiro?', 'Setor inteiro: impressora, rede ou servidor. Um usuário: computador, driver ou permissões.'],
        ['A impressora tem erro no visor?', 'Atolamento, papel, toner ou porta aberta: resolva no equipamento primeiro.'],
        ['A impressora responde na rede?', 'Teste com ping ao IP e imprima a página de configuração pelo painel da própria impressora.'],
        ['A fila tem trabalho travado?', 'Cancele pela fila ou com Remove-PrintJob; se não sair, limpe o spooler.'],
        ['Página de teste do Windows sai, mas o documento não?', 'Problema no arquivo ou no aplicativo; tente outro documento ou exporte para PDF.'],
      ]),
    ],
    erros: [
      dont('Puxar papel atolado no meio do fusor quente', 'O fusor trabalha em temperatura capaz de queimar. Desligue, aguarde esfriar e retire o papel no sentido indicado pelo fabricante, sem rasgar.'),
      dont('Aspirar toner com aspirador comum', 'O pó fino de toner passa pelo filtro comum e se espalha no ar. Use aspirador próprio para toner ou o procedimento do fabricante; se cair na pele, lave com água fria.'),
      dont('Instalar “qualquer driver que funcione”', 'Driver errado causa erros, falta de recursos (frente e verso, bandejas) e páginas com códigos. Use o driver do fabricante ou o fornecido pelo servidor de impressão.'),
    ],
    dicas: [
      tip('Página de configuração', 'Toda impressora de rede imprime pelo painel uma página com IP, versão de firmware e contadores. É o primeiro documento a pedir no chamado.'),
      tip('Nome que se encontra', 'Padronize nomes como SETOR-TIPO-NN (ex.: RH-Laser-01) e etiquete o equipamento com o mesmo nome.'),
      tip('Descarte de cartuchos', 'Cartuchos e toners usados entram na logística reversa: siga o programa do fabricante ou do contrato de outsourcing.'),
    ],
  },
  practice: [
    order({ id: 't02l07-p1', prompt: 'Coloque as etapas do processo de impressão laser na ordem:', competency: 'C07', explanation: 'Processamento, carga, exposição, revelação, transferência, fusão e limpeza.', ref: 'comoFunciona' }, ['Processamento', 'Carga', 'Exposição', 'Revelação', 'Transferência', 'Fusão', 'Limpeza']),
    single({ id: 't02l07-p2', prompt: 'Numa impressão laser, o toner sai ao passar o dedo. Qual etapa falhou?', competency: 'C07', explanation: 'Fusão: o fusor não fixou o toner no papel com calor e pressão.', ref: 'comoFunciona' }, ['Carga', 'Exposição', 'Fusão', 'Limpeza'], 2),
  ],
  bank: [
    single({ id: 't02l07-q1', prompt: 'Papel atolado dentro da área do fusor de uma laser que acabou de imprimir. O correto é:', competency: 'C07', explanation: 'Desligar, aguardar o fusor esfriar e retirar no sentido indicado pelo fabricante.', ref: 'erros', critical: true }, ['Puxar rapidamente para não esfriar', 'Desligar, aguardar esfriar e retirar no sentido indicado', 'Usar uma chave de fenda para soltar', 'Imprimir de novo para empurrar o papel'], 1),
    single({ id: 't02l07-q2', prompt: 'Que tipo de impressora é ideal para etiquetas de código de barras duráveis?', competency: 'C07', explanation: 'Térmica por transferência (ribbon): a etiqueta não desbota como no térmico direto.', ref: 'oQueE' }, ['Térmica direta', 'Térmica por transferência', 'Jato de tinta', 'Matricial'], 1),
    single({ id: 't02l07-q3', prompt: 'Qual serviço do Windows gerencia a fila de impressão?', competency: 'C07', explanation: 'O Spooler de Impressão (spooler).', ref: 'comoFunciona' }, ['Windows Update', 'Spooler de Impressão', 'DHCP Client', 'BITS'], 1),
    single({ id: 't02l07-q4', prompt: 'Uma impressão laser mostra uma cópia mais clara de parte da página repetida mais abaixo. Esse defeito é chamado de:', competency: 'C07', explanation: 'Imagem fantasma (ghosting), associada a limpeza ou cilindro.', ref: 'exemplos' }, ['Atolamento', 'Imagem fantasma (ghosting)', 'Banding de jato de tinta', 'Desbotamento térmico'], 1),
    single({ id: 't02l07-q5', prompt: 'A impressora do setor ficou “offline” logo após a troca do roteador. Causa provável e prevenção:', competency: 'C07', explanation: 'Ela recebeu outro IP via DHCP; uma reserva de IP (ou IP fixo documentado) evita a repetição.', ref: 'exemplos' }, ['Toner vazio; trocar toner', 'Mudança de IP; reserva no DHCP', 'Driver de vídeo; reinstalar', 'Papel úmido; trocar papel'], 1),
    single({ id: 't02l07-q6', prompt: 'Toner caiu no chão durante a troca do cartucho. Como limpar?', competency: 'C07', explanation: 'Aspirador próprio para toner ou o procedimento do fabricante. Aspirador comum espalha o pó fino.', ref: 'erros' }, ['Aspirador doméstico', 'Aspirador próprio para toner ou procedimento do fabricante', 'Água quente', 'Ar comprimido'], 1),
    multi({ id: 't02l07-q7', prompt: 'Quais ações limpam uma fila de impressão travada num computador? (marque todas)', competency: 'C07', explanation: 'Cancelar pela fila, usar Remove-PrintJob, ou parar o spooler, apagar os arquivos de spool\\PRINTERS e iniciar o serviço. Formatar não é uma ação de fila.', ref: 'demonstracao' }, ['Cancelar o trabalho pela fila de impressão', 'Get-PrintJob … | Remove-PrintJob', 'Parar o spooler, apagar os arquivos de spool\\PRINTERS e iniciar o spooler', 'Formatar o computador'], [0, 1, 2]),
    single({ id: 't02l07-q8', prompt: 'Por que a impressão segura (liberação por PIN ou crachá) é recomendada?', competency: 'C07', explanation: 'Evita documentos com dados pessoais esquecidos na bandeja; reduz desperdício.', ref: 'comoFunciona' }, ['Imprime mais rápido', 'Evita documentos com dados pessoais esquecidos na bandeja', 'Dispensa drivers', 'Aumenta a vida do fusor'], 1),
    single({ id: 't02l07-q9', prompt: 'O setor inteiro não imprime na mesma impressora. Por onde começar?', competency: 'C07', explanation: 'Problema comum a todos aponta para impressora, rede ou servidor: veja o visor e teste a conectividade.', ref: 'diagnostico' }, ['Reinstalar o Windows de cada usuário', 'Verificar a impressora (visor) e a conectividade de rede', 'Trocar o mouse', 'Limpar o cache do navegador'], 1),
    single({ id: 't02l07-q10', prompt: 'Páginas saem com códigos e símbolos estranhos em vez do documento. Causa mais provável:', competency: 'C07', explanation: 'Driver errado ou incompatível com a impressora.', ref: 'problemas' }, ['Toner baixo', 'Driver errado', 'Papel úmido', 'Fusor frio'], 1),
  ],
  drawCount: 5,
  glossary: [
    { term: 'Spooler', def: 'Serviço que recebe trabalhos de impressão e os entrega à impressora em fila.' },
    { term: 'Fusor', def: 'Conjunto aquecido que fixa o toner no papel por calor e pressão nas impressoras laser.' },
    { term: 'Cilindro (drum)', def: 'Componente fotossensível da laser onde se forma a imagem com toner.' },
    { term: 'Ribbon', def: 'Fita de tinta usada por impressoras térmicas de transferência e matriciais.' },
    { term: 'Impressão segura', def: 'Liberação do documento na impressora mediante PIN ou crachá.' },
    { term: 'Kit de manutenção', def: 'Conjunto de peças de desgaste (fusor, roletes) trocadas conforme o contador de páginas.' },
  ],
}
