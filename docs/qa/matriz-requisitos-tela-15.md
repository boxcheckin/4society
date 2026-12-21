# Tela 15 — Matriz aprovada (20/12/2026)

Base: cdb1c8adf4b9da2377b5cbdce1c1d59c333723b8. Protótipo HTML/JS local; sem cobrança real. Modelo de coins descartado. Regras 36 e 37 confirmadas pelo responsável em 20/12/2026; demais aprovadas. Aprovação da regra não implica homologação da implementação.

| ID | Etapa | Regra | Decisão |
|---|---|---|---|
| RN15-01 | 15.1 | Plano Free gratuito. | Aprovada |
| RN15-02 | 15.1 | Free consulta peladas; confirmação externa exige plano ou avulsa. | Aprovada |
| RN15-03 | 15.1 | Plano de 5 participações externas por ciclo. | Aprovada |
| RN15-04 | 15.1 | Plano 5: R$ 14,90 mensais. | Aprovada |
| RN15-05 | 15.1 | Plano de 10 participações externas por ciclo. | Aprovada |
| RN15-06 | 15.1 | Plano 10: R$ 24,90 mensais. | Aprovada |
| RN15-07 | 15.1 | Contratação de participações avulsas. | Aprovada |
| RN15-08 | 15.1 | Preço avulso configurável, sem valor comercial definitivo sem autorização. | Aprovada |
| RN15-09 | 15.1 | PIX ou cartão, simulados. | Aprovada |
| RN15-10 | 15.1 | Não utilizar coins. | Aprovada |
| RN15-11 | 15.2 | Ciclo iniciado na contratação. | Aprovada |
| RN15-12 | 15.2 | Renovação automática. | Aprovada |
| RN15-13 | 15.2 | Permitir desativar renovação automática. | Aprovada |
| RN15-14 | 15.2 | Upgrade imediato. | Aprovada |
| RN15-15 | 15.2 | Cobrança proporcional no upgrade. | Aprovada |
| RN15-16 | 15.2 | Downgrade na próxima renovação. | Aprovada |
| RN15-17 | 15.2 | Cancelamento mantém benefícios até fim do período pago. | Aprovada |
| RN15-18 | 15.2 | Tolerância configurável. | Aprovada |
| RN15-19 | 15.2 | Suspensão preserva dados e histórico. | Aprovada |
| RN15-20 | 15.2 | Notificações e histórico de cobranças. | Aprovada |
| RN15-21 | 15.3 | Saldo mensal não acumula. | Aprovada |
| RN15-22 | 15.3 | Validade configurável dos lotes. | Aprovada |
| RN15-23 | 15.3 | Reserva de saldo na aprovação externa. | Aprovada |
| RN15-24 | 15.3 | Consumo definitivo na confirmação. | Aprovada |
| RN15-25 | 15.3 | Recusa não consome saldo. | Aprovada |
| RN15-26 | 15.3 | Restituição conforme regras e prazo de desistência. | Aprovada |
| RN15-27 | 15.3 | No Show não restitui, salvo exceção autorizada e auditada. | Aprovada |
| RN15-28 | 15.3 | Histórico de aquisição, reserva, consumo, devolução, concessão e vencimento. | Aprovada |
| RN15-29 | 15.3 | Proteção contra consumo duplicado. | Aprovada |
| RN15-30 | 15.3 | Vencimento mais próximo primeiro; empate pela aquisição mais antiga; sem vencimento por último. | Aprovada em 20/12/2026 |
| RN15-31 | 15.4 | Até 50 jogadores: R$ 49,90/mês. | Aprovada |
| RN15-32 | 15.4 | 51 a 100: R$ 69,90/mês. | Aprovada |
| RN15-33 | 15.4 | 101 a 200: R$ 99,90/mês. | Aprovada |
| RN15-34 | 15.4 | Acima de 200: personalizado. | Aprovada |
| RN15-35 | 15.4 | Experiência gratuita de 15 dias. | Aprovada |
| RN15-36 | 15.4 | Preservar jogadores atuais e históricos; bloquear novas inclusões ao atingir ou exceder o limite contratado, inclusive na confirmação e em fluxos alternativos; liberar após adequação ou redução legítima. Operações esportivas permanecem disponíveis. | Aprovada em 20/12/2026; implementação pendente |
| RN15-37 | 15.4 | Após vencimento e fim da tolerância, permitir consultas e conclusão consistente de peladas já em andamento; bloquear novas operações e novos inícios; regularização restaura acesso; isolamento por grupo. | Aprovada em 20/12/2026; implementação pendente |
| RN15-38 | 15.5 | Cupom percentual. | Aprovada |
| RN15-39 | 15.5 | Cupom de valor fixo. | Aprovada |
| RN15-40 | 15.5 | Cupom de mensalidade gratuita. | Aprovada |
| RN15-41 | 15.5 | Cupom de experiência estendida. | Aprovada |
| RN15-42 | 15.5 | Cupom de participações extras. | Aprovada |
| RN15-43 | 15.5 | Cupom de preço promocional. | Aprovada |
| RN15-44 | 15.5 | Cupons não acumuláveis por padrão. | Aprovada |
| RN15-45 | 15.5 | Preço normal e término da promoção antes da contratação. | Aprovada |
| RN15-46 | 15.5 | Validar elegibilidade, público, plano, validade e duração. | Aprovada |
| RN15-47 | 15.5 | Indicação opcional sem coins. | Aprovada |
| RN15-48 | 15.5 | Proteção contra fraude, autoindicação e reutilização indevida. | Aprovada |
| RN15-49 | 15.6 | Reembolsos e contestações restringem somente benefícios afetados, preservando dados e históricos. | Aprovada |
| RN15-50 | 15.6 | Mudanças futuras de preço com notificação prévia, respeitando contratos vigentes. | Aprovada |

## Integrações e limites

- 15.1: acesso via Perfil, estado, seleção, resumo e confirmação explícita, persistência; pagamentos da plataforma separados das diárias dos grupos.
- 15.2: gestão de ciclos e cobrança; 15.3: integrar Agenda, Explorar e Candidaturas, permitir simultâneas conforme disponibilidade e conflito, reserva distinta de consumo.
- 15.4: assinatura independente por grupo; acesso autorizado. 15.5: promoções e indicação; 15.6: auditoria e segurança.
- Mobile-first, cinco itens na navegação inferior, alvos de 44 px, componentes existentes, subabas conforme necessário.
- Quality Gate: quatro projetos, sem retries, skips nem mudança de tolerância; referências anteriores preservadas. CT-PLA-001 em diante.
- Cruzar QA-AUD-038–043 e 050–058 conforme aplicabilidade.


## Decisões complementares da etapa 15.3 — 20/12/2026

RN15-30 confirmada pelo usuário: vencimento mais próximo; empate pela aquisição mais antiga; lotes sem vencimento por último. Quando um lote reservado vence, realocar automaticamente para outro lote válido nessa ordem. Sem saldo válido, preservar candidatura aprovada e bloquear confirmação até regularização. Ambas as decisões foram confirmadas explicitamente na conversa.

## Andamento — 21/12/2026

Tela 15.3 homologada pelo usuário com o pipeline 50812293458 aprovado no commit 298f730. Iniciada a parte aprovada da Tela 15.4 (RN15-31 a RN15-35). RN15-36 e RN15-37 foram posteriormente aprovadas pelo responsável; implementação e homologação ainda pendentes.
