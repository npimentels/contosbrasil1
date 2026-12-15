# 03 · Arquitetura pedagógica

## 1. Princípios

1. **Competência antes de conclusão.** Nada avança por clique. Avança por evidência: avaliação, laboratório, simulação.
2. **Entender o mecanismo.** Toda aula explica *como funciona por dentro* antes de *como operar*.
3. **Prática segura.** Procedimentos de risco (Registro, particionamento, GPO, AD) só em VM ou ambiente simulado, sempre com alerta explícito.
4. **Fonte e data em tudo.** Cada aula lista referências, versão das tecnologias e data de revisão. Tecnologia legada recebe selo "legado".
5. **Empregabilidade cedo.** O núcleo N1 (ITSM, atendimento, M365, AD operacional) é liberado em paralelo aos fundamentos, não só no fim.
6. **Recuperação, não punição.** Errar gera um plano de revisão direcionado, não apenas "tente de novo".

## 2. Estrutura de conteúdo

```
Trilha (10)
 └─ Módulo (4–8 por trilha)
     └─ Aula (unidade de estudo, 20–45 min)
         ├─ 12 seções padrão
         ├─ Exercício de fixação (feedback imediato)
         └─ Avaliação da aula (pontuada, mínimo para aprovação)
     └─ Checkpoint do módulo (questões + lab curto)
 └─ Prova da trilha (teórica + prática) → certificado interno
Transversais: Laboratórios · Simulações de chamado · Flashcards · Biblioteca Técnica · Glossário
```

### 2.1 Grafo de pré-requisitos das trilhas

```
                ┌──────────► 02 Hardware ───────────────┐
                │                                         ▼
01 Fundamentos ─┼──────────► 03 Sistemas Operacionais ─► 08 Troubleshooting ──┐
                │                 │         │                                  │
                ├──────────► 04 Redes ──────┼─► 05 Windows Corporativo ───────┼─► 10 Evolução N2
                │                           └─► 07 Ferramentas do Suporte      │
                ├──────────► 06 Service Desk e ITSM  (liberada cedo)           │
                └──────────► 09 Segurança  (liberada cedo) ────────────────────┘
```

- 06 e 09 abrem logo após a 01: são processo e cultura, e quase não dependem de técnica profunda.
- Dentro de uma trilha, os módulos são sequenciais. Dentro de um módulo, a aula *n+1* abre quando a aula *n* é aprovada.
- **Teste de proficiência:** quem já sabe pode fazer a prova de um módulo direto. Com ≥ 85%, o módulo conta como concluído, com XP reduzido.

### 2.2 Módulos por trilha (rascunho para validação)

| Trilha | Módulos |
|---|---|
| **01 Fundamentos** | 1 História e evolução da computação · 2 Representação de dados (binário, hexa, ASCII/Unicode) · 3 Unidades e capacidades (SI × IEC) · 4 Arquitetura de von Neumann e componentes · 5 Firmware, BIOS e UEFI · 6 Periféricos e interfaces |
| **02 Hardware** | 1 Processadores: evolução Intel/AMD, x86/x64/ARM, núcleos, threads, cache, TDP · 2 Memória: SRAM/DRAM, SDRAM→DDR5, latência, canais · 3 Armazenamento: HDD, SATA, NVMe, M.2, PCIe, SMART · 4 Placa-mãe, chipset, VRM, soquetes · 5 Fontes ATX e energia · 6 GPU, monitores e tecnologias de imagem · 7 Impressoras · 8 Montagem, compatibilidade, upgrade e manutenção |
| **03 Sistemas Operacionais** | 1 Conceitos de SO (kernel, processos, memória virtual) · 2 Windows: versões XP→11 e arquitetura · 3 Instalação, drivers e atualização · 4 Ferramentas administrativas · 5 Registro, serviços e inicialização · 6 Contas, UAC e permissões · 7 Recuperação · 8 CMD e PowerShell · 9 Linux essencial |
| **04 Redes** | 1 História e meios físicos · 2 Modelos OSI e TCP/IP · 3 Ethernet, switches e ARP · 4 IPv4, máscara, sub-redes, gateway · 5 IPv6 · 6 DNS, DHCP, NAT · 7 TCP, UDP e portas · 8 Wi-Fi · 9 Cabeamento estruturado e fibra · 10 VLAN, VPN, firewall · 11 Diagnóstico com comandos, Wireshark e Packet Tracer |
| **05 Windows Corporativo** | 1 Domínio e Windows Server · 2 AD: usuários, grupos, OUs · 3 Operações N1 no AD · 4 GPO · 5 Compartilhamentos e NTFS · 6 DNS/DHCP corporativo · 7 Ingresso no domínio · 8 Entra ID e Intune (noções) |
| **06 Service Desk e ITSM** | 1 Help Desk × Service Desk; N1/N2/N3 · 2 Incidente, requisição, problema, mudança · 3 Impacto, urgência, prioridade e SLA · 4 Escalonamento e comunicação · 5 Base de conhecimento e documentação · 6 Ativos e inventário · 7 GLPI na prática · 8 Lógica comum das ferramentas (ServiceNow, Jira SM, Zendesk, Znuny) |
| **07 Ferramentas** | 1 Microsoft 365: Outlook, Teams, OneDrive, SharePoint · 2 Acesso remoto: RDP, Quick Assist, AnyDesk, TeamViewer (ética e autorização) · 3 Event Viewer e diagnóstico · 4 Inventário e monitoramento · 5 PowerShell aplicado ao suporte |
| **08 Troubleshooting** | 1 Metodologia (CompTIA de 7 passos, raciocínio por camadas) · 2 Hardware: não liga, sem vídeo, superaquecimento · 3 Windows: lentidão, BSOD, falhas de atualização · 4 Rede: sem internet, DNS · 5 Impressão · 6 Aplicações e Outlook · 7 Conta e domínio · 8 Áudio e vídeo · 9 Documentação de causa raiz |
| **09 Segurança** | 1 CID (tríade), autenticação × autorização · 2 MFA e senhas · 3 Engenharia social e phishing · 4 Malware e ransomware · 5 Antivírus, EDR e endpoints · 6 Privilégio mínimo · 7 Backup e criptografia · 8 Políticas corporativas e LGPD no atendimento |
| **10 Evolução N2** | 1 Limites do N1 e critérios de escalonamento · 2 Windows Server avançado · 3 AD/GPO avançado · 4 PowerShell para administração · 5 Virtualização (Hyper-V, VMware) · 6 Monitoramento e logs · 7 Backup e recuperação corporativos · 8 Cloud e Azure (noções) · 9 Documentação de procedimentos (runbooks) · 10 Projeto final |

