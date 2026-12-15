# 01 · Pesquisa de mercado — Suporte Técnico no Brasil

> **Data da coleta:** 15/12/2026
> **Próxima revisão sugerida:** 06/2027 (ou quando houver mudança de certificação/versão relevante)
> **Status:** amostra qualitativa — *não* é um levantamento estatístico.

## 1. Método e limitações

**Como foi feito**

1. Buscas na web por anúncios de vagas brasileiras dos cargos-alvo (Auxiliar de TI, Técnico de Suporte, Help Desk, Service Desk N1, Analista de Suporte Júnior, Suporte N2) em agregadores e páginas de recrutamento (Indeed, Glassdoor, Catho, Nerdin, Empregare, Quickin, freehire, BNE, Solides, Remotar e outros).
2. Consulta às páginas oficiais ou primárias de certificações e ferramentas: CompTIA, PeopleCert/ITIL, Cisco, Microsoft Learn, GLPI.
3. Consulta a estudos setoriais (Brasscom), citados apenas como contexto.

**Limitações — leia antes de usar os dados**

- A amostra tem algumas dezenas de anúncios, concentrados no Sudeste. Não representa o país.
- Alguns anúncios estavam antigos ou duplicados entre agregadores. Os anúncios foram lidos por trechos indexados pela busca, não página a página.
- Por isso, **não há contagens percentuais** neste documento. A relevância é classificada por recorrência observada (ver a matriz em `02-matriz-de-competencias.md`), não por frequência medida.
- Salários aparecem em poucos anúncios e variam muito (vistos de ~R$ 2.400 a R$ 8.000 PJ para N2). Não são usados como referência.
- Na Fase 1 proponho um processo de **coleta manual periódica** (ver §7) para transformar isto em dados contáveis com o tempo.

## 2. O que as vagas pedem, por nível

### 2.1 Auxiliar de TI / Técnico de Informática (porta de entrada presencial)

Padrões recorrentes:

- Formação: ensino médio completo. Técnico em informática é desejável; alguns anúncios aceitam superior em andamento.
- Montagem e manutenção de computadores, notebooks e **impressoras** (multifuncionais, térmicas e de etiquetas aparecem com frequência).
- Formatação, instalação e configuração do Windows. Às vezes Linux básico.
- Redes básicas: TCP/IP, cabeamento estruturado, switches, roteadores, Wi-Fi, impressora em rede.
- Registro de chamados, controle de inventário e de estoque de itens de TI.
- Periféricos e infraestrutura local: nobreaks, monitores, câmeras.
- Competências comportamentais: comunicação e trabalho em equipe.

### 2.2 Help Desk / Técnico de Suporte Júnior

- Windows 10/11: instalação, atualização, criação de usuário, formatação e backup.
- **Acesso remoto**: AnyDesk e TeamViewer aparecem em quase todos os anúncios. Também aparecem Quick Assist e Remote Desktop. Um anúncio destaca o uso **conforme autorização e política** da empresa atendida.
- Microsoft 365 no uso diário: Outlook, Teams, OneDrive.
- Redes: TCP/IP, DNS, DHCP.
- Active Directory em nível de noções.
- Experiência: 0–2 anos é comum para júnior.

### 2.3 Service Desk N1 / Analista de Suporte N1

- **Active Directory** é o requisito técnico mais recorrente, e voltado a tarefas operacionais: reset de senha, desbloqueio de conta, inclusão em grupos, criação de usuário.
- **Microsoft 365**: Outlook, Teams, OneDrive, SharePoint.
- **Ferramenta de ITSM**: em alguns anúncios é obrigatória ("GLPI, Jira Service, ServiceNow ou similares"); em outros é desejável. GLPI, ServiceNow, Freshservice e Jira Service Management são citados.
- **ITIL**: de "noções" (o mais comum) até "ITIL Foundation ou equivalente" exigido.
- Processo: registrar incidente ou requisição, resolver o que for de baixa complexidade com **script de atendimento**, e **escalar para N2 depois de esgotar as possibilidades do N1**, cumprindo SLA.
- Modalidade: há vagas 100% remotas para todo o Brasil, além de híbridas e presenciais.

