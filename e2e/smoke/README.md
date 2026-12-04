# Smoke Test 4Society — pré e pós-deploy

## Escopo e segurança
10 casos CT-SMK-001..010 × 4 ambientes existentes = 40 execuções em cada etapa. A lista está em e2e/quality/policy.json. Testes reutilizam os Page Objects e dados fictícios existentes. Cada teste tem contexto isolado. Rede do navegador restrita ao endereço e arquivos do protótipo, apenas GET/HEAD, sem service worker, sem APIs de negócio, pagamentos, autenticação real ou dados reais. Se o projeto deixar de ser um protótipo estático, revisar a política antes de automatizar fluxos de produção; usar ambiente/conta de teste dedicada e operações seguras.

| Caso | Cobertura |
| --- | --- |
| CT-SMK-001 | HTTP 200, SHA e bytes dos quatro HTML/portal, links internos, navegação do portal |
| CT-SMK-002 | Login simulado |
| CT-SMK-003 | Cadastro simulado em três etapas |
| CT-SMK-004 | Check-in e sincronização Agenda |
| CT-SMK-005 | Lista de presença e cancelamento |
| CT-SMK-006 | Fila de espera |
| CT-SMK-007 | Perfil e edição simulada |
| CT-SMK-008 | Grupos e cinco abas |
| CT-SMK-009 | Alternância Jogador/ADM |
| CT-SMK-010 | Acesso direto, responsividade e modal |
Todos os casos monitoram erros JavaScript, falhas de rede, HTTP >=400 e requisições fora da política.

## Pipeline
1. Smoke preview roda junto às regressões no push de feature, PR e release. Empacotador comum monta arquivos públicos exatos do SHA com approved-commit.txt dentro do site; servidor de preview usa /4society/, reproduzindo o caminho do Pages. Page Objects usam URLs relativas, compatíveis com a regressão local na raiz.
2. Quality Gate exige sucesso das quatro suítes, incluindo 40 Smoke preview. Verificador JSON exige todos os IDs/ambientes, zero skips, retries ou falhas. 840 verificações anteriores + 40 = 880 pré-deploy. Pacote criado pelo mesmo empacotador e SHA.
3. Só release autorizada pode publicar; aprovação humana e regras atuais mantidas. Após deploy bem-sucedido, Smoke published acessa https://boxcheckin.github.io/4society/ sem servidor local. Verifica marcador e bytes exatos dos quatro HTML, inclusive URL raiz, por GET sem redirecionamento, comparando diretamente com checkout. Até 12 tentativas de propagação com intervalo de 10s; testes de navegador não têm retry. Confere bytes novamente após os testes. 40 pós-deploy, total previsto 920 verificações em uma publicação completa.
4. Falha pré-deploy bloqueia gate/merge/pacote/deploy. Falha pós-deploy deixa execução reprovada, evidências e aviso; o site já terá sido publicado, portanto não há garantia de rollback e não se tenta rollback automático. Investigar e corrigir por nova release protegida; usuários podem permanecer expostos ao defeito até correção. Notificação GitHub Actions conforme preferências do responsável.

## Execução
npm run test:smoke:preview (checkout Git, navegador instalado); npm run test:smoke:published (apenas checkout do SHA já publicado, após primeiro deploy com marcador). npm run test:smoke:report. Evidências HTML/JSON/JUnit, traces, vídeos e screenshots em smoke-{preview,published}-{report,results} por 14 dias. Para ampliar: registrar novos casos na política, adicionar cenários independentes e atualizar allowlist/empacotador e verificação de bytes ao incluir arquivos públicos. Manter URLs relativas e não reduzir critérios para passar.