## 3. Anatomia de uma aula

Cada aula segue as 12 seções pedidas. Cada seção tem um componente visual próprio:

| # | Seção | Componente | Obrigatória |
|---|---|---|---|
| 1 | O que é? | Texto + definição destacada (vai para o glossário) | Sim |
| 2 | Para que serve? | Texto + "problema que resolve" | Sim |
| 3 | Como funciona internamente | Diagrama interativo / animação passo a passo | Sim |
| 4 | Onde é usado profissionalmente | Cards de contexto (residencial × corporativo) | Sim |
| 5 | Exemplos reais do cotidiano de TI | Mini-casos | Sim |
| 6 | Demonstração prática | Terminal simulado, captura comentada ou passo a passo em VM | Sim |
| 7 | Problemas comuns | Lista de sintomas | Sim |
| 8 | Como diagnosticar e resolver | Árvore de decisão | Sim |
| 9 | Erros frequentes | Callouts "não faça" | Sim |
| 10 | Dicas profissionais | Callouts "na prática" | Sim |
| 11 | Exercício de fixação | 3–5 itens com feedback explicado, sem nota | Sim |
| 12 | Avaliação de conhecimento | Questões pontuadas | Sim |
| — | Referências e revisão | Fontes, versões, data, selo "legado" se aplicável | Sim |
| — | Alerta de segurança | Callout âmbar | Quando houver risco |

**Metadados de cada aula** (frontmatter): `id`, `trilha`, `modulo`, `titulo`, `duracao_min`, `competencias[]`, `prerequisitos[]`, `nivel_dificuldade`, `revisado_em`, `fontes[]`, `tecnologias[{nome, versao, status: atual|legado}]`.

## 4. Avaliação

### 4.1 Tipos de questão

- Múltipla escolha (uma ou várias corretas).
- **Interpretação de saída**: exibe `ipconfig`, log do Event Viewer ou SMART e pergunta o que significa.
- Ordenação (ex.: sequência DHCP DORA, etapas de montagem).
- Associação (porta ↔ protocolo, conector ↔ interface).
- Cálculo (sub-redes, capacidades).
- Classificação (incidente/requisição/problema/mudança; prioridade).
- **Questões críticas**: segurança e procedimentos de risco. Errar uma reprova a avaliação, independentemente da nota.

Cada questão traz explicação do porquê de cada alternativa, competência associada e referência.

### 4.2 Regras de aprovação

| Avaliação | Mínimo | Composição | Nova tentativa |
|---|---|---|---|
| Avaliação da aula | **70%** e 0 erros críticos | 5–10 questões sorteadas do banco da aula | Imediata, com novo sorteio. Na 3ª reprovação, o plano de recuperação é obrigatório |
| Checkpoint de módulo | **75%** + lab curto aprovado | Questões de todas as aulas do módulo | Após revisar as aulas indicadas |
| Prova da trilha | **75%** teórica **e** prática aprovada, 0 erros críticos | 30–50 questões + lab/simulação final | Após 24 h e conclusão do plano de recuperação |

