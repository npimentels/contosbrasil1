import type { Lesson } from '../../types'
import { figure, SRC, cases, code, dont, info, input, multi, p, single, table, tip, tree, ul, warn, widget } from '../../helpers'

export const t03l09: Lesson = {
  id: 't03-l09',
  trackId: 't03',
  module: 9,
  order: 9,
  title: 'Linux essencial para o suporte',
  summary: 'Kernel e distribuições, árvore de diretórios, terminal e comandos básicos, usuários, root e sudo, permissões rwx e chmod, pacotes, serviços com systemctl e logs.',
  durationMin: 60,
  competencies: ['C13'],
  reviewedAt: '2026-12-16',
  technologies: [
    { name: 'Comandos ifconfig e netstat (pacote net-tools)', status: 'legado', note: 'Substituídos por ip e ss em distribuições atuais.' },
    { name: 'systemd (systemctl, journalctl), apt e dnf, ip, WSL no Windows', status: 'atual' },
  ],
  sources: [SRC.fhs, SRC.man7, SRC.ubuntuServer, SRC.kernelDocs, SRC.msWsl],
  sections: {
    oQueE: [
      p('**Linux** é, a rigor, o **kernel**. O que se instala é uma **distribuição**: o kernel mais ferramentas, gerenciador de pacotes e configurações. Exemplos: **Ubuntu** e **Debian** (família Debian, pacotes .deb), **Fedora** e **Red Hat Enterprise Linux** (família Red Hat, pacotes .rpm).'),
      p('O suporte N1 encontra Linux em servidores, equipamentos (firewalls, NAS, impressoras), totens e, no próprio Windows, pelo **WSL** (Subsistema do Windows para Linux).'),
      figure('arvore-linux', 'Toque nos números para ver o papel de cada diretório.'),
    ],
    paraQueServe: [
      ul(
        'Coletar informações básicas de um servidor ou equipamento quando o N2 pedir.',
        'Verificar se um serviço está ativo e ler seus logs.',
        'Navegar, ler e copiar arquivos com segurança.',
        'Entender permissões rwx e por que aparece “Permission denied”.',
      ),
    ],
    comoFunciona: [
      p('**Árvore única.** Não há letras de unidade: tudo parte da raiz `/`, e discos são **montados** em pastas. Nomes **diferenciam maiúsculas de minúsculas**: `Relatorio.txt` e `relatorio.txt` são arquivos diferentes. A pasta pessoal do usuário é `~` (ex.: `/home/ana`).'),
      table(
        ['Comando', 'Para quê'],
        [
          ['pwd', 'Mostra a pasta atual'],
          ['ls -l', 'Lista arquivos com permissões, dono, tamanho e data (-a mostra ocultos)'],
          ['cd /var/log', 'Entra numa pasta (cd ~ volta para a pasta pessoal)'],
          ['cat · less', 'Mostra um arquivo inteiro · página por página (q sai)'],
          ['cp · mv · rm', 'Copia · move/renomeia · apaga (sem lixeira)'],
          ['mkdir', 'Cria pasta'],
          ['grep "erro" arquivo', 'Procura texto'],
          ['man comando', 'Manual do comando'],
        ],
      ),
      p('**Usuários, root e sudo.** O **root** é o superusuário, com poder total. Usuários autorizados executam comandos administrativos com **sudo**, informando a **própria** senha; o uso fica registrado. O prompt costuma terminar em `$` para usuário comum e `#` para root.'),
      p('**Permissões.** Cada arquivo tem dono, grupo e permissões **r** (ler), **w** (gravar) e **x** (executar) para dono, grupo e outros. Em números, r = 4, w = 2, x = 1:'),
      figure('permissoes-linux'),
      widget('chmod-calc'),
      p('**Pacotes.** Programas são instalados de repositórios oficiais pelo gerenciador da distribuição: `apt` (Debian/Ubuntu) ou `dnf` (Fedora/RHEL). **Serviços** são controlados pelo **systemd**: `systemctl status`, `start`, `stop`, `restart`, `enable`. **Logs** ficam no journal (`journalctl`) e em `/var/log`.'),
    ],
    ondeUsado: [
      ul(
        'Servidores web, de banco de dados e de arquivos; boa parte da nuvem.',
        'Equipamentos de rede e armazenamento com interface de linha de comando.',
        'Desenvolvedores e analistas usando WSL no Windows (`wsl --install`).',
        'Chamados em que o N2 pede ao N1 para coletar uma saída de comando.',
      ),
    ],
    exemplos: [
      cases(
        ['Site interno fora do ar', 'A pedido do N2, `systemctl status nginx` mostrou o serviço “failed”. A saída e as últimas linhas de `journalctl -u nginx` foram anexadas ao chamado.'],
        ['Servidor sem espaço', '`df -h` mostrou / com 100% de uso. `du -sh /var/log/*` apontou um log gigante; a limpeza ficou com o N2, conforme a política de retenção.'],
        ['“Permission denied” ao executar um script', '`ls -l` mostrou -rw-r--r--: faltava x. Com autorização, `chmod u+x script.sh` resolveu, sem abrir para todos.'],
        ['Arquivo “não existe”, mas está na pasta', 'O usuário digitou relatorio.pdf e o arquivo era Relatorio.pdf: o Linux diferencia maiúsculas de minúsculas.'],
      ),
    ],
    demonstracao: [
      code('hostnamectl        # nome, sistema e kernel\nip addr            # endereços IP (substitui o ifconfig)\nping -c 4 10.20.0.1\ndf -h              # uso dos discos\nfree -h            # memória\nuptime             # tempo ligado e carga', 'Coleta básica de informações (não exige root).'),
      code('systemctl status cups\njournalctl -u cups --since "1 hour ago"', 'Estado do serviço de impressão e seus logs da última hora.'),
      code('sudo apt update && sudo apt upgrade   # Debian/Ubuntu\nsudo dnf upgrade                      # Fedora/RHEL', 'Atualizar pacotes: só em equipamentos sob sua responsabilidade e conforme a janela de mudança.'),
      info('Sair de programas no terminal', 'less e man: tecla q. Comando que não termina (ex.: ping sem -c): Ctrl + C.'),
    ],
    problemas: [
      ul(
        '“Permission denied”: falta permissão ou o comando exige sudo.',
        '“No such file or directory”: caminho errado ou diferença de maiúsculas e minúsculas.',
        '“command not found”: pacote não instalado ou erro de digitação.',
        'Serviço “inactive” ou “failed” no systemctl.',
        'Disco cheio, geralmente por logs em /var/log.',
      ),
    ],
    diagnostico: [
      tree('Um serviço Linux não responde', [
        ['systemctl status mostra “active (running)”?', 'O serviço roda: verifique rede (ip addr, ping) e firewall com o N2.'],
        ['Mostra “failed”?', 'Leia journalctl -u serviço; copie o erro para o chamado.'],
        ['O disco está cheio (df -h)?', 'Serviços falham sem espaço. Informe o N2 com a saída do df e do du.'],
        ['Precisa reiniciar o serviço?', 'Só com autorização: sudo systemctl restart serviço, e confira o status em seguida.'],
      ]),
    ],
    erros: [
      dont('rm -rf sem conferir o caminho', 'Apaga recursivamente e sem confirmação. Um espaço ou variável vazia no caminho pode apagar o sistema. Confira com ls antes.'),
      dont('chmod 777 para resolver “Permission denied”', 'Dá gravação a qualquer usuário. Corrija apenas a permissão que falta, para quem precisa.'),
      dont('Colar comandos com sudo da internet', 'sudo executa com poder total. Execute apenas o que você entende e o que o procedimento permite.'),
      warn('Equipamentos de terceiros', 'Appliances (firewalls, NAS) rodam Linux customizado. Alterações fora da interface do fabricante podem invalidar o suporte. No N1, apenas coleta de informações.'),
    ],
    dicas: [
      tip('Tab e histórico', 'Tab completa comandos e caminhos; seta para cima repete comandos; history lista o histórico.'),
      tip('man e --help', 'man ls abre o manual; ls --help mostra um resumo. Os manuais oficiais também estão em man7.org.'),
      tip('Leia antes de agir', 'Comece por comandos que só leem: pwd, ls, cat, df, systemctl status. Eles não alteram nada.'),
    ],
  },
  practice: [
    input({ id: 't03l09-p1', prompt: 'Qual o valor octal de rwxr-xr-x?', competency: 'C13', explanation: 'rwx = 7, r-x = 5, r-x = 5 → 755.', ref: 'comoFunciona' }, ['755'], '000'),
    single({ id: 't03l09-p2', prompt: 'Em que diretório ficam os arquivos de configuração do sistema?', competency: 'C13', explanation: '/etc guarda os arquivos de configuração do sistema.', ref: 'oQueE' }, ['/home', '/etc', '/tmp', '/dev'], 1),
  ],
  bank: [
    single({ id: 't03l09-q1', prompt: 'O que é uma distribuição Linux?', competency: 'C13', explanation: 'O kernel Linux somado a ferramentas, gerenciador de pacotes e configurações.', ref: 'oQueE' }, ['Apenas o kernel', 'Kernel mais ferramentas, gerenciador de pacotes e configurações', 'Um antivírus', 'Um tipo de partição'], 1),
    single({ id: 't03l09-q2', prompt: 'Onde ficam, em geral, os logs do sistema?', competency: 'C13', explanation: 'Em /var/log (e no journal, lido com journalctl).', ref: 'oQueE' }, ['/etc/log', '/var/log', '/home/log', '/boot/log'], 1),
    single({ id: 't03l09-q3', prompt: 'Qual comando mostra o estado de um serviço no systemd?', competency: 'C13', explanation: 'systemctl status nome-do-serviço.', ref: 'comoFunciona' }, ['service-list', 'systemctl status', 'ps -service', 'chmod status'], 1),
    single({ id: 't03l09-q4', prompt: 'Um script mostra “Permission denied” ao executar e ls -l exibe -rw-r--r--. Correção mínima:', competency: 'C13', explanation: 'Dar execução ao dono: chmod u+x script.sh (com autorização). 777 abriria demais.', ref: 'exemplos' }, ['chmod 777 script.sh', 'chmod u+x script.sh', 'rm script.sh', 'sudo rm -rf /'], 1),
    single({ id: 't03l09-q5', prompt: 'Para resolver “Permission denied”, um colega sugere chmod 777. Por que não?', competency: 'C13', explanation: '777 dá leitura, gravação e execução a qualquer usuário. Corrija só a permissão necessária.', ref: 'erros', critical: true }, ['777 é a permissão mais segura', 'Dá gravação a qualquer usuário; corrija só o necessário', 'chmod não existe', 'Só funciona como root'], 1),
    single({ id: 't03l09-q6', prompt: 'Qual o valor octal de rw-r-----?', competency: 'C13', explanation: 'rw- = 6, r-- = 4, --- = 0 → 640.', ref: 'comoFunciona' }, ['640', '644', '750', '600'], 0),
    single({ id: 't03l09-q7', prompt: 'Qual gerenciador de pacotes é usado no Ubuntu?', competency: 'C13', explanation: 'apt (família Debian). Fedora e RHEL usam dnf.', ref: 'comoFunciona' }, ['dnf', 'apt', 'winget', 'msiexec'], 1),
    multi({ id: 't03l09-q8', prompt: 'Quais comandos apenas leem informações, sem alterar o sistema? (marque todas)', competency: 'C13', explanation: 'df -h, ls -l e systemctl status só leem. rm apaga.', ref: 'dicas' }, ['df -h', 'ls -l', 'systemctl status cups', 'rm -rf /tmp/teste'], [0, 1, 2]),
    single({ id: 't03l09-q9', prompt: 'O usuário diz que o arquivo relatorio.pdf não existe, mas ls mostra Relatorio.pdf. Explicação:', competency: 'C13', explanation: 'O Linux diferencia maiúsculas de minúsculas nos nomes.', ref: 'comoFunciona' }, ['O arquivo está corrompido', 'O Linux diferencia maiúsculas de minúsculas', 'Falta permissão de leitura', 'O disco está cheio'], 1),
    single({ id: 't03l09-q10', prompt: 'Qual comando atual substitui o ifconfig para ver endereços IP?', competency: 'C13', explanation: 'ip addr (pacote iproute2).', ref: 'demonstracao' }, ['ipconfig', 'ip addr', 'netstat -ip', 'hostname -ip'], 1),
  ],
  drawCount: 5,
  glossary: [
    { term: 'Distribuição', def: 'Conjunto de kernel Linux, ferramentas e gerenciador de pacotes (Ubuntu, Debian, Fedora, RHEL).' },
    { term: 'root', def: 'Superusuário do Linux, com poder total.' },
    { term: 'sudo', def: 'Executa um comando com privilégios administrativos, registrando o uso.' },
    { term: 'FHS', def: 'Filesystem Hierarchy Standard: padrão da árvore de diretórios.' },
    { term: 'chmod', def: 'Comando que altera permissões de arquivos e pastas.' },
    { term: 'systemd', def: 'Sistema de inicialização e gerenciamento de serviços (systemctl, journalctl).' },
    { term: 'Gerenciador de pacotes', def: 'Ferramenta que instala e atualiza programas a partir de repositórios (apt, dnf).' },
    { term: 'WSL', def: 'Subsistema do Windows para Linux: executa distribuições Linux dentro do Windows.' },
  ],
}
