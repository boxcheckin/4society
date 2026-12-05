# Tela 06 — Agenda e Check-in V1

Requisitos aprovados: 140 RN + 12 RC, documento https://docs.google.com/document/d/1HvfKtqYkuDj6noRce9CHdWDkjPX9_g87mTPvJZbqIHI/edit

Mockup estático integrado em home.html#agenda. Sem alteração de referências visuais existentes. Lista, calendário, filtros, histórico, check-in convencional/prioritário, fila, reserva com prazo, vagas de goleiro, pagamento/comprovante simulados, cancelamento, notificações e avisos de grupo. Seletor QA dentro da Agenda para simular aberturas, desistência, expiração, comprovantes e presença. A data demonstrativa é dezembro/2026, não relógio de produção. Dados em memória; recarregar ou trocar cenário geral reinicia a simulação. A Home e as telas de grupos utilizam os mesmos objetos de peladas; ao visitar a Agenda, os cards enriquecidos passam a ser exibidos nas outras telas. Os cenários originais continuam disponíveis.

Fase de validação do mockup: 22 novos casos CT-AGE-001..022 × 4 ambientes. Não publicar nem promover referências novas antes da revisão visual humana. Escopo ainda parcial: tela administrativa completa, configuração/importação de ranking, critério de desempate parametrizável, histórico financeiro e penalidades persistentes, convidado/avulso real, mapas, lembretes/validade de avisos e concorrência real são futuras etapas. As operações administrativas aqui são controles de simulação QA, não a gestão definitiva. Nenhum upload, Pix, geolocalização ou push real. Não declarar 152 requisitos implementados. A automação antiga deve continuar passando; catálogo visual com novas referências será ampliado após revisão do mockup. Acessibilidade: 8 novos estados CA-AGE-001..008 (32 verificações), com screenshots candidatos anexados aos relatórios de auditoria; não são baselines homologadas. Smoke: CT-SMK-011/012 (8 verificações adicionais por etapa). O pacote offline pode ser baixado do artefato prototype-approved gerado após o Quality Gate e aberto em index.html. O relatório a11y contém imagens para revisão em quatro ambientes.

Abra o portal ou home.html#agenda. Em Minha agenda, abra “Simular regras e ações do ADM · QA” e selecione o cenário. Prioritário sem acesso: entrar na fila e simular abertura geral. Lotada com confirmação: entrar na fila, simular desistência, aceitar ou expirar. Goleiros: escolher categoria no check-in. Pagamento: reservar, enviar comprovante fictício, aprovar/rejeitar via controles. Teste sincronização visitando Home e Meus grupos depois das ações. Use apenas dados fictícios.

## Ajuste V1.1

Modal da Agenda com LINHA, ESPERA GRUPO e ESPERA CONVIDADO na mesma rolagem, posições numeradas por fila, destaque de Você, resumo e vagas reservadas separadas. Quando há goleiros exclusivos, subdividir cada bloco por categoria. Filas sem limite artificial de 5/2. Casos CT-AGE-023/024 e CA-AGE-009.

## Ajuste V1.2

Após a abertura geral, ocultar ESPERA GRUPO e seu contador quando não restarem membros na fila; manter se ainda houver membros aguardando, inclusive por categoria. O bloco de convidados continua visível. CT-AGE-025/026.

## Ajuste V1.3 — etapas de abertura

O cenário de prioridade agora contém convidados aguardando. Na abertura geral, promover apenas membros; convidados permanecem em espera mesmo com vaga livre ou desistência até a abertura própria (dia seguinte neste exemplo; horário configurado pelo ADM). Na abertura de convidados, promover automaticamente pela ordem, respeitando capacidade e prioridade de membros ainda em espera. CT-AGE-027.

## Ajuste V1.4 — indicação de amigos

Membro ativo indica convidado sem cadastro pelo nome e categoria (se habilitada), respeitando limite fictício de 2 por membro e pelada. Lista registra indicador, preserva vínculo ao promover e permite remover os próprios convidados na janela aberta. ADM autorizado pode gerar convite individual de cadastro e ingresso, simulado com código fictício e aceite. O ingresso não duplica nem altera a posição/vaga já obtida. Na implementação real: convite seguro, expiração, verificação de contato e aceite; vinculação do registro avulso à conta existente ou nova; deduplicação por identidade verificada, não apenas nome. Nenhum envio real, cobrança ou cadastro real. CT-AGE-028..030.