O banco de cada aula precisa ter **pelo menos 2× o número de questões sorteadas**, para que a nova tentativa não seja só memorização.

### 4.3 Domínio por competência

- Cada resposta, lab e simulação gera **evidência** para uma ou mais competências (C01–C42).
- **Pontuação de domínio** (0–100): média ponderada das evidências, com peso maior para as recentes e para evidência prática (lab/simulação vale mais que questão).
- Estados: **dominado** (≥ 80), **em consolidação** (60–79), **revisar** (< 60), **não avaliado**.
- **Decaimento**: sem evidência nova, o domínio cai devagar com o tempo e a competência volta à fila de revisão.

### 4.4 Revisão espaçada

- Flashcards gerados das definições, comandos e portas de cada aula.
- Agendamento com **FSRS** (algoritmo moderno de repetição espaçada, biblioteca open source `ts-fsrs`).
- **Revisão de competência**: quando uma competência cai para "revisar", a dashboard recomenda 5–10 questões novas dela e os flashcards relacionados.

### 4.5 Plano de recuperação

Disparado quando uma avaliação é reprovada duas vezes ou uma competência fica em "revisar":

1. Mostra as **competências** (não as questões) em que o erro se concentrou.
2. Indica as **seções exatas** das aulas para rever.
3. Libera um conjunto de questões novas sobre essas competências.
4. Só então reabre a avaliação.

## 5. Progressão e gamificação

### 5.1 XP

| Evento | XP | Regra anti-farm |
|---|---|---|
| Aula aprovada (1ª vez) | 50–100 (proporcional à duração) | Só na primeira aprovação |
| Exercício correto | 5 | Só na primeira vez de cada item |
| Checkpoint de módulo | 150 | Uma vez |
| Lab concluído | 100–300 (por dificuldade) | Repetir dá 10% |
| Simulação resolvida | 100–400 (pontuação × dificuldade) | Repetir o mesmo cenário dá 10% |
| Prova de trilha | 500 | Uma vez |
| Revisão diária concluída | 20 | Máximo 1 por dia |

**XP motiva, mas não libera nível.** Níveis exigem critérios de competência.

### 5.2 Níveis (marcos pedagógicos, não certificações)

| Nível | Título | Critério de desbloqueio |
|---|---|---|
| 1 | Iniciante em TI | Início |
| 2 | Fundamentos de Hardware | Prova da Trilha 01 aprovada |
| 3 | Técnico de Informática | Provas das Trilhas 02 e 03 + lab "Montagem virtual" |
| 4 | Suporte Técnico Júnior | Prova da Trilha 04 + módulos 1–4 da Trilha 08 |
| 5 | Help Desk N1 | Provas das Trilhas 06 e 07 + **todas as competências "E" dominadas** + 10 simulações básicas |
| 6 | Analista de Suporte | Provas das Trilhas 05, 08 e 09 + simulado profissional N1 ≥ 80% |
| 7 | Suporte N2 | Prova da Trilha 10 + 5 simulações avançadas |
| 8 | Especialista em Infraestrutura | Projeto final: domínio em VM com AD, GPO, compartilhamentos, backup testado e documentação (rubrica de autoavaliação guiada) |

A tela de níveis sempre exibe o aviso: *"Títulos internos de progresso pedagógico. Não são certificações profissionais nem garantia de empregabilidade."*

### 5.3 Conquistas (exemplos)

Baseadas em comportamento útil, não em volume: "Primeira causa raiz documentada", "Sub-redes sem calculadora (10 seguidas)", "Escalonou com evidências", "7 dias de revisão", "Resolveu um chamado sem nenhuma dica".

### 5.4 Certificados internos

PDF/HTML gerado na aprovação da prova de trilha, com: trilha, data, nota, competências cobertas e o aviso de que é um certificado interno de estudo.

## 6. Laboratórios

| Lab | Trilha | Tipo | Fase |
|---|---|---|---|
| Conversor e desafios de bases numéricas | 01 | Interativo | 4 |
| Identificar componentes da placa-mãe (diagrama clicável) | 02 | Diagrama SVG | 5 |
| **Montagem virtual de PC** com motor de compatibilidade (soquete, chipset, geração de RAM, M.2/PCIe, potência da fonte, gabinete) | 02 | Simulador | 5 |
| Interpretação de SMART e de testes de memória | 02 | Saídas reais comentadas | 5 |
| **Terminal Windows simulado** (CMD/PowerShell) com estado fictício: rede, discos, serviços, processos | 03/04/07 | Simulador | 5 |
| Terminal Linux simulado | 03 | Simulador | 9 |
| **Configuração IP e sub-redes**: máquina virtual fictícia com adaptador configurável e testes | 04 | Simulador | 5 |
| Diagnóstico de rede por camadas (topologia + comandos) | 04 | Simulador | 5 |
| Wireshark: leitura de capturas pré-gravadas (DHCP, DNS, handshake TCP) | 04 | Guiado + arquivos `.pcapng` | 9 |
| Packet Tracer: roteiros guiados (o software roda fora da plataforma) | 04 | Roteiro externo + checklist | 9 |
| **AD simulado**: usuários e grupos fictícios, reset, desbloqueio, OUs | 05 | Simulador | 6 |
| GLPI real em laboratório (Docker ou VM) com roteiro e checklist | 06 | Roteiro externo | 6 |
| Windows Server/AD real em VM (Hyper-V/VirtualBox) | 05/10 | Roteiro externo + checklist | 9 |

