# Referências visuais aprovadas

Referências aprovadas são versionadas juntamente com APPROVED.json. O manifesto identifica a revisão, commit, execução, artefato, quantidade e SHA256 da lista ordenada de hashes dos arquivos (formato sha256sum, caminhos relativos aos quatro projetos). A comparação verifica o manifesto e a presença e integridade de todos os arquivos. Nunca atualiza referências.

A primeira promoção foi autorizada após revisão visual assistida; ver ../visual/review-002.md. O workflow visual-approval-001.yml executa uma única promoção estritamente vinculada à origem e ao hash revisados, depois compara sem escrever imagens. O workflow não deve ser reutilizado para futuras atualizações.

Em caso de alteração intencional, gerar candidatas separadas, revisar diferenças e versionar imagens e manifesto juntos mediante aprovação expressa. Não contornar falhas substituindo referências. Comparar no mesmo ambiente Ubuntu 24.04, Playwright 1.56.1.
