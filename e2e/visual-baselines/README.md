# Referências visuais aprovadas

Nenhuma imagem é aprovada automaticamente. O workflow inicial produz candidatas em um artefato separado.
Após revisão humana das 204 capturas, copiar somente as imagens aprovadas para os quatro diretórios de projeto neste local, preservando os nomes do catálogo.
Criar APPROVED.json contendo reviewedBy (identificação de quem aprovou) e sourceCommit (SHA completo da execução que produziu as capturas). Commitar imagens e manifesto juntos.
O comando de comparação falha se manifesto ou imagens estiverem ausentes. Nunca atualiza as referências.
Em caso de alteração intencional, gerar novas candidatas separadamente, revisar diferenças e versionar exclusivamente as referências aprovadas.
Capturas geradas em Ubuntu 24.04, Playwright 1.56.1. Comparação deve usar mesmo ambiente e fontes; não gerar referências no Windows/macOS para comparar no Linux.