**Simulado × real.** Os simuladores ensinam raciocínio e leitura de saídas, com dados fictícios. Os roteiros externos (GLPI, Packet Tracer, VMs) garantem contato com as ferramentas reais. A plataforma registra o progresso por checklist e perguntas de verificação.

**Fidelidade.** Toda saída de comando simulada é baseada em saídas reais documentadas ou capturadas em VM, com a versão do sistema registrada no arquivo do cenário.

## 7. Simulações de chamado

### 7.1 Modelo

Cada cenário é um arquivo de dados (YAML/JSON) com:

- **Contexto**: usuário fictício, setor, canal, descrição inicial (vaga, como o usuário real escreve), prioridade sugerida.
- **Estado oculto**: causa raiz e fatos do ambiente.
- **Ações**: perguntas ao usuário, testes remotos, ações corretivas e escalonamento. Cada ação tem custo de tempo (consome o SLA) e resposta dependente do estado.
- **Desbloqueios**: algumas ações só aparecem depois de outras (ex.: renovar o IP depois de reconectar o cabo).
- **Conclusões possíveis**: diagnósticos e destinos (resolver, escalar para N2/Redes/Field). Os nomes são neutros, sem pista da resposta.
- **Rubrica**: diagnóstico correto (40%), eficiência no SLA (15%), validação com o usuário (15%), comunicação (10%), registro no chamado (15%), segurança e conformidade (5%). Ações perigosas ou sem autorização zeram o item de segurança.

### 7.2 Dificuldade

| Nível | Características |
|---|---|
| Básico | Causa única, evidências diretas, dica disponível após 3 ações sem progresso |
| Intermediário | Sintoma enganoso, 1 pista falsa, sem dicas |
| Avançado | Várias causas possíveis, usuário impreciso, decisão de escalonamento com evidências; sem dicas |
| Fila | 5–8 chamados simultâneos: priorizar por impacto × urgência dentro do SLA |

### 7.3 Registro

Ao encerrar, o aluno preenche o registro (sintoma, testes, causa, solução, validação). Uma rubrica verifica os campos obrigatórios e se o conteúdo é coerente com as ações feitas na simulação. A explicação completa e a "solução de referência" só aparecem depois do encerramento.

O protótipo do cenário "Minha internet caiu" (APIPA por cabo solto) está no canvas de design.

## 8. Biblioteca Técnica e recursos

- **Biblioteca**: entradas de *conceito*, *comando* (sintaxe, exemplos, saída comentada), *protocolo* (porta, camada, RFC), *procedimento* (passo a passo com alertas) e *solução* (sintoma → causa → correção). Cada entrada aponta para as aulas relacionadas.
- **Glossário**: gerado das definições das aulas.
- **Busca global** (Ctrl K): aulas, biblioteca, glossário, comandos.
- **Favoritos, anotações pessoais por seção, histórico de aulas**.
- **Questões aleatórias e simulados profissionais**: montados do banco por competência.
- **Recomendações**: regras transparentes (revisões vencidas → competência fraca → próxima aula da trilha ativa → desafio no nível atual). Sem "IA caixa-preta".

## 9. Regras editoriais

1. Afirmação técnica não trivial → fonte oficial (Microsoft Learn, RFC, documentação do fabricante, CompTIA, Cisco, GLPI, PeopleCert, ANPD/LGPD).
2. Funcionalidade de ferramenta → apenas o que a documentação oficial da versão citada confirma.
3. Tecnologia legada → selo "legado", com o período em que foi atual.
4. Procedimento de risco → alerta âmbar + instrução de fazer em VM/snapshot.
5. Dados de laboratório → sempre fictícios (nomes, domínios `.example`/`.lab`, faixas IP privadas).
6. Revisão: cada aula tem `revisado_em`. Aulas com mais de 12 meses ou com fonte alterada aparecem em "revisar conteúdo".
7. Coerência: cada questão referencia uma seção da aula onde a resposta foi ensinada. Um script de validação acusa questões órfãs.
