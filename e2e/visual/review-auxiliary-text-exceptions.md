# Exceções de renderização visual — homologação V1.12

**Aprovação do responsável em 05/12/2026:** "exato a diferença está nas informações q usamos pra gente, altera nada no teste, podemos pular essas partes, ler apenas botões".

Evidências revisadas: relatório comparativo das cinco divergências apresentado ao responsável, artefatos 15937794841, 15938163818, 15938144278 e 15939141636. Os textos auxiliares não fazem parte do produto final. Exceção restrita a seis combinações cenário/navegador:
- desktop-chromium, CV-AGE-004, CV-AGE-007, CV-AGE-010, CV-AGE-011 e CV-AGE-012: retângulo x29 y991 largura82 altura42, rodapé lateral de protótipo atrás do modal, viewport 1920×1080.
- android-chromium, CV-PER-003: retângulos x31 y1367 largura194 altura13 (glifos do seletor interno), x152 y1416 largura175 altura12 (texto informativo do painel de simulação), captura integral 412×1541.

A comparação normaliza exclusivamente esses retângulos em memória usando pixels da referência já homologada. Confere dimensões, contenção nos elementos esperados e ausência de sobreposição com outros controles. Confere via DOM os textos auxiliares, valor do seletor e botão Reiniciar simulação. Não muda DOM, não altera PNGs de referência, não altera tolerância (threshold 0,2, maxDiffPixels 0), não usa retry, não pula cenários. Demais regiões e casos permanecem obrigatórios; 260 referências originais intactas. Captura sem normalização anexada quando a comparação falhar. Candidatas continuam sendo capturadas sem normalização. A cobertura funcional e de acessibilidade permanece integral. Exceção aplicável somente ao protótipo; remover ao retirar o painel de simulação e homologar as referências do produto integrado.

O experimento compositor anterior não resolveu o problema; não foram adotadas flags de renderização. O experimento de pintura serial foi inconclusivo por erro de instalação de dependências; não é considerado aprovação. A validação desta implementação depende do Quality Gate de feature, PR e release.

## Complemento — 05/12/2026
CV-AGE-011 desktop-chromium: 138 pixels divergentes na região do rodapé já delimitada, execução 47535673266. Inclusão expressamente autorizada pelo responsável: “Autorizo! Tudo q for apenas de rodape e coisas q vamos ajustar depois, pode passar!”. Preservar controles e conteúdo de negócio; não aplicar exceções genéricas a regiões não verificadas. Nenhuma referência ou tolerância alterada.


## Complemento — 20/12/2026: CV-AGE-006 desktop Chromium

Na execução [50665025559](https://github.com/boxcheckin/4society/actions/runs/50665025559), a comparação indicou 138 pixels acima do threshold na captura do pagamento da diária. A análise dos PNGs expected/actual encontrou 801 pixels brutos diferentes, todos no mesmo retângulo já autorizado do rodapé auxiliar: x29 y991 largura82 altura42, viewport 1920×1080. Fora desse retângulo, os arquivos são pixel a pixel idênticos.

Aplicada a autorização já registrada do responsável: “Tudo q for apenas de rodape e coisas q vamos ajustar depois, pode passar!”. Incluído somente o nome exato `CV-AGE-006-pagamento.png` na lista desktop existente. Reutilizados os mesmos controles de texto, geometria, dimensões e não sobreposição com botões. Nenhuma região de negócio foi excluída; a Agenda e o modal de pagamento não foram alterados. PNGs e manifesto homologados, threshold 0,2 e maxDiffPixels 0 permanecem intactos. Os PNGs sem normalização estão no artefato visual-results da execução citada.
