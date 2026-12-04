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
