import type { Lesson } from '../../types'
import { figure, SRC, cases, code, dont, info, multi, p, single, table, tip, tree, ul, warn } from '../../helpers'

export const t03l06: Lesson = {
  id: 't03-l06',
  trackId: 't03',
  module: 6,
  order: 6,
  title: 'Contas, UAC e permissões',
  summary: 'Contas locais, Microsoft, de trabalho e de domínio; administrador × padrão; Controle de Conta de Usuário; permissões NTFS e de compartilhamento; diagnóstico de “acesso negado”.',
  durationMin: 55,
  competencies: ['C10'],
  reviewedAt: '2026-12-16',
  technologies: [
    { name: 'Usuários comuns no grupo Administradores; senha de administrador local igual em todas as máquinas', status: 'legado', note: 'Prática antiga e insegura.' },
    { name: 'UAC, privilégio mínimo, Windows LAPS, permissões NTFS com grupos', status: 'atual' },
  ],
  sources: [SRC.msUac, SRC.msIcacls, SRC.msLaps, SRC.comptiaAplus],
  sections: {
    oQueE: [
      p('**Conta** é a identidade com que alguém usa o computador. **Permissão** é o que essa identidade pode fazer: ler um arquivo, instalar um programa, alterar uma configuração.'),
      p('O **Controle de Conta de Usuário (UAC)** é o mecanismo do Windows que faz até administradores trabalharem com privilégios de usuário comum, pedindo confirmação quando uma ação exige mais.'),
    ],
    paraQueServe: [
      ul(
        'Garantir que cada pessoa acesse só o que precisa (**privilégio mínimo**).',
        'Limitar o estrago de malware: o que o usuário não pode fazer, o malware executado por ele também não pode.',
        'Registrar quem fez o quê (auditoria).',
        'Resolver chamados de “acesso negado”, um dos mais frequentes do N1.',
      ),
    ],
    comoFunciona: [
      table(
        ['Tipo de conta', 'Onde existe', 'Uso'],
        [
          ['Local', 'Só no computador', 'Máquinas avulsas, contas de serviço locais, administrador local'],
          ['Conta Microsoft', 'Nuvem Microsoft (pessoal)', 'Uso doméstico; sincroniza configurações'],
          ['Conta de trabalho ou escola (Microsoft Entra ID)', 'Diretório na nuvem da empresa', 'Computadores corporativos gerenciados pela nuvem'],
          ['Conta de domínio (Active Directory)', 'Controladores de domínio da empresa', 'Rede corporativa tradicional (Trilha 05)'],
        ],
      ),
      p('Cada conta é **Administrador** (pode alterar o sistema) ou **Padrão** (usa o computador, sem alterar o sistema). A conta interna chamada “Administrador” vem desativada por padrão.'),
      p('**UAC.** Mesmo logado como administrador, os programas rodam com privilégio padrão. Quando algo exige elevação, aparece um aviso na **área de trabalho segura**: o administrador só **consente**; o usuário padrão precisa informar **credenciais** de um administrador.'),
      figure('uac-prompts', 'Alterne entre as vistas para comparar os tipos de aviso.'),
      p('**Permissões NTFS.** Cada arquivo e pasta tem uma lista de controle de acesso (ACL). As permissões básicas são **Controle Total, Modificar, Leitura e Execução, Listar Conteúdo da Pasta, Leitura e Gravação**. Elas são **herdadas** da pasta-mãe, a menos que a herança seja desativada.'),
      p('**Permissões de compartilhamento** (Leitura, Alteração, Controle Total) valem só para acesso **pela rede**. Pela rede, valem as duas camadas e **vence a mais restritiva**:'),
      figure('permissoes-efetivas'),
      info('Token de acesso', 'Os grupos de um usuário são lidos no logon. Depois de adicionar alguém a um grupo, ele precisa sair e entrar de novo (ou reiniciar) para a nova permissão valer.'),
    ],
    ondeUsado: [
      ul(
        'Pastas departamentais no servidor de arquivos: permissão concedida a **grupos**, não a pessoas.',
        'Instalação de software: feita pela TI (ou portal de software), não pelo usuário com senha de administrador.',
        'Administrador local de cada máquina com senha única e rotativa, gerenciada por ferramenta como o Windows LAPS.',
        'Chamados de “acesso negado” a pastas, impressoras e sistemas.',
      ),
    ],
    exemplos: [
      cases(
        ['“Consigo abrir mas não salvar na pasta do Financeiro”', 'NTFS dava Modificar ao grupo, mas o compartilhamento estava em Leitura. Pela rede, vale a mais restritiva. O ajuste foi pedido ao responsável pelo servidor, com aprovação do gestor da pasta.'],
        ['Acesso liberado, mas continua negado', 'A usuária tinha sido adicionada ao grupo havia minutos. Depois de sair e entrar na sessão, o acesso funcionou.'],
        ['Usuário pede a senha de administrador para instalar um programa', 'O programa não estava no catálogo aprovado. A instalação foi encaminhada como requisição, com aprovação, e o técnico não compartilhou nenhuma credencial.'],
        ['Aviso amarelo do UAC ao abrir anexo', 'O arquivo baixado de um e-mail pedia elevação com “Editor: Desconhecido”. A usuária clicou em Não e abriu chamado; o caso foi tratado como suspeita de phishing.'],
      ),
    ],
    demonstracao: [
      p('**Quem sou eu e de que grupos faço parte:**'),
      code('whoami\nwhoami /groups', 'Mostra a conta (DOMÍNIO\\usuário) e os grupos do token atual.'),
      p('**Ver as permissões NTFS de uma pasta:**'),
      code('icacls "D:\\Dados\\Financeiro"', 'Saída de exemplo: CONTOSO\\GG-Financeiro:(OI)(CI)(M) · (OI)(CI) = herança para arquivos e subpastas, M = Modificar.'),
      table(
        ['Sigla no icacls', 'Significado'],
        [
          ['F', 'Controle Total'],
          ['M', 'Modificar'],
          ['RX', 'Leitura e Execução'],
          ['R', 'Somente leitura'],
          ['W', 'Somente gravação'],
          ['(I)', 'Permissão herdada da pasta-mãe'],
        ],
      ),
      p('Na interface gráfica: Propriedades da pasta > Segurança > Avançadas > aba **Acesso Efetivo**, que calcula o que um usuário ou grupo realmente pode fazer.'),
    ],
    problemas: [
      ul(
        'Acesso negado por falta de grupo, por compartilhamento mais restritivo ou por negação explícita.',
        'Permissão concedida, mas o usuário não fez logoff.',
        'Herança desativada em uma subpasta, que não recebe as permissões novas.',
        'Programa antigo que só funciona como administrador.',
        'Usuários comuns no grupo Administradores, instalando de tudo.',
      ),
    ],
    diagnostico: [
      tree('“Acesso negado” a uma pasta da rede', [
        ['O usuário faz parte do grupo que tem acesso?', 'whoami /groups. Se acabou de ser incluído, peça logoff e logon.'],
        ['Qual a permissão de compartilhamento?', 'Pela rede vale a mais restritiva entre compartilhamento e NTFS.'],
        ['Há negação explícita?', 'Negar prevalece sobre permitir. Veja a aba Acesso Efetivo.'],
        ['A subpasta herda permissões?', 'Herança desativada explica diferenças entre pastas vizinhas.'],
        ['O usuário deve ter acesso?', 'A liberação exige aprovação do responsável pelos dados. O N1 não concede acesso por conta própria.'],
      ]),
    ],
    erros: [
      dont('Colocar o usuário no grupo Administradores para “resolver”', 'Elimina a proteção do privilégio mínimo: o usuário e qualquer malware que ele execute passam a poder alterar o sistema.'),
      dont('Pedir ou informar senhas', 'O técnico nunca pede a senha do usuário e nunca compartilha a senha de administrador. Use os procedimentos de redefinição e a ferramenta de acesso autorizada.'),
      dont('Desativar o UAC', 'Desligar o UAC remove a separação de privilégios e a área de trabalho segura. Não é solução para avisos frequentes.'),
      warn('Dar permissão a pessoas, não a grupos', 'Permissões individuais ficam esquecidas quando a pessoa muda de setor. Conceda acesso por grupos, com aprovação do dono dos dados.'),
    ],
    dicas: [
      tip('Acesso Efetivo', 'A aba Acesso Efetivo, em Configurações de Segurança Avançadas, poupa cálculos e mostra a permissão real de um usuário.'),
      tip('Registre a aprovação', 'Liberações de acesso precisam do aceite do gestor ou do dono da pasta. Anexe a aprovação ao chamado.'),
      tip('Administrador local com LAPS', 'Com o Windows LAPS, cada computador tem uma senha de administrador local diferente, trocada automaticamente e consultada por quem tem permissão.'),
    ],
  },
  practice: [
    single({ id: 't03l06-p1', prompt: 'Compartilhamento com Leitura e NTFS com Modificar. Pela rede, a permissão efetiva é:', competency: 'C10', explanation: 'Pela rede vale a mais restritiva: Leitura.', ref: 'comoFunciona' }, ['Modificar', 'Leitura', 'Controle Total', 'Nenhuma'], 1),
    single({ id: 't03l06-p2', prompt: 'Um usuário padrão tenta instalar um driver. O UAC:', competency: 'C10', explanation: 'Pede credenciais de um administrador.', ref: 'comoFunciona' }, ['Instala sem perguntar', 'Pede credenciais de um administrador', 'Bloqueia o computador', 'Desativa o antivírus'], 1),
  ],
  bank: [
    single({ id: 't03l06-q1', prompt: 'Um usuário pede para ser colocado no grupo Administradores porque um programa “pede senha”. Atitude correta:', competency: 'C10', explanation: 'Não conceder administrador; tratar como requisição de instalação aprovada, executada pela TI.', ref: 'erros', critical: true }, ['Adicionar ao grupo Administradores', 'Tratar como requisição de instalação aprovada, sem conceder administrador', 'Informar a senha de administrador por telefone', 'Desativar o UAC'], 1),
    single({ id: 't03l06-q2', prompt: 'Uma usuária foi adicionada ao grupo da pasta há 5 minutos e continua sem acesso. Primeira ação:', competency: 'C10', explanation: 'Pedir logoff e logon: o token com os grupos é montado no logon.', ref: 'comoFunciona' }, ['Recriar a pasta', 'Pedir que ela saia e entre de novo na sessão', 'Dar Controle Total a Todos', 'Reinstalar o Windows'], 1),
    single({ id: 't03l06-q3', prompt: 'Permissões de compartilhamento valem para:', competency: 'C10', explanation: 'Somente acesso pela rede.', ref: 'comoFunciona' }, ['Acesso local e pela rede', 'Somente acesso pela rede', 'Somente acesso local', 'Somente administradores'], 1),
    single({ id: 't03l06-q4', prompt: 'O usuário é membro de um grupo com “Permitir Modificar” e de outro com “Negar Gravação”. Ele:', competency: 'C10', explanation: 'Negação explícita prevalece: não consegue gravar.', ref: 'comoFunciona' }, ['Grava normalmente', 'Não consegue gravar: a negação explícita prevalece', 'Tem Controle Total', 'Não consegue nem ler'], 1),
    single({ id: 't03l06-q5', prompt: 'Qual comando mostra os grupos do usuário logado?', competency: 'C10', explanation: 'whoami /groups.', ref: 'demonstracao' }, ['ipconfig /groups', 'whoami /groups', 'net view', 'icacls /groups'], 1),
    single({ id: 't03l06-q6', prompt: 'Na saída do icacls, “(OI)(CI)(M)” significa:', competency: 'C10', explanation: 'Modificar, herdado por arquivos (OI) e subpastas (CI).', ref: 'demonstracao' }, ['Somente leitura', 'Modificar, com herança para arquivos e subpastas', 'Controle Total negado', 'Permissão de compartilhamento'], 1),
    single({ id: 't03l06-q7', prompt: 'Um aviso do UAC com faixa amarela e “Editor: Desconhecido” aparece ao abrir um anexo. O que fazer?', competency: 'C10', explanation: 'Não autorizar; tratar como suspeita e seguir o procedimento de segurança.', ref: 'exemplos', critical: true }, ['Clicar em Sim para abrir', 'Clicar em Não e tratar como suspeita de segurança', 'Desativar o UAC', 'Reenviar o anexo para os colegas'], 1),
    multi({ id: 't03l06-q8', prompt: 'Quais práticas seguem o privilégio mínimo? (marque todas)', competency: 'C10', explanation: 'Usuários padrão, permissões por grupo com aprovação e senha de administrador local única por máquina (LAPS). Desativar o UAC vai contra.', ref: 'ondeUsado' }, ['Usuários trabalham com conta padrão', 'Permissões concedidas a grupos, com aprovação', 'Senha de administrador local única por máquina (LAPS)', 'Desativar o UAC para evitar avisos'], [0, 1, 2]),
    single({ id: 't03l06-q9', prompt: 'Onde ver, na interface gráfica, a permissão real de um usuário numa pasta?', competency: 'C10', explanation: 'Segurança > Avançadas > Acesso Efetivo.', ref: 'demonstracao' }, ['Gerenciador de Tarefas', 'Segurança > Avançadas > Acesso Efetivo', 'msinfo32', 'Gerenciamento de Disco'], 1),
    single({ id: 't03l06-q10', prompt: 'Para que serve a área de trabalho segura do UAC?', competency: 'C10', explanation: 'Isola o aviso, impedindo que outros programas interajam com ele no lugar do usuário.', ref: 'comoFunciona' }, ['Deixar o aviso mais bonito', 'Isolar o aviso para que outros programas não o aprovem no lugar do usuário', 'Economizar energia', 'Bloquear a internet'], 1),
  ],
  drawCount: 5,
  glossary: [
    { term: 'UAC', def: 'Controle de Conta de Usuário: separa privilégios e pede confirmação para elevação.' },
    { term: 'Privilégio mínimo', def: 'Princípio de dar a cada conta apenas o acesso necessário.' },
    { term: 'ACL', def: 'Lista de controle de acesso de um arquivo ou pasta.' },
    { term: 'Herança', def: 'Permissões que uma pasta repassa a seus arquivos e subpastas.' },
    { term: 'Permissão efetiva', def: 'O que o usuário realmente pode fazer, combinando grupos, negações e compartilhamento.' },
    { term: 'Token de acesso', def: 'Conjunto de identidades e grupos do usuário, criado no logon.' },
    { term: 'Windows LAPS', def: 'Recurso que gerencia senhas únicas e rotativas do administrador local.' },
  ],
}
