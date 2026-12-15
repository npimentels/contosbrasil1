# 02 · Matriz de competências

> Baseada na amostra de 15/12/2026 (`01-pesquisa-de-mercado.md`). Revisar junto com a pesquisa.

## Legenda

**Relevância para a primeira oportunidade**

| Código | Significado |
|---|---|
| **E** | **Essencial**: aparece como requisito obrigatório de forma recorrente em vagas de entrada (Auxiliar, Help Desk, N1). |
| **I** | **Importante**: frequente, mas às vezes como desejável, ou exigido só em parte dos cargos de entrada. |
| **D** | **Diferencial**: aparece como "desejável" ou "diferencial", ou destaca o candidato. |
| **N2** | **Evolução**: típico de N2/Pleno, não esperado na entrada. |
| **B** | **Base pedagógica**: raramente citado em anúncios, mas necessário para entender um item E/I (ex.: binário é a base de sub-redes). |

**Recorrência na amostra** (qualitativa): ●●● muito frequente · ●● frequente · ● ocasional · — não observado diretamente.

**Domínio exigido na plataforma**: o que o aluno precisa demonstrar para a competência contar como "dominada".

## Matriz

| # | Competência | Trilha | Relev. | Recorrência | Cargos onde aparece | Domínio exigido na plataforma |
|---|---|---|---|---|---|---|
| C01 | Sistemas numéricos, bits/bytes, unidades | 01 | B | — | — | Converter bases; calcular capacidades (decimal × binário) |
| C02 | Arquitetura básica (CPU, memória, E/S, barramentos) | 01/02 | B | — | — | Explicar o caminho de um dado do disco à CPU |
| C03 | BIOS/UEFI, POST, ordem de boot, Secure Boot | 01/02 | I | ● | Auxiliar, Técnico | Diagnosticar falha de boot por sintoma; configurar boot (simulado) |
| C04 | Identificação de componentes e compatibilidade | 02 | E | ●● | Auxiliar, Técnico | Lab "Montagem virtual" sem erro de compatibilidade |
| C05 | Montagem e manutenção preventiva/corretiva de PCs e notebooks | 02/08 | E | ●●● | Auxiliar, Técnico, Help Desk | Procedimento ordenado + diagnóstico por sintomas |
| C06 | Armazenamento (HDD/SSD/NVMe), SMART, partições, sistemas de arquivos | 02/03 | I | ●● | Técnico, Help Desk | Interpretar SMART; escolher MBR/GPT e sistema de arquivos |
| C07 | Impressoras (laser, jato, térmica), compartilhamento e fila | 02/08 | E | ●●● | Auxiliar, Técnico | Resolver 3 cenários de impressora em simulação |
| C08 | Instalação, formatação e configuração do Windows 10/11 | 03 | E | ●●● | Todos de entrada | Sequência correta + backup prévio + drivers |
| C09 | Ferramentas do Windows (Ger. de Dispositivos, Tarefas, Discos, Serviços, Event Viewer) | 03/07 | E | ●● | Help Desk, N1 | Localizar a causa de um erro usando a ferramenta certa |
| C10 | Contas locais, UAC, permissões NTFS básicas | 03/05 | I | ●● | Help Desk, N1 | Diagnosticar "acesso negado" |
| C11 | Recuperação do Windows (WinRE, Restauração, SFC/DISM) | 03/08 | I | ● | Técnico, Help Desk | Escolher o recurso de recuperação adequado ao sintoma |
| C12 | CMD e PowerShell — comandos de diagnóstico | 03/07 | I | ●● | N1 (básico), N2 (automação) | Interpretar saídas; escrever comandos de consulta |
| C13 | Linux básico (terminal, diretórios, permissões, pacotes) | 03 | D | ● | Help Desk, N2 | Navegar e diagnosticar no terminal simulado |
| C14 | Modelo OSI/TCP-IP e raciocínio por camadas | 04 | B | ● | — | Classificar falhas por camada |
| C15 | Endereçamento IPv4, máscara, gateway, sub-redes | 04 | E | ●●● | Todos | Calcular sub-rede; detectar IP/gateway errado |
| C16 | DNS e DHCP (cliente) | 04 | E | ●●● | Todos | Diagnosticar APIPA, DNS que não resolve |
| C17 | Comandos de rede (ipconfig, ping, tracert, nslookup, netstat, arp) | 04 | E | ●● | Todos | Escolher e interpretar o comando correto |
| C18 | Cabeamento estruturado, switches, roteadores, Wi-Fi | 04 | I | ●● | Auxiliar, Técnico | Identificar meio e equipamento; diagnosticar falha física |
| C19 | VLAN, NAT, VPN, firewall (conceitos) | 04 | I/N2 | ● | Help Desk (VPN), N2 | Explicar o papel de cada um em um chamado |
| C20 | Active Directory operacional (reset, desbloqueio, grupos, criação de usuário) | 05 | E | ●●● | N1, Service Desk | Executar as tarefas no AD simulado com verificação de identidade |
| C21 | Ingresso de máquina no domínio; relação de confiança | 05 | I | ● | N1, N2 | Diagnosticar falha de ingresso (DNS!) |
| C22 | GPO, OU, compartilhamentos e permissões NTFS/compartilhamento | 05 | N2 | ●● | N2 | Projetar e diagnosticar GPO e acesso a pasta |
| C23 | DNS/DHCP no servidor, File/Print Server, WSUS | 05/10 | N2 | ●● | N2 | Administrar em VM de laboratório |
| C24 | Microsoft 365 — uso e suporte (Outlook, Teams, OneDrive, SharePoint) | 07 | E | ●●● | Help Desk, N1 | Resolver cenários de Outlook, Teams e sincronização |
| C25 | Entra ID e Microsoft 365 admin (usuários, licenças, MFA) | 05/10 | I/N2 | ●● | N1 (consulta), N2 | Diferenciar conta local, AD e Entra ID; reset de MFA (simulado) |
| C26 | Intune / gestão de endpoints e patches | 05/10 | N2 | ●● | N2 | Explicar o ciclo de registro de dispositivo e conformidade |
| C27 | Acesso remoto (AnyDesk, TeamViewer, RDP, Quick Assist) com autorização | 07 | E | ●●● | Help Desk, N1 | Procedimento com consentimento e registro; RDP × assistência |
| C28 | Ferramenta de ITSM (GLPI, ServiceNow, Jira SM, Zendesk, OTRS/Znuny) | 06 | E | ●●● | N1, Service Desk | Abrir, classificar, atribuir, documentar e encerrar no GLPI de laboratório |
| C29 | Conceitos ITIL: incidente, requisição, problema, mudança, catálogo | 06 | E | ●●● | N1, Service Desk | Classificar 20 casos com ≥ 85% de acerto |
| C30 | SLA, impacto × urgência, prioridade, escalonamento | 06 | E | ●●● | N1, Service Desk | Priorizar fila simulada dentro do SLA |
| C31 | Documentação: registro de chamado, base de conhecimento | 06 | E | ●● | Todos | Registro aprovado pela rubrica (sintoma, testes, causa, solução) |
| C32 | Comunicação com usuário e script de atendimento | 06/08 | E | ●●● | Todos | Simulações com pontuação de comunicação |
| C33 | Gestão de ativos e inventário | 06/07 | I | ●● | Auxiliar, N1 | Cadastrar e rastrear ativo no GLPI |
| C34 | Metodologia de troubleshooting | 08 | E | ●●● | Todos | Simulações sem dica, com custo de tempo |
| C35 | Segurança: phishing, MFA, privilégio mínimo, malware/ransomware | 09 | I | ●● | N1, N2 | Identificar ataques; resposta inicial correta |
| C36 | Antivírus/EDR (Defender), segurança de endpoints | 09/10 | I/N2 | ● | N2 | Interpretar alerta e saber quando escalar |
| C37 | Backup e recuperação (3-2-1, testes de restauração) | 09/10 | I/N2 | ●● | Técnico, N2 | Projetar rotina; restaurar em lab |
| C38 | LGPD e proteção de dados no atendimento | 09 | I | ● | Todos | Cenários de verificação de identidade e dados pessoais |
| C39 | Virtualização (Hyper-V, VMware) | 10 | N2 | ●● | N2 | Criar VM e snapshot; explicar quando não usar snapshot como backup |
| C40 | Monitoramento e logs | 10 | N2 | ● | N2 | Correlacionar eventos com incidente |
| C41 | Cloud (Azure) — noções | 10 | D/N2 | ● | N2 | Modelos IaaS/PaaS/SaaS; serviços equivalentes on-premises |
| C42 | Redes de fabricante (Fortinet, Ubiquiti) | 10 | D/N2 | ● | N2 | Conceitos de firewall de borda e controladora Wi-Fi |

## Como a matriz é usada no produto

- Cada aula, exercício, lab e simulação declara as competências que trabalha (`competencias: [C15, C16]`).
- O **indicador de domínio** da dashboard é calculado **por competência**, não por aula.
- Competências **E** compõem o "Núcleo de Empregabilidade N1". O nível 5 (Help Desk N1) exige todas as competências E dominadas.
- A matriz fica em arquivo de dados (`content/competencias.yaml`), versionado e com data. Uma revisão da pesquisa pode mudar a relevância sem mexer no código.
