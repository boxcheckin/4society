# 4Society — Automação E2E (piloto)

Branch isolada a partir do protótipo publicado em gh-pages, commit 4b5494de.
Não publicar esta branch como GitHub Pages. main/develop e o protótipo público
permanecem separados. Os testes rodam contra o HTML local da revisão em teste,
não contra uma URL de produção. Nenhum teste usa conta ou dados reais.

## Instalação local (Node.js 22)

    npm install
    npx playwright install

No Linux, se faltarem bibliotecas de sistema: npx playwright install --with-deps.

## Comandos

    npm test                 # todos os projetos e cenários
    npm run test:smoke       # smoke no Chromium desktop
    npm run test:login       # Login em todos os projetos
    npm run test:cadastro    # Cadastro em todos os projetos
    npm run test:mobile      # iPhone/WebKit e Android/Chromium
    npm run test:headed      # Chromium visível
    npm run test:ui          # interface Playwright
    npm run test:report      # abrir relatório HTML

Para gravar ações, execute npm run serve em um terminal e npm run test:record
em outro. Use dados fictícios. A gravação é ponto de partida para um teste;
adicione verificações explícitas.

## Escopo

35 casos únicos: 11 Login, 21 Cadastro, 3 smoke de navegação/responsividade;
4 projetos = 140 execuções planejadas. Os testes sociais, login, cadastro e
recuperação validam fluxos simulados, não autenticação real. A data de referência
é congelada para validar a regra de 18 anos de modo determinístico. Cada teste
possui contexto de navegador independente; sem retries para ocultar falhas.
Relatório HTML, JUnit, screenshots, vídeo e trace nas falhas.

Requisitos de origem: documentos 02 (Login) e 03 (Cadastro) no Drive.
IDs CT-LOG, CT-CAD e CT-NAV nos títulos. Page Objects em e2e/pages,
dados em e2e/fixtures. Testes por função/nome acessível e IDs estáveis existentes.

## Próximos passos

Validar primeira execução do workflow, completar cobertura de Login/Cadastro,
automatizar Home/Perfil/Grupos, definir baseline visual por navegador e ajustar
fluxo para testar antes de publicar. Bloqueio de deploy ainda não implementado.
WebKit emulado não equivale a um iPhone físico. A homologação humana continua.

CI: push na branch feature/automacao-e2e. Relatórios na aba Actions, Artifacts.
A execução manual via workflow_dispatch depende de o workflow existir na branch
padrão; nesta fase prefira o push da branch de teste.

## Expansão de regressão

60 novos cenários Home, Perfil e Grupos, mantendo o piloto de 35. Catálogo em e2e/catalog-regressao.json. O resultado deve ser confirmado pelo workflow; não confundir testes escritos com aprovados. P-004 ainda não implementada.

## Regressão visual (etapa 05.2)

51 cenários independentes, 204 capturas em quatro projetos. Separada dos 95 casos funcionais. `npm run test:visual:candidates` gera imagens candidatas sem tocar nas referências aprovadas. `npm run test:visual` compara somente com baselines completas e aprovadas; falha se faltarem referências. Ver e2e/visual-baselines/README.md. O workflow visual identifica explicitamente o modo de captura inicial, não é aprovação visual nem proteção de publicação nesta fase. `npm run test:visual:report` abre o relatório. Relógio fixo, fontes carregadas, animações e cursor desativados, toast oculto; demais elementos permanecem visíveis. Capturas de tela completa, exceto modais (viewport). Tolerância de cor 0.2, zero pixels divergentes acima do limiar. Reavaliar falsos positivos com evidência antes de mudar limites. Acessibilidade e medidas de toque terão verificações próprias; screenshot não comprova esses requisitos.

## Acessibilidade (etapa 05.3)

`npm run test:a11y` executa 51 auditorias axe em estados de tela + 8 testes complementares de teclado, foco, alvos principais de 44×44 px e reflow a 320px: 236 verificações previstas em quatro ambientes. `npm run test:a11y:report` abre o relatório, incluindo JSON completo e itens de revisão manual. Ver e2e/accessibility/README.md. Não confundir aprovação automatizada com conformidade WCAG integral; gate de publicação ainda não ativado.

## Quality Gate (etapa 05.4)

Pipeline unificado: 820 execuções obrigatórias no mesmo SHA; falhas, skips, ausências e divergências bloqueiam o pacote e o deploy. Política e ativação administrativa: `e2e/quality/README.md`. A branch de feature nunca publica. A migração do GitHub Pages para o fluxo protegido exige configuração e autorização antes de ativar a release.

## Smoke Test pré e pós-deploy

40 testes no pacote estático servido em /4society/ antes do Quality Gate, e 40 no endereço público após deploy autorizado. Verifica também marcador de commit e bytes dos HTML; nunca usa dados reais. Total previsto: 880 verificações antes da publicação, 920 com pós-deploy. Consulte `e2e/smoke/README.md` para ampliar cobertura.