## V1.5 — primeira correção da auditoria

AUD-01/02/03/04/05/06/08/10/13/14/16: ações legadas Home/Grupos usam o mesmo estado e modal da Agenda; cancelamento antes do início mesmo após fechamento; alerta de conflito em check-in direto; recusa de oferta; fila e convidados desabilitáveis via cenário; respeitar fila existente; filtros e fase/lotação; chave de evento por operação, silenciamento demonstrativo sem apagar histórico; mapa de pesquisa ilustrativo; nome/foto atual do jogador nas listas e IDs nos convidados de teste. RC06: saída aplica cancelamento antes de remover vínculo. CT-AGE-031..038. Limites: reservas de terceiros com prazo ainda precisam de controle de aceite/expiração, histórico e auditoria compartilhados e novos cenários negativos; notificações de conflitos em promoção automática não alteram regra de promoção aprovada. As referências visuais antigas da lista devem apresentar diferenças intencionais; não atualizar automaticamente antes de revisão humana.

## V1.6 — histórico, frequência e ofertas

Registro de resultado/cancelamento em Agenda, Perfil e Grupos, sem inventar gols ou partidas. Consulta de frequência disponível em ranking do grupo nos cenários prioritários; classificação inicial/snapshot ilustrativos. Reserva de terceiro com aceite/expiração simulados. CT-AGE-039..041. Não promover referências visuais sem aprovação.

## V1.7 — quadro de avisos

Aproveita Avisos do grupo com publicação ADM, fixação, CIENTE, consulta demonstrativa de ciência do perfil, validade 7/15/30/45/60/90/personalizada/sem validade, arquivo, relógio fictício e acesso pela central. Preferências/silenciamento simulados preservam histórico. CT-AGE-042/043. Sem push real ou painel multiusuário de ciência. Referências visuais devem ser revisadas antes da promoção.

## V1.8 — jornada e candidaturas

Navegação integrada Login/Cadastro/Home, social com dados fictícios, transferência temporária por sessionStorage sem senha/foto, revalidação final de cadastro, cenário externo (sem acesso ao grupo), exclusão com código fictício. CT-AGE-044/045, CT-CAD-031, CT-LOG-012. Dados de cadastro podem não atravessar arquivos locais dependendo do navegador; teste via servidor estático. Não há autenticação, exclusão real, envio de convite ou candidatura real.

## V1.9 — controles de regras e horários

Configuração QA: capacidade protegida, categorias, filas, limite de convidados, diárias, prazos simulados, forma de pagamento, bloqueio por grupo, horário/local, observações, lembretes, motivo e histórico administrativo; preço acordado preservado; pagamento manual, devolução parcial/integral simuladas. CT-AGE-046..049. Ainda não há agendamento real, cobrança ou persistência. Configuração administrativa definitiva, políticas de ranking e eventuais decisões abertas ficam para módulos correspondentes. Referências visuais preservadas. Corrigidos os pontos funcionais observados em CT-AGE-032 e CT-HOM-014.

## V1.10 — exceções complementares

Oferta de terceiros respeita pré-pagamento; reservas são contabilizadas e convidados reservados contam no limite; abono e cobrança demonstrativos configuráveis; ajuste de frequência com motivo preserva snapshot; teste negativo de autorização de convite usa convidado de verdade no cenário. CT-AGE-050/051 e reforço CT-AGE-030. Percentual parcial inicial de 50% é exemplo editável, não nova regra comercial. Ainda não há cálculo de saldo real, ledger persistente ou ranking importado.

## V1.11 — administração demonstrativa

Validade padrão do grupo, relatório de ciência com demais membros fictícios, convidado que aceita ingresso refletido na lista de integrantes sem modificar sua vaga, disparo simulado e idempotente de lembretes, inclusão/remoção manual de membro com motivo e proteção de fila/capacidade. CT-AGE-052/053. Sem notificações reais ou vínculo persistente; contadores de integrantes permanecem fixtures no mockup. Ajustes visuais exigem revisão.

## V1.12 — fechamento de rastreabilidade do pacote

Candidatura e participação externa confirmada/cancelável; validade personalizada inicial; proteção de presença única; correção do identificador de convidado por pelada. Matriz AUD-01..18 em AUDITORIA.md. CT-AGE-054. As lacunas do protótipo foram endereçadas em graus diferentes, não todas as regras de produção. Executar regressão final e validar visual antes de release.