### 2.4 Suporte N2 / Analista de Suporte Pleno

- **Windows Server**: AD, GPO, DNS, DHCP, File Server, Print Server, RDS, WSUS.
- **Virtualização**: Hyper-V e/ou VMware.
- **Backup corporativo**: Veeam, Acronis, Cove. Regra 3-2-1, verificação de jobs, testes de restauração de arquivos e VMs.
- Microsoft 365 / Entra ID em administração; **Intune** e gestão de patches (WSUS, Intune).
- **PowerShell** para administração e automação (geralmente "desejável").
- Segurança: MFA, Conditional Access, Microsoft Defender.
- Redes com fabricantes: Fortinet e Ubiquiti aparecem nominalmente.
- Contexto: MSPs (prestadoras de serviço gerenciado) contratam bastante esse perfil.
- Orientar analistas N1.

## 3. Certificações — situação verificada em 12/2026

| Certificação | Situação | Relevância para a 1ª vaga | Observação |
|---|---|---|---|
| **CompTIA A+** (220-1201 / 220-1202) | Vigente; série lançada em 25/03/2025 | Alta como **referência de currículo**; aparece como desejável | Core 1: Mobile, Redes, Hardware, Virtualização/Cloud, Troubleshooting de HW e rede. Core 2: SOs, Segurança, Troubleshooting de software, Procedimentos operacionais. Pesos a confirmar no PDF oficial de objetivos. |
| **ITIL 4 Foundation** | Vigente; módulos do ITIL 4 serão descontinuados em **31/12/2027** | Média/alta para Service Desk | Formato relatado: 40 questões, 60 min, 65% para aprovação. |
| **ITIL (Version 5) Foundation** | Lançada pela PeopleCert em **fev/2026** | Média/alta (substitui gradualmente a ITIL 4) | O conteúdo da plataforma ensina os conceitos estáveis (incidente, problema, mudança, SLA), que valem nas duas versões. |
| **Cisco CCST IT Support** (100-140) | Vigente | Média | Cobre filas, documentação, troubleshooting e atendimento ao usuário final. |
| **Cisco CCST Networking** | Vigente | Média | Boa ponte para a Trilha 04. |
| **Microsoft MS-900** | **Aposentada em 31/03/2026** | Ainda citada em anúncios (anúncios defasados) | Quem já tem continua com o título. Sem sucessor direto confirmado pela Microsoft. |
| **Microsoft MS-102** | Aposentadoria listada para **30/11/2026** | — | Ainda aparece em anúncios de N2. |
| **Microsoft MD-102** (Endpoint Administrator) | Sem aposentadoria encontrada | Média para N2 | Intune e gestão de endpoints. |
| **Microsoft AZ-104** | Vigente | Baixa para N1, diferencial para N2 | — |
| **Fortinet NSE 4** | Citada em anúncio N2 | Diferencial N2 | — |

> **Regra editorial:** a plataforma nunca afirma que uma certificação "garante" vaga. Ela indica certificações como **marcos de estudo opcionais** e registra a data da última verificação.

## 4. Tecnologias e versões relevantes (com datas)

- **Windows 10**: suporte encerrado em **14/10/2025**. O programa ESU para consumidores foi estendido até **out/2027** segundo páginas regionais da Microsoft; a página dos EUA ainda mostrava a data antiga na coleta. Empresas ainda têm parque Windows 10, então o conteúdo cobre 10 **e** 11, com o 11 como referência.
- **Windows XP, 7 e 8**: tratados como **legado**. Ensinados apenas para reconhecimento, história e cenários de equipamentos industriais ou antigos, sempre com o selo "legado".
- **GLPI**: versão **12.0** estável desde **07/10/2026**. 12.0.2 (12/11/2026) corrige falhas de segurança graves. O GLPI 11 segue suportado e o GLPI 10 perdeu suporte. **O laboratório da Trilha 06 deve usar GLPI 12.**
- **Cisco Packet Tracer**: download gratuito via curso "Getting Started with Cisco Packet Tracer" na Cisco Networking Academy (Skills for All).
- **Microsoft Entra ID**: nome atual do Azure AD. A plataforma usa "Entra ID" e menciona o nome antigo para reconhecimento em anúncios e documentação antiga.

