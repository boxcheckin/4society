# Cruzamento QA-AUD — 15/12/2026

Base: ecaa2fdea45ab856ce9a288ca3aa5a84ce1adf4a; pipeline anterior 49528028286. Protótipo estático sem API real. Casos novos aguardam CI. Matrizes originais preservadas.

| QA-AUD | Cobertura ou bloqueio |
|---|---|
| 001 | CT-CAD-003/004/010: interface. |
| 002–003 | CT-CAD-011/012/019, CT-LOG-005/008: simulação; verificação/recuperação real pendentes. |
| 004 | CT-HOM-009/012/013: simulação. |
| 005 | CT-PER-007/009/010/013 + CT-AUD-001: confirmação conjunta e cancelamento. |
| 006–008 | CT-GRP-016/017, CT-AGE-023/025/027/055; convidante em linha inferior na interface atual. |
| 009 | Backend transacional pendente. |
| 010–011 | Buscar é prévia; filtros e localização pendentes. |
| 012 | CT-AGE-011/017/018/044 + CT-AUD-002: reserva simulada; aprovação externa e saldo real pendentes. |
| 013 | CT-AGE-033/054: alerta e cancelamento; conflito ainda permite prosseguir, não cobre bloqueio requerido. |
| 014–015 | Avaliação completa, prazo e agregação não implementados. |
| 016 | CT-AGE-022/043: controles UI; autorização real e exportação pendentes. |
| 017 | CT-AGE-050 + CT-AUD-005: snapshot e proteção de fila; modelos completos pendentes. |
| 018 | Recorrência não implementada; CT-AGE-047 cobre alteração isolada. |
| 019 | CT-AGE-042/043 + CT-AUD-004: validade, ciência e isolamento simulados. |
| 020 | CT-GRP-022/023/024: estados simulados; pausa/encerramento administrativo pendentes. |
| 021–030 | Times, partidas, rodízio, offline, foto e sincronização não implementados; 026 também depende de decisão. |
| 031–033 | CT-GRP-011/012: filtros e posição; temporadas e autorização real pendentes. |
| 034 | Rateio não implementado. |
| 035 | CT-AGE-049 + CT-AUD-003: devolução, limite e auditoria simulados; idempotência real pendente. |
| 036–037 | CT-AGE-048/051, CT-GRP-015: restrição/privacidade simuladas; exportação real pendente. |
| 038–043 | Assinaturas, lotes, cobrança, cupom e concorrência não implementados; 040 também depende de decisão. |
| 044–049 | Área Master real não implementada; CT-LOG-009 cobre entrada separada. |
| 050 | CT-AUD-006: campos nativos da Agenda, não componente QuantityStepper completo. |
| 051 | CT-AGE-016/CT-PER-020/CT-GRP-025 e quatro projetos; não substitui iPhone físico. |
| 052–058 | Assinaturas/cupom/indicação/contestação/saldo não implementados; CT-AGE-020/021 cobre cancelamento/ausência da Agenda. |
| 059–070 | Master não implementada; CT-AGE-045 e CT-PER-017 são apenas simulações de exclusão/denúncia. |

CT-AUD-001 a 006 incluídos na política obrigatória, sem skips ou alteração de tolerância visual.


## 20/12/2026 — Tela 15.1

RN15-01–10: CT-PLA-001–011 + CT-PER-019; CA-PLA-001–002. QA-AUD-038/039/050/051/058: cobertura parcial da contratação local, quantidade, navegação, acessibilidade e barreira Free já existente na fixture da Tela 08. A integração transacional com o saldo da candidatura real do protótipo fica para 15.3 (não confundir com a fixture de jogadores da Tela 08). QA-AUD-040–043 e 052–057 continuam pendentes segundo seu escopo.

Preço avulso: sem valor inicial. Configuração exclusivamente para QA via localStorage, chave `4society.qa.plans.avulsa.priceCents`, inteiro positivo em centavos. Não é autorização comercial; Área Master deverá fornecer o controle autorizado. Teste usa 123 centavos fictícios. Ciclo/renovação exibidos como previsão inicial; gestão e alterações de planos serão feitas em 15.2. Persistência isolada por cenário fictício, sem backend. Nenhuma referência visual anterior foi substituída. Novas capturas nos anexos de acessibilidade aguardam revisão; não são baseline homologado.


## 20/12/2026 — Tela 15.2

A base da 15.1 foi aprovada no pipeline 50640907095: 1.032 funcionais, 260 visuais, 352 de acessibilidade e 48 smoke. RN15-11–20: CT-PLA-012–025 e CA-PLA-003–004, obrigatórios na política. Detalhes, decisões de simulação, migração e limitações em `docs/qa/tela-15-2-ciclos.md`. Os testes desta etapa aguardam o novo CI.


### Precisão do vínculo QA-AUD

As menções anteriores a QA-AUD-038–039 como cobertura de contratação/ciclo não encerram esses casos. A matriz original exige convites, liberação de reservas e consumo por lote, ainda dependentes da 15.3. A 15.2 cobre parcialmente QA-AUD-040 (upgrade/downgrade com uso), sem encerrar reservas e capacidade. QA-AUD-041 fica na 15.4; 042 e 058 dependem da 15.3; 043 depende de cupons/concorrência. QA-AUD-050–051 recebem verificações da quantidade e mobile.
