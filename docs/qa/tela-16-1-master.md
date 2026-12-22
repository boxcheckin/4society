# Tela 16.1 — Área Master

## Escopo de entrega

Protótipo **demonstrativo**, separado das áreas Jogador e ADM, em `master.html`, acessível pelo fluxo Master de `login.html`. Dados exclusivamente fictícios; não há autenticação, API, banco, integração GitHub, envio de comunicações nem conexão com produção. A seleção de perfil apenas demonstra a futura matriz de acesso; não é um mecanismo de segurança.

- Visão geral com indicadores por período e região e exportação CSV fictícia.
- Navegação adaptável ao perfil escolhido, com escopo de cada módulo. Os seis nomes de perfis e as nove categorias do painel são organização provisória para revisão, não aprovação de uma matriz definitiva.
- Ações administrativas reais não disponibilizadas. A integração futura deverá impor autorização no servidor; jamais confiar na seleção local.
- Layout responsivo, controles com 44 px mínimos.
- CT-MAS-001–006: login e saída, filtros, navegação, seleção de perfil, exportação, responsividade. CA-MAS-001–002: auditoria axe e capturas para revisão. Quatro projetos Playwright; 24 execuções funcionais e 8 de acessibilidade adicionais previstas.

## Rastreabilidade

| Requisito | Cobertura da 16.1 |
| --- | --- |
| QA-AUD-044 | Ambiente demonstrativo explícito; autenticação, MFA, última conta Super Master e autorização real pendentes. |
| QA-AUD-045 | Navegação de auditoria; mascaramento, registro imutável e autorização real pendentes. |
| QA-AUD-059/060 | Escopo de convites, recuperação e suspensão; fluxo operacional ainda pendente. |
| QA-AUD-069 | Filtros e regra demonstrativa de exportação; autorização real e persistência pendentes. |
| QA-AUD-046–049, 061–068, 070 | Mantidos nas matrizes; implementação operacional em etapas posteriores. |

## Pendências preservadas — Tela 15 e regressão anterior

- QA-AUD-052 e 053: elegibilidade, acumulação e tipos de cupons.
- QA-AUD-055: contestação de pagamentos.
- QA-AUD-056: preços futuros e vigência.
- QA-AUD-057: prevenção de fraude em indicações e benefícios.
- QA-AUD-054 e 058: registros da matriz ainda indicam validação CI pendente; reconciliação com as últimas evidências necessária.
- Pipeline 119: CV-AGE-008 Firefox e CV-AGE-009 Chromium, regressões visuais pendentes de revisão. Não alterar baselines nem flexibilizar critérios nesta etapa.

## Homologação

Somente na branch `qa/auditoria-requisitos-16-telas`. Não publicar produção nem homologar integralmente antes da aprovação do quality gate e revisão visual humana das capturas Master. Evidências novas de acessibilidade são candidatas à revisão, não baselines visuais aprovadas.
