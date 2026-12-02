# Homologação visual inicial — 02/12/2026
- Fonte: execução 46907911453, commit e3710d5a5c52f3693585dc94730dd8ba6852eee0, artefato visual-candidates 15617214216.
- 204 PNGs presentes, 51 por ambiente. Revisão visual em pranchas dos seis módulos nos quatro ambientes; ampliação do caso rejeitado.
- CV-GRP-012 (quatro ambientes): REPROVADO. O botão Solicitar retorno, com width:100% dentro de uma linha flex, reduz a área de texto e sobrepõe o nome/status do grupo anterior. Não promover como baseline.
- Demais 200 capturas: revisão preliminar sem outro defeito bloqueante identificado nas pranchas. Ainda não versionadas como referências aprovadas; a nova geração deve ser verificada antes da promoção.
- Barra de navegação fixa pode aparecer no meio de capturas fullPage, pois está ancorada à viewport; não confundir esse efeito com sobreposição permanente em uso normal. Avaliação de rolagem, contraste e acessibilidade permanece separada. iPhone/Android são emulados.
- Correção isolada: grid de três colunas desktop, duas colunas em telas até 480px com botão abaixo em largura total; sem mudança funcional. Reforço do CV-GRP-012 com geometria do texto/botão, área de toque e ausência de overflow.
- Nova captura e regressão completas pendentes. Sem APPROVED.json, sem promoção automática, sem alteração nas branches de publicação.