## 5. Contexto do mercado (não usado como "promessa")

- A Brasscom (relatório de mai/2026) projeta cerca de **33 mil novas vagas CLT** no macrossetor TIC até dez/2026, e relata que boa parte do crescimento recente ocorreu fora da CLT (MEI/PJ). Os números vêm de cobertura secundária (IT Forum, DataCenterDynamics) e ainda precisam ser conferidos no PDF original.
- Estudo Brasscom + Fundação Telefônica Vivo (ago/2025) sobre vagas de entrada aponta **desalinhamento** entre oferta e demanda.

Esses dados servem de contexto. Nenhuma tela da plataforma fará projeções de empregabilidade.

## 6. Conclusões que orientam o currículo

1. **AD operacional + Microsoft 365 + ferramenta de ITSM + acesso remoto** formam o núcleo da empregabilidade N1. As Trilhas 05, 06 e 07 precisam começar cedo e não ficar só no fim.
2. **Hardware, impressoras e redes básicas** são decisivos para vagas presenciais (Auxiliar/Técnico).
3. **Processo de atendimento** (registro, classificação, script, escalonamento, SLA, documentação) é tão cobrado quanto o conhecimento técnico. Isso justifica as simulações de chamado.
4. Para o N2, o salto é **Windows Server (AD/GPO/DNS/DHCP) + virtualização + backup + PowerShell**.
5. Certificações aparecem quase sempre como **desejáveis**. A+ e ITIL Foundation são as mais alinhadas ao N1.

## 7. Como atualizar esta pesquisa

Proposta para a Fase 1:

- Arquivo `content/market/vagas/AAAA-MM.yaml`, em que cada vaga coletada vira um registro com `cargo`, `nivel`, `cidade/modalidade`, `data`, `url`, `requisitos_obrigatorios[]`, `requisitos_desejaveis[]`.
- Um script gera contagens por competência e atualiza a coluna "Evidência" da matriz.
- Na Biblioteca Técnica, cada aula exibe "revisado em" e as fontes. Quando uma fonte for revisada, a aula ganha o selo "revisar".

## 8. Fontes consultadas (15/12/2026)

**Anúncios de vagas (amostra)**

