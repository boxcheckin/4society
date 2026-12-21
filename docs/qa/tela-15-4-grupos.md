# Tela 15.4 — Assinaturas independentes por grupo

Base homologada: `298f730f7211e5e33582aca366a9353513cdbb8d`, pipeline 50812293458. Implementação autorizada em 21/12/2026 na branch `qa/auditoria-requisitos-16-telas`. Sem publicação em produção. Este registro descreve a implementação; aprovação CI desta etapa ainda pendente no momento do commit.

## Escopo aprovado implementado

| Regra | Implementação |
|---|---|
| RN15-31 | Até 50 jogadores: R$ 49,90/mês |
| RN15-32 | 51 a 100: R$ 69,90/mês |
| RN15-33 | 101 a 200: R$ 99,90/mês |
| RN15-34 | Acima de 200: personalizado, sem inventar preço ou cobrança |
| RN15-35 | Experiência gratuita de 15 dias por grupo, mediante ativação explícita, sem conversão automática |
| QA-AUD-041 | Expiração sem contratação não cobra; contratação exige aceite e pagamento simulado |

Acesso: Perfil → Meu plano e assinaturas → Assinaturas dos grupos. O acesso aparece apenas para proprietários e administradores ativos autorizados. Administrador sem permissão financeira consulta; proprietário ou administrador com a permissão financeira pode contratar e gerenciar a renovação. Jogadores e colaboradores não recebem esse acesso comercial. Permissões são revalidadas dentro da transação, incluindo mudança de contexto enquanto a operação aguarda.

Cards compactos com duas colunas, controles de pelo menos 46 px, abas Planos/Gerenciar/Histórico e seletor dos grupos autorizados. A navegação inferior permanece com os cinco botões existentes. Não há novo atalho em telas homologadas fora da integração necessária no Perfil.

Cada grupo usa um registro próprio em IndexedDB `4society.groupSubscriptions/subscriptions`, chave numérica do grupo. Contratos, cobranças, experiência e histórico não usam a carteira de participações pessoal nem os lançamentos das diárias dos grupos. Transações readwrite serializam ativações e contratos, preservando dados em abort e impedindo experiência duplicada.

## Condições da prévia

- Experiência inicia na ativação explícita, uma vez por grupo. Essa ativação permite demonstrar grupos já existentes sem presumir datas comerciais antigas ou cobrar retroativamente.
- Contratação é simulada por PIX ou cartão, com grupo, faixa, valor e aceite explícitos. Contratar durante a experiência informa que o período pago começa hoje e encerra a experiência; o usuário pode aguardar os 15 dias antes de contratar.
- Renovação mensal simulada é apresentada no aceite e pode ser desautorizada. Sem autorização não há cobrança futura. Desativar mantém o período pago; datas seguem o dia original nos meses curtos. Renovações e cobranças têm chaves idempotentes e histórico por grupo.
- Contratação nova deve caber na quantidade atual de jogadores. A contagem é a mesma propriedade `groups[id].count` já usada nos cards existentes. Mudança da contagem com resumo aberto exige revisar o aceite.
- Um contrato ativo não é substituído silenciosamente por outra faixa. Alterações de faixa serão concluídas junto ao tratamento aprovado para excedentes. Preço vigente do contrato é mantido nas renovações simuladas.
- Proprietário autorizado continua podendo consultar e desativar a renovação de contrato de grupo encerrado. Não são permitidas novas contratações nesse grupo. A situação operacional do grupo permanece inalterada por essas ações comerciais.
- Persistência, permissões e pagamentos são simulações locais; autenticação e cobrança reais continuam dependentes do backend.

## Decisões ainda necessárias

RN15-36: tratamento ao ultrapassar o limite contratado. RN15-37: funcionalidades após vencimento e fim da tolerância. Continuam pendentes na matriz aprovada e foram perguntadas ao usuário. A implementação não presume autorização pelo silêncio.

A prévia mostra alertas e o estado da assinatura, sem introduzir bloqueios novos nos módulos das Telas 01–14. Isso preserva a homologação enquanto as duas políticas são definidas, e não constitui decisão comercial de manter acesso irrestrito após vencimento. Alterações de faixa durante contrato ativo e integrações de bloqueio dependentes dessas políticas não são declaradas concluídas.

## Testes

17 novos casos CT-PLA-048 a CT-PLA-064 e três de acessibilidade CA-PLA-008 a CA-PLA-010, obrigatórios nos quatro ambientes. Cobrem fronteiras, valores, personalizado, consentimento, experiência, expiração sem cobrança, renovação, permissões, isolamento, persistência, alteração de condições, abort, responsividade e contratos de grupos encerrados.

13 testes de modelo de grupos acrescidos aos 26 invariantes pessoais já aprovados. O workflow executa a checagem inicial de interface para grupos e participações antes de toda a regressão. Catálogo e política ampliados sem remover casos, atualizar referências visuais ou flexibilizar critérios.

Totais esperados após aprovação: 1.244 funcionais, 260 visuais, 384 de acessibilidade, 48 smoke e 39 testes de modelo. São metas da política até a confirmação dos relatórios desta revisão.
