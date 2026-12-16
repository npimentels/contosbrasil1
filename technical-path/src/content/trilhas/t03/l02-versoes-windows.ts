import type { Lesson } from '../../types'
import { figure, SRC, cases, code, dont, info, legacy, multi, p, single, table, tip, tree, ul, warn } from '../../helpers'

export const t03l02: Lesson = {
  id: 't03-l02',
  trackId: 't03',
  module: 2,
  order: 2,
  title: 'Versões, edições e ciclo de vida do Windows',
  summary: 'Do XP ao Windows 11: datas de fim de suporte, edições Home, Pro, Enterprise e Education, versões anuais, builds, requisitos do Windows 11 e x64 × ARM64.',
  durationMin: 45,
  competencies: ['C08'],
  reviewedAt: '2026-12-16',
  technologies: [
    { name: 'Windows XP, Vista, 7, 8, 8.1 e 10', status: 'legado', note: 'Sem suporte. O Windows 10 só recebe correções em quem contratou o programa ESU.' },
    { name: 'Windows 11 (versões anuais, x64 e ARM64), Windows 11 Enterprise LTSC', status: 'atual' },
  ],
  sources: [SRC.msLifecycleFaq, SRC.msW10End, SRC.msWin11Release, SRC.msWin11Req, SRC.comptiaAplus],
  sections: {
    oQueE: [
      p('O Windows existe em **versões** (XP, 7, 10, 11), **edições** (Home, Pro, Enterprise, Education) e, desde o Windows 10, em **atualizações de recursos** anuais identificadas por ano e semestre (por exemplo, 24H2) e por um número de **build**.'),
      p('Para o suporte, a pergunta mais importante é: **essa versão ainda recebe correções de segurança?** Isso depende do **ciclo de vida** publicado pela Microsoft.'),
      figure('linha-windows', 'Toque nos números para ver as datas de cada versão.'),
    ],
    paraQueServe: [
      ul(
        'Saber se um problema pode ser corrigido por atualização ou se a versão já está sem suporte.',
        'Identificar se um recurso existe na edição do usuário (ex.: ingresso em domínio só a partir do Pro).',
        'Planejar trocas de equipamento e migrações antes do fim do suporte.',
        'Registrar o chamado com a versão e o build corretos: o N2 e os fabricantes sempre perguntam.',
      ),
    ],
    comoFunciona: [
      p('**Edições.** Diferenças que mais aparecem no suporte corporativo:'),
      table(
        ['Recurso', 'Home', 'Pro', 'Enterprise / Education'],
        [
          ['Ingressar em domínio Active Directory', 'Não', 'Sim', 'Sim'],
          ['Editor de Política de Grupo local (gpedit.msc)', 'Não', 'Sim', 'Sim'],
          ['Gerenciamento completo do BitLocker', 'Não (apenas criptografia de dispositivo, em hardware compatível)', 'Sim', 'Sim'],
          ['Receber conexões de Área de Trabalho Remota', 'Não', 'Sim', 'Sim'],
          ['Prazo de suporte de cada versão anual', '24 meses', '24 meses', '36 meses'],
        ],
        'Resumo das diferenças mais comuns. Confira a lista completa na documentação da Microsoft.',
      ),
      p('**Atualizações.** O Windows recebe **atualizações de qualidade** todo mês (com correções de segurança, publicadas na segunda terça-feira) e uma **atualização de recursos** por ano, que muda a versão (23H2 → 24H2…). Cada versão anual tem seu próprio prazo de suporte: quem não atualiza a versão deixa de receber correções, mesmo estando no Windows 11.'),
      p('**Build.** Cada versão tem um número de build. Internamente, o Windows 11 ainda se identifica como versão 10.0; o que distingue é o build: a partir de **22000** é Windows 11.'),
      table(
        ['Versão', 'Build', 'Situação em dez/2026'],
        [
          ['Windows 10 22H2', '19045', 'Fim do suporte em 14/10/2025 (somente ESU)'],
          ['Windows 11 23H2', '22631', 'Encerrado (Home/Pro em nov/2025; Enterprise/Education em nov/2026)'],
          ['Windows 11 24H2', '26100', 'Encerrado para Home/Pro em out/2026; Enterprise/Education até out/2027'],
          ['Windows 11 25H2', '26200', 'Com suporte'],
        ],
        'Consulte sempre a página “Windows 11 release information” para a situação atualizada.',
      ),
      p('**Requisitos do Windows 11:** processador de 64 bits compatível (1 GHz, 2 núcleos ou mais, presente na lista da Microsoft), 4 GB de RAM, 64 GB de armazenamento, firmware **UEFI com Secure Boot** e **TPM 2.0**, vídeo compatível com DirectX 12/WDDM 2.0 e tela acima de 9" com 720p.'),
      p('**Arquitetura.** O Windows 11 é só de 64 bits, em duas variantes: **x64** (Intel e AMD) e **ARM64** (por exemplo, notebooks com Snapdragon). No ARM64, a maioria dos aplicativos x64 roda por emulação, mas **drivers precisam ser ARM64 nativos**: impressoras e scanners antigos podem não funcionar.'),
    ],
    ondeUsado: [
      ul(
        'Estações corporativas: Windows 11 Pro ou Enterprise, ingressadas em domínio ou no Entra ID (Trilha 05).',
        'Equipamentos dedicados (caixas eletrônicos, máquinas industriais): edições LTSC, com prazos longos e sem atualizações de recursos anuais.',
        'Inventário: a planilha ou ferramenta de ativos registra versão e build de cada máquina para planejar migrações.',
      ),
    ],
    exemplos: [
      cases(
        ['“Não consigo colocar o notebook no domínio”', 'O notebook comprado no varejo veio com Windows 11 Home, que não ingressa em domínio. A solução foi atualizar a licença para Pro, conforme o procedimento de compras.'],
        ['Computador sem receber atualizações', 'Windows 11 Pro na versão 23H2, já fora do prazo para Pro. Após a atualização de recursos para a versão atual, as correções mensais voltaram.'],
        ['Notebook ARM sem impressora', 'O fabricante da impressora antiga não oferece driver ARM64. Foi usada a impressão pelo driver genérico do Windows, e a troca da impressora entrou no planejamento.'],
        ['Máquina de produção com Windows 7', 'Equipamento sem suporte, ligado a um torno. Ficou isolado em rede separada conforme a política, sem navegação na internet, até a migração do software do fabricante.'],
      ),
    ],
    demonstracao: [
      p('**Descobrir versão e build:** pressione **Win + R**, digite `winver` e Enter. Ou vá em **Configurações > Sistema > Sobre** (mostra edição, versão e build).'),
      code('Get-CimInstance Win32_OperatingSystem | Select-Object Caption, Version, BuildNumber', 'Exemplo de saída: Microsoft Windows 11 Pro · 10.0.26100 · 26100'),
      p('**Verificar requisitos rapidamente:** `tpm.msc` mostra se há TPM e sua versão; `msinfo32` mostra o **Modo de BIOS** (UEFI ou Herdado) e o **Estado da Inicialização Segura** (Trilha 01, aula 5).'),
      info('Aplicativo oficial', 'O aplicativo Verificação de Integridade do PC, da Microsoft, informa se o computador atende aos requisitos do Windows 11.'),
    ],
    problemas: [
      ul(
        'Recurso ausente porque a edição é Home (domínio, gpedit, Área de Trabalho Remota como host).',
        'Versão anual vencida: sem atualizações de segurança.',
        'Computador não atende aos requisitos do Windows 11 (TPM desativado, BIOS em modo legado, processador fora da lista).',
        'Driver inexistente para ARM64.',
        'Software antigo que só roda em versões sem suporte.',
      ),
    ],
    diagnostico: [
      tree('A atualização para o Windows 11 não é oferecida', [
        ['TPM aparece desativado em tpm.msc?', 'Pode estar desligado no firmware (fTPM/PTT). Ativação segue o procedimento da empresa, com atenção ao BitLocker.'],
        ['msinfo32 mostra Modo de BIOS “Herdado”?', 'Disco MBR e firmware em modo legado: a conversão para UEFI/GPT é tarefa planejada, com backup (N2).'],
        ['Processador fora da lista compatível?', 'Não há caminho suportado: o equipamento entra no plano de substituição.'],
        ['Computador gerenciado pela empresa?', 'A TI pode estar segurando a atualização por política. Verifique antes de forçar.'],
      ]),
    ],
    erros: [
      dont('Contornar os requisitos do Windows 11 em máquina corporativa', 'Instalações fora dos requisitos não têm garantia de receber atualizações e violam a padronização. Siga o plano da empresa.'),
      dont('Achar que “Windows 11” significa “atualizado”', 'Cada versão anual tem prazo próprio. Confira a versão e o build, não só o nome.'),
      warn('Equipamento sem suporte na rede', 'Sistemas como XP e 7 não recebem correções de segurança. Não os conecte à rede corporativa sem a aprovação e as proteções definidas pela segurança.'),
    ],
    dicas: [
      tip('Sempre registre a versão e o build', 'Em todo chamado de Windows, anote edição, versão e build (ex.: Windows 11 Pro 24H2, build 26100). Muitas falhas são específicas de um build.'),
      tip('Acompanhe o “release health”', 'A página de informações de versão da Microsoft lista problemas conhecidos de cada atualização. Antes de investigar um erro novo após o Patch Tuesday, confira se já é um problema conhecido.'),
      legacy('Windows 10', 'O suporte terminou em 14/10/2025. Depois disso, só recebem correções as máquinas inscritas no programa pago de Atualizações de Segurança Estendidas (ESU), por tempo limitado. Trate-o como legado e priorize a migração.'),
    ],
  },
  practice: [
    single({ id: 't03l02-p1', prompt: 'Um notebook com Windows 11 Home precisa entrar no domínio da empresa. O que fazer?', competency: 'C08', explanation: 'A edição Home não ingressa em domínio. É preciso atualizar para Pro (ou superior), conforme o processo da empresa.', ref: 'comoFunciona' }, ['Ingressar normalmente pelo Configurações', 'Atualizar a edição para Pro ou superior', 'Reinstalar o Windows Home', 'Desativar o firewall'], 1),
    single({ id: 't03l02-p2', prompt: 'Qual comando abre a janela com a versão e o build do Windows?', competency: 'C08', explanation: 'winver mostra edição, versão e build.', ref: 'demonstracao' }, ['msconfig', 'winver', 'regedit', 'tpm.msc'], 1),
  ],
  bank: [
    single({ id: 't03l02-q1', prompt: 'Em que data terminou o suporte do Windows 10?', competency: 'C08', explanation: '14 de outubro de 2025. Depois disso, só máquinas inscritas no ESU recebem correções.', ref: 'dicas' }, ['14/01/2020', '10/01/2023', '14/10/2025', 'O Windows 10 ainda tem suporte normal'], 2),
    single({ id: 't03l02-q2', prompt: 'Um build 22631 corresponde a:', competency: 'C08', explanation: 'Builds a partir de 22000 são Windows 11; 22631 é o 23H2.', ref: 'comoFunciona' }, ['Windows 10 22H2', 'Windows 11 23H2', 'Windows 8.1', 'Windows Server 2012'], 1),
    single({ id: 't03l02-q3', prompt: 'Quanto tempo de suporte tem cada versão anual do Windows 11 Pro?', competency: 'C08', explanation: '24 meses para Home e Pro; 36 meses para Enterprise e Education.', ref: 'comoFunciona' }, ['12 meses', '24 meses', '36 meses', '10 anos'], 1),
    multi({ id: 't03l02-q4', prompt: 'Quais são requisitos do Windows 11? (marque todas)', competency: 'C08', explanation: 'TPM 2.0, UEFI com Secure Boot, 4 GB de RAM e processador de 64 bits compatível. Não há versão de 32 bits.', ref: 'comoFunciona' }, ['TPM 2.0', 'UEFI com Secure Boot', '4 GB de RAM', 'Processador de 32 bits'], [0, 1, 2]),
    single({ id: 't03l02-q5', prompt: 'Qual edição NÃO permite ingressar em domínio Active Directory?', competency: 'C08', explanation: 'A edição Home.', ref: 'comoFunciona' }, ['Pro', 'Enterprise', 'Education', 'Home'], 3),
    single({ id: 't03l02-q6', prompt: 'Num notebook com Windows 11 ARM64, uma impressora antiga não funciona, mas os aplicativos x64 sim. Por quê?', competency: 'C08', explanation: 'Aplicativos x64 podem rodar por emulação, mas drivers precisam ser ARM64 nativos.', ref: 'comoFunciona' }, ['ARM64 não aceita impressoras', 'Drivers precisam ser ARM64 nativos; aplicativos x64 rodam por emulação', 'Falta memória', 'O spooler não existe no ARM64'], 1),
    single({ id: 't03l02-q7', prompt: 'Um computador com Windows 11 Pro está em uma versão anual vencida. Consequência:', competency: 'C08', explanation: 'Deixa de receber atualizações de qualidade, inclusive de segurança, até atualizar para uma versão com suporte.', ref: 'comoFunciona' }, ['Nenhuma: o Windows 11 sempre tem suporte', 'Deixa de receber correções de segurança', 'O Windows desativa a licença', 'Volta para o Windows 10'], 1),
    single({ id: 't03l02-q8', prompt: 'Uma máquina industrial com Windows 7 precisa continuar funcionando. Qual atitude é adequada?', competency: 'C08', explanation: 'Sistema sem suporte: manter isolado conforme a política de segurança e planejar a migração. Ligar à rede comum expõe a empresa.', ref: 'erros', critical: true }, ['Ligá-la à rede corporativa normalmente', 'Mantê-la isolada conforme a política e planejar a migração', 'Desativar o antivírus para ganhar desempenho', 'Usá-la para navegar na internet'], 1),
    single({ id: 't03l02-q9', prompt: 'Onde ver o Modo de BIOS (UEFI ou Herdado) e o estado do Secure Boot?', competency: 'C08', explanation: 'Em msinfo32 (Informações do Sistema).', ref: 'demonstracao' }, ['winver', 'msinfo32', 'taskmgr', 'control printers'], 1),
    single({ id: 't03l02-q10', prompt: 'Com que frequência o Windows recebe atualizações de qualidade com correções de segurança?', competency: 'C08', explanation: 'Mensalmente, na segunda terça-feira (Patch Tuesday). As atualizações de recursos são anuais.', ref: 'comoFunciona' }, ['Uma vez por ano', 'Todo mês', 'Só quando o usuário pede', 'A cada cinco anos'], 1),
  ],
  drawCount: 5,
  glossary: [
    { term: 'Edição', def: 'Variante do Windows com conjunto de recursos próprio: Home, Pro, Enterprise, Education.' },
    { term: 'Atualização de recursos', def: 'Atualização anual que muda a versão do Windows (ex.: 24H2 → 25H2).' },
    { term: 'Atualização de qualidade', def: 'Atualização mensal cumulativa, com correções de segurança e de falhas.' },
    { term: 'Build', def: 'Número que identifica exatamente a compilação do Windows instalada.' },
    { term: 'Ciclo de vida', def: 'Período em que a Microsoft fornece correções para um produto ou versão.' },
    { term: 'ESU', def: 'Atualizações de Segurança Estendidas: programa pago e temporário após o fim do suporte.' },
    { term: 'LTSC', def: 'Canal de manutenção de longo prazo do Windows Enterprise, para equipamentos dedicados.' },
    { term: 'ARM64', def: 'Arquitetura de processadores ARM de 64 bits; o Windows roda nela com emulação de aplicativos x64.' },
  ],
}
