# Tela 15.3 — Participações, lotes e integrações

Implementação sobre `ffdb6965a8d8317a7ec0bb03df39c2aa4e93cadb`, branch `qa/auditoria-requisitos-16-telas`. Sem publicação em produção. Validação CI pendente neste registro de implementação.

Acesso: Perfil → Meu plano e assinaturas → Saldo. Abas Planos, Saldo, Gerenciar e Cobranças; duas colunas no celular. Disponível, reservado e consumido são apresentados separadamente. Histórico consultável por lote e por movimentação, com responsável, motivo e candidatura.

## Regras implementadas

| Regra | Comportamento | Cobertura principal |
|---|---|---|
| RN15-21 | Renovação vence cota anterior; não repõe créditos usados fora do novo ciclo | CT-PLA-013, 016, 017; modelo local |
| RN15-22 | Validade por lote; avulsas exibem validade antes do aceite | CT-PLA-032, 033 |
| RN15-23/24 | Aprovar reserva uma unidade; validar comprovante confirma e consome uma vez | CT-PLA-026, 027, 041 |
| RN15-25 | Recusa não reserva nem consome | CT-PLA-029 |
| RN15-26 | Desistência anterior ao pagamento libera reserva; posterior exige análise, motivo e prazo | CT-PLA-030, 037, 038 |
| RN15-27 | No Show preserva consumo; exceção exige ADM, justificativa e autorização explícita | CT-PLA-039 |
| RN15-28 | Aquisição, reserva, consumo, devolução, concessão e vencimento auditados | CT-PLA-026 a 045; modelo local |
| RN15-29 | Chaves únicas, estados, invariantes e bloqueio entre abas | CT-PLA-027, 041, 042 |
| RN15-30 | Ordem aprovada: vencimento, aquisição, sem vencimento por último | CT-PLA-031, 032 |

Decisões explicitamente confirmadas pelo usuário em 20/12/2026: ordem RN15-30 e realocação de reserva vencida. Se não existir outro lote válido, a candidatura permanece aprovada, com vaga preservada conforme seu prazo e confirmação bloqueada. A aquisição posterior permite realocação automática.

## Integrações e persistência

- Explorar aceita candidatura sem consumir saldo; Free pode candidatar, mas a aprovação externa exige saldo válido. Candidaturas pendentes simultâneas são permitidas. Aprovação e confirmação validam conflito e disponibilidade.
- Agenda usa a mesma candidatura persistida. Estados de aprovação, pagamento, confirmação, desistência e No Show refletem o registro da carteira.
- Candidaturas administrativas exigem responsável autorizado do grupo correto. A carteira do candidato é movimentada, nunca a do ADM. Participações internas não usam saldo da plataforma. Ingresso no grupo libera reserva externa ainda não consumida.
- Diária ilustrativa de R$ 25,00 continua no fluxo de demonstração dos grupos. Devolução financeira e devolução de participação são decisões distintas. Nenhum pagamento ou reembolso real é processado.
- Cancelamento de pelada pelo responsável, com motivo, concilia as carteiras afetadas em uma escrita; não gera reembolso monetário automático.
- Registro canônico IndexedDB `4society.participations/state/root` reúne carteiras e candidaturas, com revisão e invariantes. `4society.qa.plans.v1.ledger` mantém a réplica local para leitura e migração. Cada lote mantém quantidade = disponível + reservado + consumido + vencido. Web Locks serializa mutações entre abas; sem suporte, operações são recusadas.
- Leitura produz projeção sem escrita concorrente. Reconciliação persistida sob o mesmo bloqueio. Dados antigos por cenário são migrados preservando saldo, contratos e históricos; os registros antigos são mantidos. Dados inválidos e falhas de armazenamento bloqueiam escrita.
- Cenários QA representam pessoas distintas. Crie candidatura em `new` e analise em `admin`. As cinco candidaturas antigas de demonstração continuam isoladas para preservar a homologação e seus testes; as candidaturas criadas nesta etapa usam a carteira pessoal real da prévia.

## Configuração e limites do protótipo

Não foi definido novo preço comercial ou prazo comercial arbitrário. `4society.qa.participations.config.<cenário>` aceita `singleDays` e `refundDays` (1–3650 dias) e `cancelHours` (0–8760 horas). São parâmetros de QA; administração comercial será feita na Área Master. Sem validade avulsa configurada, lote não vence. Sem prazo de desistência configurado, análise manual do ADM. Valores inválidos são ignorados. Alteração da validade com checkout aberto exige nova revisão.

