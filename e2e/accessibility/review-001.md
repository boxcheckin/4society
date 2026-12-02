# Diagnóstico de acessibilidade — rodada 001
02/12/2026 | Execução 46924544194 | commit 6e0c30788b7d2dfeae43ae0b8c71ce099fa8877f
236 execuções: 228 aprovadas, 8 reprovadas, zero não executadas; 57/59 por ambiente. Todos os 32 testes complementares passaram.
CV-GRP-006 (4 falhas): span .roster-avatar sem papel válido com aria-label (1 nó por ambiente).
CV-HOM-008 (4 falhas): 14 avatares e 14 ícones .roster-check com aria-label proibido em span genérico; ul .roster-list rolável sem foco por teclado. Impacto serious, axe-core.
Causa compartilhada: rosterAvatar reutilizado em lista e perfil de integrante. Correção: avatares ilustrativos decorativos ocultos da árvore acessível, pois nome do jogador está imediatamente ao lado; ícone de confirmação recebe role=img com rótulo preservado; lista mantém semântica explícita de lista e tabindex=0, com contorno visível somente no foco por teclado. Não altera layout em repouso, conteúdo ou lógica de negócio.
CA-KBD-003 reforçado sem aumentar quantidade de casos: semântica da lista, nomes dos ícones, avatares decorativos, foco via Tab, foco visível, rolagem PageDown, confinamento do foco e Escape com retorno ao acionador.
Reexecutar 380 funcionais, 204 comparações visuais e 236 de acessibilidade. Não modificar referências nem excluir regras axe. Resultado da correção ainda pendente.
Pendências de revisão humana: itens incomplete de contraste e ARIA, leitores de tela reais e demais requisitos não automatizáveis. Aprovação automatizada não equivale a certificação WCAG.
Relatório: https://github.com/boxcheckin/4society/actions/runs/46924544194

## Retentativa de disparo
Em consulta posterior de 02/12/2026, o commit de correção dd19c9397eb13a34d1fe2a5f292b6d3e2925c75c já constava na branch, porém nenhuma execução vinculada a ele estava visível pela API do Actions. Os três workflows mantêm gatilho push para feature/automacao-e2e. Este commit exclusivamente documental tenta gerar um novo evento de push, preservando código, testes e referências visuais. Causa da ausência de execução ainda não comprovada; validar as três suítes no novo SHA.
