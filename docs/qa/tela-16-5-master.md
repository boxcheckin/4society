# Tela 16.5 — Operações e QA (incremento demonstrativo)

Escopo fornecido pelo responsável em 24/12/2026; documentação das 24 regras individualizadas ainda não recuperada. Não se declara cobertura integral.

| Caso original | Cobertura parcial | Teste |
|---|---|---|
| QA-AUD-047 | Gate fictício e versão; SHA real pendente | CT-MAS-027 |
| QA-AUD-048 | Flag e manutenção isoladas; reprocessamento pendente | CT-MAS-028 |
| QA-AUD-049 | Backup/restauração fictícios e rollback incompatível negado | CT-MAS-029 |
| QA-AUD-067 | Manutenção isolada e escrita bloqueada | CT-MAS-028 |
| QA-AUD-068 | Logs mascarados; política de retenção ainda pendente | CT-MAS-030 |
| QA-AUD-069 | Exportação restrita; filtros por suíte e versão pendentes | CT-MAS-030 |
| QA-AUD-070 | Pipeline fictício autorizado e smoke simulado | CT-MAS-027/030 |

CT-MAS-031 valida confirmação e justificativa. CA-MAS-006 inclui auditorias e capturas. CI e homologação visual pendentes. Nenhuma baseline alterada. Nenhuma integração, autenticação ou operação real. Produção fictícia somente leitura. Pendências da Tela 15 preservadas.

## Correção após pipeline #141
CT-MAS-030 precisava reabrir Operações e QA após a troca de perfil, que retorna intencionalmente à visão geral. Controles ocultos passam a ser limpos e exportação desabilitada. Registrados CT-MAS-027–031 e CA-MAS-006 na política obrigatória, sem remoção de casos, retries, alteração do verificador ou baselines. CI pendente.

## Layout desktop-first
Proposta visual aprovada pelo responsável: conteúdo claro, menu escuro, cards compactos, responsividade mobile. Identidade verde existente mantida. CT-MAS-032 e CA-MAS-007 acrescentados à política obrigatória; capturas de todos os módulos para revisão humana. Baselines anteriores intactas; não se declara homologação visual até conferência dos novos artefatos. Nenhuma alteração nas regras de negócio ou operações reais.

## Pipeline #143
Acessibilidade e smoke aprovados; funcional reprovado em CT-MAS-003 (texto de escopo ficou oculto nos quatro projetos) e CT-MAS-024 (timeout de clique em confirmação no Firefox; causa ainda não determinada). Texto de escopo restaurado no módulo, sem alterar testes. CV-AGE-009 desktop-chromium: aprovação expressa de diferença de 138 pixels; promoção restrita ao PNG original do artefato 17785108913, com SHA-256 conferido e 259 referências preservadas. CI pendente.

## Correção após pipeline #144
CT-MAS-003 falhou nos quatro projetos por duplicidade do texto: o escopo genérico oculto continuava populado. Ao abrir Operações e QA, a lista de escopo genérico é agora esvaziada e o texto permanece visível no painel específico. O teste mantém a verificação de visibilidade e passa a exigir unicidade. CT-MAS-024 passou no #144; causa do timeout anterior permanece indeterminada. A nova regressão parte de abab5a6, que contém a baseline aprovada. Nenhuma alteração adicional nas referências visuais ou critérios de qualidade. CI pendente.