Restituição de consumo em lote vencido exige validade futura explícita ou `refundDays` configurado. Restaura uma única unidade em lote de devolução e referencia o lote original; não ressuscita todo o lote vencido. Concessões só entram pelo adaptador da plataforma com identificação, justificativa e chave idempotente; não existe botão para jogador ou ADM do grupo conceder saldo. Cupons e Área Master pertencem às próximas etapas.

Controle de acesso e atomicidade são simulações locais. Autorização de servidor, transações de banco e autenticidade dos eventos da plataforma deverão ser implementadas no backend; localStorage não constitui fronteira de segurança entre contas reais.

## Validação

26 testes de invariantes em `e2e/participacoes-model.test.mjs`, obrigatórios no workflow funcional antes do Playwright. 22 novos cenários `CT-PLA-026` a `CT-PLA-047` nos quatro ambientes; três cenários de acessibilidade `CA-PLA-005` a `CA-PLA-007`, com imagens anexadas ao relatório. Catálogo e política ampliados sem remover casos, alterar tolerâncias ou atualizar referências visuais anteriores.

Totais esperados após aprovação: 1.176 funcionais, 260 visuais, 372 de acessibilidade e 48 smoke, mais os 26 testes locais de invariantes. Até a confirmação das ferramentas, estes totais representam a política esperada, não resultado aprovado.

Cobertura complementar: QA-AUD-038 (vínculo adquirido), 039 (ordem e duplicidade), 040 (upgrade/downgrade pessoais com reserva), 042 (devolução de lote vencido), 050/051 (quantidade e reflow), 054 e 058. QA-AUD-040 permanece parcial quanto à capacidade de grupos; 041, cupons de 043/052/053, contestação 055, preço futuro 056 e indicação 057 pertencem às próximas etapas. Eventos reais de pagamento continuam dependentes de backend.

O workflow verifica primeiro os 22 casos novos em Chromium desktop, interrompendo cedo em falhas; só então executa toda a política funcional nos quatro ambientes. Nenhum caso é dispensado no relatório obrigatório. Avisos lidos usam marcador separado da carteira para resposta imediata sem escrever saldo fora do bloqueio transacional.

## Correção de concorrência WebKit — 21/12/2026

O run 50674690238 aprovou 1.167 funcionais e reprovou CT-PLA-041 no iPhone WebKit: duas abas retornaram aprovação para a última unidade. Visual, acessibilidade e Smoke passaram; a etapa permaneceu bloqueada.

Cada mutação agora lê o registro compartilhado em transação readwrite de IndexedDB sob Web Locks. A transação grava o estado completo e só retorna sucesso após o commit. Leituras antigas da réplica local não entram no cálculo de uma nova movimentação. Falha/abort restaura a réplica anterior; IndexedDB indisponível bloqueia escrita. A contratação só fecha o modal após a confirmação da transação. O adaptador síncrono plWrite dos cenários antigos encaminha sua alteração ao mesmo coordenador, preservando as suítes anteriores.

CT-PLA-046 força réplica antiga e CT-PLA-047 provoca abort da gravação. O workflow executa CT-PLA-041/046/047 no iPhone em três execuções independentes antes da regressão completa. São verificações adicionais; a política final mantém todas as execuções obrigatórias nos quatro ambientes, sem retries.

A identidade e a autorização do grupo são revalidadas dentro da transação, incluindo troca de perfil/grupo enquanto a operação aguarda. Dois testes de invariantes exercitam essas mudanças de contexto sem autorizar movimentação.

A reconciliação também atualiza a tela quando apenas a réplica local foi removida ou ficou antiga, mesmo sem alterar o registro canônico. CT-PLA-045 verifica recuperação automática da assinatura visível sem outra interação.

## Homologação — 21/12/2026

Homologação autorizada pelo usuário após o commit `298f730f7211e5e33582aca366a9353513cdbb8d` e o pipeline https://github.com/boxcheckin/4society/actions/runs/50812293458: 1.176 funcionais, 260 visuais, 372 acessibilidade, 48 smoke, 26 invariantes e Quality Gate aprovados. A tentativa de acessibilidade foi repetida por HTTP 403 na preparação APT, antes de executar testes; a nova preparação e todos os casos passaram. Nenhuma publicação em produção.
