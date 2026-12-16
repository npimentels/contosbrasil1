import type { Lesson } from '../../types'
import { figure, SRC, cases, code, dont, info, multi, order, p, single, table, tip, tree, ul, warn } from '../../helpers'

export const t03l05: Lesson = {
  id: 't03-l05',
  trackId: 't03',
  module: 5,
  order: 5,
  title: 'Registro, serviços e inicialização',
  summary: 'Estrutura do Registro e como alterá-lo com segurança, serviços e tipos de inicialização, etapas do boot do Windows e programas que iniciam com o usuário.',
  durationMin: 55,
  competencies: ['C09', 'C11'],
  reviewedAt: '2026-12-16',
  technologies: [
    { name: 'Inicialização em modo BIOS (bootmgr/winload.exe)', status: 'legado' },
    { name: 'Registro, serviços, inicialização UEFI (bootmgfw.efi/winload.efi), aplicativos de inicialização', status: 'atual' },
  ],
  sources: [SRC.msRegistry, SRC.msGetService, SRC.msBootIssues, SRC.msWinCommands, SRC.comptiaAplus],
  sections: {
    oQueE: [
      p('O **Registro** é o banco de dados hierárquico onde o Windows e os programas guardam configurações: drivers, serviços, programas instalados, preferências de cada usuário.'),
      p('**Serviços** são programas que rodam em segundo plano, sem janela, normalmente iniciados com o sistema (spooler de impressão, Windows Update, cliente DHCP). A **inicialização** é a sequência que vai do firmware até a área de trabalho.'),
      figure('arvore-registro', 'Reprodução esquemática do Editor do Registro.'),
    ],
    paraQueServe: [
      ul(
        'Entender onde ficam as configurações e por que alterações erradas no Registro podem impedir o Windows de funcionar.',
        'Resolver problemas de serviços parados (impressão, atualização, agentes corporativos).',
        'Acelerar a inicialização desativando programas desnecessários.',
        'Saber em que etapa o boot falha para escolher a ferramenta de reparo certa.',
      ),
    ],
    comoFunciona: [
      p('**Estrutura do Registro.** O Registro tem chaves-raiz: **HKEY_LOCAL_MACHINE (HKLM)** guarda as configurações do computador, válidas para todos os usuários; **HKEY_CURRENT_USER (HKCU)** guarda as do usuário conectado. Dentro delas há **chaves** (como pastas) e **valores** (nome, tipo e dados).'),
      warn('Alterar o Registro', 'Uma alteração errada pode impedir o Windows de iniciar. Antes de editar: siga um procedimento documentado, exporte a chave (Arquivo > Exportar) e, se possível, crie um ponto de restauração. Prefira sempre a ferramenta gráfica ou a política correspondente.'),
      p('**Serviços.** Cada serviço tem um **tipo de inicialização**:'),
      table(
        ['Tipo', 'Comportamento'],
        [
          ['Automático', 'Inicia com o Windows'],
          ['Automático (Atraso na Inicialização)', 'Inicia pouco depois do boot, para aliviar a carga inicial'],
          ['Manual', 'Inicia quando um programa ou o próprio Windows precisa dele'],
          ['Desativado', 'Não inicia, nem quando solicitado'],
        ],
      ),
      p('Nas propriedades do serviço (services.msc) estão também a **conta** com que ele roda, as **dependências** (serviços que precisam estar ativos antes) e a aba **Recuperação** (o que fazer se ele falhar: reiniciar o serviço, executar um programa…).'),
      p('**Inicialização.** O boot segue etapas encadeadas. Saber em qual delas o problema aparece indica a ferramenta de reparo:'),
      figure('inicializacao-windows', 'Toque em cada etapa para ver o sintoma típico de falha nela.'),
      p('**Programas que iniciam com o usuário** podem vir da chave **Run** do Registro (HKCU ou HKLM), da pasta **Inicializar** (`shell:startup`), de tarefas agendadas e de serviços. O Gerenciador de Tarefas reúne a maioria na aba **Aplicativos de inicialização**, com uma estimativa de impacto.'),
    ],
    ondeUsado: [
      ul(
        'Spooler de impressão parado ou travado (Trilha 02, aula 7).',
        'Agentes corporativos (antivírus, inventário, backup) que não iniciam: o Visualizador de Eventos registra Service Control Manager 7000.',
        'Lentidão após o logon: excesso de programas de inicialização.',
        'Procedimentos documentados que pedem a verificação de uma chave do Registro (somente leitura, na maioria dos casos de N1).',
      ),
    ],
    exemplos: [
      cases(
        ['Impressão parou no computador inteiro', 'O serviço Spooler de Impressão estava Parado. Iniciado pelo services.msc, a fila voltou a funcionar; o evento do travamento foi anexado ao chamado.'],
        ['Login demorando 4 minutos', 'Doze programas na aba Aplicativos de inicialização, três com impacto Alto (atualizadores e um aplicativo de mensagens duplicado). Desativados os desnecessários, com o usuário de acordo, o tempo caiu para menos de um minuto.'],
        ['Backup não roda', 'Evento 7000: o serviço do agente de backup não encontrava o executável, removido por engano. Reinstalação do agente pelo portal da empresa.'],
        ['Tela azul logo após o logotipo do Windows', 'Falha na etapa de kernel e drivers, iniciada depois de instalar um driver de VPN. O Modo de Segurança permitiu remover o driver (aula 7).'],
      ),
    ],
    demonstracao: [
      p('**Consultar um serviço** no PowerShell:'),
      code('Get-Service -Name Spooler | Select-Object Name, Status, StartType', 'Status: Running/Stopped. StartType: Automatic, Manual, Disabled.'),
      code('Restart-Service -Name Spooler', 'Reinicia o serviço (PowerShell como administrador).'),
      p('**No CMD**, `sc query spooler` mostra o estado e `sc qc spooler` mostra a configuração (tipo de início, executável, dependências).'),
      p('**Ler (sem alterar) os programas da chave Run do usuário:**'),
      code('reg query "HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run"', 'Somente leitura. Para desativar itens, use o Gerenciador de Tarefas > Aplicativos de inicialização.'),
      info('Desligar × Reiniciar', 'Com a Inicialização Rápida ativada (padrão em muitos computadores), Desligar não encerra totalmente o kernel. Para um reinício completo, use Reiniciar. O tempo de atividade no Gerenciador de Tarefas mostra quando foi o último boot completo.'),
    ],
    problemas: [
      ul(
        'Serviço essencial parado ou desativado.',
        'Serviço que inicia e para em seguida (dependência ou configuração com erro).',
        'Muitos programas de inicialização deixando o logon lento.',
        'Configuração alterada no Registro por engano ou por malware.',
        'Falha em uma etapa do boot: firmware, gerenciador de inicialização, kernel/drivers ou logon.',
      ),
    ],
    diagnostico: [
      tree('Um recurso do Windows parou de funcionar', [
        ['Há um serviço responsável? (ex.: impressão → Spooler)', 'Verifique Status e Tipo de inicialização em services.msc.'],
        ['O serviço está Parado com tipo Automático?', 'Inicie-o e veja no Visualizador de Eventos se há erro 7000 ou similar.'],
        ['Inicia e para logo em seguida?', 'Confira a aba Dependências e os eventos; escalone com o ID e a mensagem.'],
        ['Está Desativado?', 'Pode ter sido desativado por política da empresa. Confirme antes de alterar.'],
      ]),
    ],
    erros: [
      dont('Usar “limpadores de registro”', 'Não trazem ganho comprovado e podem apagar chaves necessárias. A Microsoft não oferece suporte a problemas causados por eles.'),
      dont('Desativar serviços “para acelerar” seguindo listas da internet', 'Serviços desativados sem critério quebram atualizações, impressão, rede e segurança.'),
      dont('Editar o Registro sem exportar a chave', 'Sem cópia, não há como voltar atrás rapidamente.'),
    ],
    dicas: [
      tip('Coluna Impacto', 'Na aba Aplicativos de inicialização, clique com o botão direito no cabeçalho para mostrar mais colunas, como “Atividade de E/S na inicialização”.'),
      tip('Desative, não desinstale', 'Para testar, desative o item de inicialização. Se o usuário sentir falta, é só reativar.'),
      tip('Serviço pelo nome curto', 'Comandos usam o nome curto (Spooler, wuauserv, BITS), não o nome de exibição. Veja os dois nas propriedades do serviço.'),
    ],
  },
  practice: [
    single({ id: 't03l05-p1', prompt: 'Onde ficam as configurações válidas para todos os usuários do computador?', competency: 'C09', explanation: 'HKEY_LOCAL_MACHINE (HKLM).', ref: 'comoFunciona' }, ['HKEY_CURRENT_USER', 'HKEY_LOCAL_MACHINE', 'HKEY_CURRENT_CONFIG', 'Pasta Documentos'], 1),
    order({ id: 't03l05-p2', prompt: 'Ordene as etapas da inicialização do Windows em UEFI:', competency: 'C11', explanation: 'Firmware → Gerenciador de Inicialização → Carregador do SO → Kernel → Serviços e logon → Área de trabalho.', ref: 'comoFunciona' }, ['Firmware UEFI', 'Gerenciador de Inicialização (bootmgfw.efi)', 'Carregador do SO (winload.efi)', 'Kernel e drivers', 'Serviços e logon', 'Área de trabalho']),
  ],
  bank: [
    single({ id: 't03l05-q1', prompt: 'Antes de alterar um valor no Registro seguindo um procedimento documentado, o que fazer?', competency: 'C09', explanation: 'Exportar a chave (e, se possível, criar ponto de restauração) para poder desfazer.', ref: 'comoFunciona', critical: true }, ['Nada; alterações no Registro são inofensivas', 'Exportar a chave e, se possível, criar ponto de restauração', 'Executar um limpador de registro', 'Desligar o antivírus'], 1),
    single({ id: 't03l05-q2', prompt: 'Um serviço com tipo “Manual”:', competency: 'C09', explanation: 'Inicia quando um programa ou o Windows precisa dele.', ref: 'comoFunciona' }, ['Nunca inicia', 'Inicia sempre com o Windows', 'Inicia quando um programa ou o Windows precisa dele', 'Só inicia em Modo de Segurança'], 2),
    single({ id: 't03l05-q3', prompt: 'Qual comando mostra o estado e o tipo de inicialização do Spooler no PowerShell?', competency: 'C09', explanation: 'Get-Service -Name Spooler | Select-Object Name, Status, StartType.', ref: 'demonstracao' }, ['Get-Service -Name Spooler | Select-Object Name, Status, StartType', 'Get-Process Spooler', 'Get-Volume Spooler', 'reg query Spooler'], 0),
    single({ id: 't03l05-q4', prompt: 'O logon demora minutos e a aba Aplicativos de inicialização tem vários itens de impacto Alto. Ação adequada:', competency: 'C09', explanation: 'Desativar os itens desnecessários, de acordo com o usuário, e medir de novo.', ref: 'exemplos' }, ['Reinstalar o Windows', 'Desativar itens desnecessários com o usuário de acordo e medir de novo', 'Apagar as chaves Run do Registro', 'Desativar o antivírus'], 1),
    single({ id: 't03l05-q5', prompt: 'Tela azul logo após o logotipo, depois de instalar um driver novo. Em que etapa está a falha?', competency: 'C11', explanation: 'Na etapa de kernel e drivers.', ref: 'comoFunciona' }, ['Firmware', 'Kernel e drivers', 'Área de trabalho', 'Gerenciador de Inicialização'], 1),
    single({ id: 't03l05-q6', prompt: 'Qual evento indica que um serviço falhou ao iniciar?', competency: 'C09', explanation: 'Service Control Manager 7000, no log Sistema.', ref: 'ondeUsado' }, ['Kernel-Power 41', 'Service Control Manager 7000', 'User32 1074', 'Security 4624'], 1),
    multi({ id: 't03l05-q7', prompt: 'De onde podem vir programas que iniciam com o usuário? (marque todas)', competency: 'C09', explanation: 'Chave Run (HKCU/HKLM), pasta Inicializar, tarefas agendadas e serviços.', ref: 'comoFunciona' }, ['Chave Run do Registro', 'Pasta Inicializar (shell:startup)', 'Tarefas agendadas', 'Arquivo pagefile.sys'], [0, 1, 2]),
    single({ id: 't03l05-q8', prompt: 'O usuário diz que “desliga todo dia”, mas o Gerenciador de Tarefas mostra 15 dias de atividade. Explicação:', competency: 'C09', explanation: 'Com a Inicialização Rápida, Desligar não reinicia o kernel por completo; use Reiniciar.', ref: 'demonstracao' }, ['O relógio está errado', 'A Inicialização Rápida faz o Desligar não reiniciar o kernel por completo', 'O computador nunca desliga', 'Falha na bateria do CMOS'], 1),
    single({ id: 't03l05-q9', prompt: 'Um serviço está “Desativado” num computador da empresa. Antes de alterar, você deve:', competency: 'C09', explanation: 'Confirmar se a desativação é intencional (política da empresa).', ref: 'diagnostico' }, ['Ativar imediatamente', 'Confirmar se foi desativado por política da empresa', 'Apagar o serviço', 'Reinstalar o Windows'], 1),
    single({ id: 't03l05-q10', prompt: 'Por que limpadores de registro não são recomendados?', competency: 'C09', explanation: 'Não trazem ganho comprovado e podem apagar chaves necessárias.', ref: 'erros' }, ['São lentos', 'Não trazem ganho comprovado e podem apagar chaves necessárias', 'Só funcionam no Linux', 'Precisam de internet'], 1),
  ],
  drawCount: 5,
  glossary: [
    { term: 'Registro', def: 'Banco de dados hierárquico de configurações do Windows e dos programas.' },
    { term: 'HKLM', def: 'HKEY_LOCAL_MACHINE: configurações do computador, para todos os usuários.' },
    { term: 'HKCU', def: 'HKEY_CURRENT_USER: configurações do usuário conectado.' },
    { term: 'Serviço', def: 'Programa que roda em segundo plano, gerenciado pelo Service Control Manager.' },
    { term: 'Tipo de inicialização', def: 'Automático, Automático (atraso), Manual ou Desativado.' },
    { term: 'Inicialização Rápida', def: 'Recurso que acelera o boot salvando o estado do kernel ao desligar.' },
    { term: 'Chave Run', def: 'Chave do Registro que lista programas iniciados no logon.' },
  ],
}