- [Randstad — Analista de Suporte N1 (Sumaré-SP)](https://www.randstad.com.br/vagas/analista-de-suporte-n1-sumare-sp_sumare_46107377/)
- [Recrutify — Analista de Suporte N1 (SP)](https://jobs.quickin.io/recrutify/jobs/6a91ab1356b21f00138e9ba8)
- [Glassdoor — Iamit, Analista de Suporte N1 (RJ)](https://www.glassdoor.com.br/job-listing/jv?jl=1010343262162)
- [Empregare — Analista de Suporte N1](https://www.empregare.com/en-us/vaga-analista-de-suporte-n1_151015)
- [Sicoob/Empregare — Analista de TI: Suporte, Redes e Manutenção](https://sicoob.empregare.com/pt-br/vaga-analista-de-ti-suporte-redes-e-manutenca_158211)
- [Netvagas — Analista de Suporte (N1/N2)](https://www.netvagas.com.br/empresa/anuncios/a2011789/analista-de-suporte-de-ti-pleno-operacional-n1-n2/)
- [GitHub FabricaDS — Service Desk N1 Remoto](https://github.com/FabricaDS-Solucoes/vagas/issues/52)
- [Remotar — Analista Service Desk N1 Jr](https://remotar.com.br/job/157691)
- [Nerdin — Analista de Service Desk N1 (Vitória)](https://www.nerdin.com.br/vaga_emprego/vaga-analista-de-service-desk-n1-98398.php)
- [freehire — Costão do Santinho, Service Desk N1](https://freehire.me/jobs/ti-l-analista-de-suporte-service-desk-n1-costao-do-santinho-turismo-e-lazer-ltda-nkidjggx)
- [Indeed — vagas Auxiliar de TI](https://br.indeed.com/empregos-de-Auxiliar-Ti)
- [Solides — Auxiliar Técnico de Informática](https://vagas.solides.com.br/vaga/793221/auxiliar-tecnico-de-informatica)
- [Riovagas — Auxiliar de TI](https://riovagas.com.br/riovagas/auxiliar-de-ti-empresa-de-tecnologia-pretensao-salarial-centro-e-zona-norte-5-vagas/)
- [BNE — Auxiliar Técnico em Manutenção (João Pessoa)](https://www.bne.com.br/vaga-de-emprego-na-area-informatica-em-joao-pessoa-pb/auxiliar-de-ti/3711296)
- [Encontre um Nerd — Técnico de Suporte Jr (Franca-SP)](https://encontreumnerd.com.br/para-tecnicos/vagas-de-emprego/tecnico-de-suporte-junior-franca-sp)
- [Encontre um Nerd — Helpdesk Jr (Florianópolis)](https://encontreumnerd.com.br/para-tecnicos/vagas-de-emprego/tecnico-de-helpdesk-junior-florianopolis-sc)
- [Recrutify — Analista de Suporte N2 (SP)](https://jobs.quickin.io/recrutify/jobs/6a91b1dc8e167c00136cd53b)
- [Hunter de Grandi — Analista de Suporte N2](https://www.hunterdegrandi.com.br/vagas/analista-de-suporte-n2)
- [Tec2Cloud — Analista de Suporte de TI Pleno](https://eairh.com.br/tec2cloud/analista-de-suporte-de-ti-pleno)
- [freehire — Metrocasa, Analista de Suporte](https://freehire.me/jobs/analista-de-suporte-construtora-metrocasa-fwovmq7i)
- [freehire — AMICOM, Suporte N2 (Fortinet, Ubiquiti, M365)](https://freehire.me/jobs/analista-de-suporte-n2-redes-fortinet-ubiquiti-e-microsoft-365-amicom-technology-ltda-xriyyqr2)
- [Glassdoor — Marko, Analista de Suporte (Itaguaí)](https://www.glassdoor.com.br/job-listing/analista-de-suporte-marko-sistemas-metalicos-de-construcao-itaguai-JV_IC2408583_KO0,19_KE20,66.htm?jl=1010127998231)

**Certificações, fabricantes e documentação**

- [CompTIA A+ — página oficial](https://www.comptia.org/certifications/a) · [Professor Messer — diferenças 1201 vs 1101](https://www.professormesser.com/free-a-plus-training/a-plus-articles/differences-between-220-1101-and-220-1201/)
- [PeopleCert — ITIL 4 Foundation](https://www.peoplecert.org/itil-4-foundation) · [InvGate — ITIL Foundation Version 5](https://blog.invgate.com/itil-foundation-version-5-certification)
- [Cisco — CCST IT Support (100-140)](https://cisco.com/site/us/en/learn/training-certifications/exams/ccst-it-support.html)
- [Microsoft Learn — exames aposentados](https://learn.microsoft.com/en-us/credentials/support/retired-certification-exams)
- [Microsoft — fim do suporte ao Windows 10](https://support.microsoft.com/kb/5056949) · [Windows 10 ESU](https://www.microsoft.com/en-GB/windows/extended-security-updates)
- [GLPI 12 — novidades](https://www.glpi-project.org/en/glpi-12/) · [GLPI 12.0.2 e 11.0.13](https://www.glpi-project.org/en/glpi-12-0-2-and-11-0-13-are-available/) · [Releases no GitHub](https://github.com/glpi-project/glpi/releases)
- [Cisco Packet Tracer — Networking Academy](https://www.cisco.com/web/learning/netacad/course_catalog/PacketTracer.html)

**Contexto setorial**

- [Brasscom — Relatório Perspectivas do Mercado de Trabalho (2026, PDF)](https://brasscom.org.br/wp-content/uploads/2026/07/Relatorio-Pespectivas-do-Mercado-de-Trabalho-Apresentacao-v9.pdf)
- [IT Forum — 33 mil novas vagas CLT até 2026](https://itforum.com.br/?p=9627207)
- [Fundação Telefônica Vivo — Prospecção de vagas de entrada TIC (PDF)](https://www.fundacaotelefonicavivo.org.br/wp-content/uploads/pdfs/Prospeccao_de_vagas_de_entrada_TIC.pdf)
