# Rastreabilidade — correções da auditoria Telas 01–06

Base: relatório de 04/12/2026 no Drive (https://docs.google.com/document/d/15INVTp2T9owworVhKU0-d7aWoPA9USRgPFn172__zbI/edit). Escopo: protótipo navegável, não produção. Estado "codificado" não significa homologado. Execução final exigida; referências visuais preservadas. 

| Lacuna | Correção no mockup | Evidência planejada | Limites |
|---|---|---|---|
| AUD-01 | Home/Agenda/Grupos compartilham ações e lista unificada | CT-AGE-031, CT-HOM-001..005, CT-GRP-009/010 | Cards compactos e detalhados ainda são layouts distintos. |
| AUD-02 | Cancelar após fechar e bloquear após início | CT-AGE-032 | Relógio simulado. |
| AUD-03 | Aviso de conflito em check-in direto | CT-AGE-033 | Promoção automática preserva regra aprovada; não exige novo aceite. |
| AUD-04 | Recusar oferta e liberar ao próximo | CT-AGE-037/039 | Terceiros e prazos simulados. |
| AUD-05 | Desabilitar fila/convidados, proteger inscrições | CT-AGE-034/046, CT-AGE-028 | Controle ADM de QA. |
| AUD-06 | Respeitar fila antes de confirmação direta | CT-AGE-035 | Concorrência real futura. |
| AUD-07 | Histórico compartilhado | CT-AGE-040/021 | Estatísticas de partidas não inventadas. |
| AUD-08 | Status/filtros | CT-AGE-036 | Estados demonstrativos. |
| AUD-09 | Saída executa cancelamento antes de perder vínculo | CT-GRP saída existentes; inspeção gLeave/agCancelSelf | Efeitos financeiros e histórico de obrigações precisam ledger definitivo; proprietário continua fora do escopo. |
| AUD-10 | Chave por evento, guardas, lembretes enviados uma vez | CT-AGE-052; inspeção agNotify | Idempotência transacional/persistente futura. |
| AUD-11 | Frequência por grupo e snapshot | CT-AGE-041/050 | Classificação ilustrativa, não ranking calculado; importação e critérios no ADM futuro. |
| AUD-12 | Candidatura e participação externa simuladas | CT-AGE-044/054 | Busca/candidatura definitiva nas Telas 07/08. |
| AUD-13 | Pesquisa em mapas com local fictício | CT-AGE-038 | Sem endereço de quadra verificado ou API. |
| AUD-14 | Nome/avatar do próprio jogador atualizado ao abrir lista | inspeção agRoster/rosterAvatar | Outros perfis são dados fictícios; não há sincronização de contas reais. |
| AUD-15 | Preferências/silenciamento mantêm histórico e sinalizam não lido | inspeção agNotify/gHandle; CT-GRP-014 | Push real futuro. |
| AUD-16 | Convite ADM inclusive convidados de fixture, ingresso sem duplicar vaga | CT-AGE-029/030 | Código e ingresso simulados, link seguro/verificação/identidade no backend. |
| AUD-17 | Navegação login/cadastro/Home, social fictício, transferir dados sem senha | CT-LOG-012, CT-CAD-031 | sessionStorage temporário; via servidor estático. |
| AUD-18 | Código fictício para exclusão | CT-AGE-045 | Nenhuma conta ou dado real excluído. |

## Complementos por requisito
- RN 119–140: quadro, publicação ADM, fixar/ciência, prazo padrão 30 dias editável, individual, arquivo, lembretes e alteração de local/horário (CT-AGE-042/043/047/052).
- RN 017–030 e RC03: configuração QA, capacidade e gestão de lista com motivo, categorias/diárias (CT-AGE-046/053).
- RN 079–081: reservas de terceiros e próxima oferta (CT-AGE-039).
- RN 082–099: cancelamento tardio, registro/justificativa e abono (CT-AGE-020/021/051).
- RN 100–118: preço acordado, reserva, comprovantes, pagamento manual, bloqueio do grupo e devolução simulada (CT-AGE-011/017/018/047/048/049).
- RC02: ajuste de ranking não altera prioridade da abertura (CT-AGE-050).
- RC07: horário e lembretes (CT-AGE-047/052).

## Pendências deliberadas e cobertura ainda incompleta
Não declarar as 152 regras integralmente implementadas. Permanecem: ranking de frequência real e configurável, critérios/desempates, migração Excel/CSV, recálculo cronológico e limites por grupo/categoria, pontuação sem check-in, conferência de presença da lista toda; modelos de convite/identidade com verificação e aprovação reais; validade/tempo de oferta e cobrança processados no servidor, netting de penalidade e reembolso, histórico financeiro persistente, notificação multiusuário, sincronização de perfis reais, autorização, concorrência e idempotência atômicas. A simulação de restrição por grupo usa presets; não equivale a bloqueio temporário real. Avaliações, disponibilidade compatível, geolocalização, busca, candidatura completa, ADM, Master e backend continuam nos módulos futuros. P-001/002/003 continuam em aberto; não tomar decisões por conta própria. P-004 tem requisitos já aprovados na Agenda, configuração administrativa completa futura. As diferenças visuais intencionais exigem aprovação e promoção de baselines específicas. 
