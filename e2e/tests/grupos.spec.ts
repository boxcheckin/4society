import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/home.page';
test.describe('grupos | requisitos 05',()=>{
  // Abrir Meus grupos. Resultado esperado: Dois cards, proprietário e administrador, número de jogadores.
  test("CT-GRP-001 | Listagem, papéis e dados dos grupos",async({page})=>{
    const h=new HomePage(page); await h.open("#grupos");
    await expect(h.content.locator('.group-list-card')).toHaveCount(2); await expect(h.content).toContainText('Proprietário e jogador'); await expect(h.content).toContainText('Administrador e jogador'); await expect(h.content).toContainText('28 jogadores'); await expect(h.content).toContainText('32 jogadores');
  });
  // Favoritar segundo grupo; conferir ordem; desfavoritar. Resultado esperado: Favorito primeiro; ordem padrão recuperada.
  test("CT-GRP-002 | Favoritar e desfavoritar",async({page})=>{
    const h=new HomePage(page); await h.open("#grupos");
    await h.act('g-favorite','[data-group="1"]'); await expect(h.content.locator('.group-card-open').first()).toContainText('Resenha de Domingo'); await expect(h.action('g-favorite','[data-group="1"]')).toHaveAttribute('aria-pressed','true'); await h.act('g-favorite','[data-group="1"]'); await expect(h.content.locator('.group-card-open').first()).toContainText('Confraria Monstra');
  });
  // Mover segundo grupo para cima. Resultado esperado: Resenha em primeiro; mover acima do limite desabilitado.
  test("CT-GRP-003 | Ordenação manual",async({page})=>{
    const h=new HomePage(page); await h.open("#grupos");
    await h.act('g-move','[data-group="1"][data-dir="-1"]'); await expect(h.content.locator('.group-card-open').first()).toContainText('Resenha de Domingo'); await expect(h.action('g-move','[data-group="1"][data-dir="-1"]')).toBeDisabled();
  });
  // Abrir Confraria; navegar Resumo, Jogadores, Agenda, Ranking, Avisos; voltar. Resultado esperado: Cada aba exibe seu conteúdo e retorna a dois cards.
  test("CT-GRP-004 | Navegação nas cinco abas e retorno",async({page})=>{
    const h=new HomePage(page); await h.open("#grupos");
    await h.group(); for(const [tab,title] of [['Resumo','Sobre o grupo'],['Jogadores','Jogadores do grupo'],['Agenda','Histórico de peladas'],['Ranking','Ranking esportivo'],['Avisos','Avisos do grupo']]){await h.groupTab(tab);await expect(h.content.getByRole('heading',{name:title,exact:true})).toBeVisible();} await h.act('g-back'); await expect(h.content.locator('.group-list-card')).toHaveCount(2);
  });
  // Abrir Confraria; consultar regras; fechar. Resultado esperado: Modal com regras visível e fechamento correto.
  test("CT-GRP-005 | Regras do grupo",async({page})=>{
    const h=new HomePage(page); await h.open("#grupos");
    await h.group(); await h.act('g-rules'); await expect(h.body.locator('.group-rule-list li')).toHaveCount(4); await h.close();
  });
  // Abrir Confraria; verificar card de desempenho. Resultado esperado: Quatro peladas e dados individuais disponíveis.
  test("CT-GRP-006 | Desempenho individual do grupo",async({page})=>{
    const h=new HomePage(page); await h.open("#grupos");
    await h.group(); const stats=h.content.locator('section.card').filter({has: page.getByRole('heading',{name:'Meu desempenho no grupo'})}); await expect(stats).toContainText('Peladas'); await expect(stats.locator('.metric').first().locator('b')).toHaveText('4');
  });
  // Abrir Jogadores; buscar Juninho; buscar nome inexistente. Resultado esperado: 28 integrantes; um resultado para Juninho; estado vazio para busca sem resultado.
  test("CT-GRP-007 | Busca de jogadores",async({page})=>{
    const h=new HomePage(page); await h.open("#grupos");
    await h.group(); await h.groupTab('Jogadores'); await expect(h.content.locator('.group-member')).toHaveCount(28); await h.field('g-search').fill('Juninho'); await expect(h.content.locator('.group-member')).toHaveCount(1); await h.field('g-search').fill('zzz_inexistente'); await expect(h.content).toContainText('Nenhum jogador encontrado');
  });
  // Abrir Jogadores; selecionar jogador de índice 1. Resultado esperado: Perfil autorizado e estatísticas ocultadas pela preferência; sem contato.
  test("CT-GRP-008 | Perfil de outro jogador e privacidade",async({page})=>{
    const h=new HomePage(page); await h.open("#grupos");
    await h.group(); await h.groupTab('Jogadores'); await h.act('g-member','[data-member="1"]'); await expect(h.field('dialog-title')).toHaveText('Perfil do jogador'); await expect(h.body).toContainText('Estatísticas não exibidas'); await expect(h.body).not.toContainText('example.invalid');
  });
  // Abrir Agenda do grupo; confirmar; abrir Home; cancelar; voltar grupo. Resultado esperado: 15 na Home após confirmar; 14 no grupo após cancelar.
  test("CT-GRP-009 | Check-in e cancelamento sincronizados com Home",async({page})=>{
    const h=new HomePage(page); await h.open("#grupos");
    await h.group(); await h.groupTab('Agenda'); await h.gameAct('checkin'); await h.nav('Início'); await h.confirmed(15); await h.cancel(); await h.group(); await h.groupTab('Agenda'); await h.confirmed(14);
  });
  // Abrir Agenda da Confraria; consultar lista. Resultado esperado: Modal com 14 jogadores confirmados.
  test("CT-GRP-010 | Lista de presença no grupo",async({page})=>{
    const h=new HomePage(page); await h.open("#grupos");
    await h.group(); await h.groupTab('Agenda'); await h.roster(); await expect(h.body.locator('[data-roster-block="confirmed"] .roster-row')).toHaveCount(14);
  });
  // Comparar seletores de categoria nos dois grupos. Resultado esperado: Confraria possui quatro categorias e Resenha duas.
  test("CT-GRP-011 | Ranking configurável por grupo",async({page})=>{
    const h=new HomePage(page); await h.open("#grupos");
    await h.group(); await h.groupTab('Ranking'); await expect(h.field('g-rank').locator('option')).toHaveCount(10); await expect(h.field('g-legacy-rank').locator('option')).toHaveCount(4); await h.group(1); await h.groupTab('Ranking'); await expect(h.field('g-rank').locator('option')).toHaveCount(8); await expect(h.field('g-legacy-rank').locator('option')).toHaveCount(2);
  });
  // Selecionar fotos e histórico geral na Confraria. Resultado esperado: Ranking com 13 linhas e valor próprio de quatro fotos.
  test("CT-GRP-012 | Filtros de ranking e valor próprio",async({page})=>{
    const h=new HomePage(page); await h.open("#grupos");
    await h.group(); await h.groupTab('Ranking'); await h.content.getByText('Histórico demonstrativo anterior',{exact:true}).click(); await h.field('g-legacy-rank').selectOption('photos'); await h.content.getByText('Histórico demonstrativo anterior',{exact:true}).click(); await h.field('g-cycle').selectOption('all'); await expect(h.content.locator('.group-rank-row')).toHaveCount(13); await expect(h.content.locator('.group-rank-row.is-me')).toContainText('4 fotos');
  });
  // Abrir Avisos; marcar primeiro aviso Ciente; voltar Resumo. Resultado esperado: Status Ciente nas duas telas e botão de ciência removido.
  test("CT-GRP-013 | Ciência de aviso sincronizada",async({page})=>{
    const h=new HomePage(page); await h.open("#grupos");
    await h.group(); await h.groupTab('Avisos'); await h.act('g-ack','[data-notice="n1"]'); await expect(h.content.locator('.group-notice').first().locator('.status')).toHaveText('Ciente'); await h.groupTab('Resumo'); await expect(h.content.locator('.group-notice .status')).toHaveText('Ciente'); await expect(h.action('g-ack')).toHaveCount(0);
  });
  // Silenciar no Resumo; verificar aviso essencial; reativar. Resultado esperado: Botão muda de estado; aviso essencial permanece.
  test("CT-GRP-014 | Silenciar e reativar notificações",async({page})=>{
    const h=new HomePage(page); await h.open("#grupos");
    await h.group(); await h.act('g-mute'); await expect(h.action('g-mute')).toContainText('Reativar'); await expect(h.content.locator('.group-notice')).toBeVisible(); await h.act('g-mute'); await expect(h.action('g-mute')).toContainText('Silenciar');
  });
  // Abrir mensalidade e situação financeira. Resultado esperado: Modal informa modelo financeiro ainda indefinido.
  test("CT-GRP-015 | Financeiro reservado",async({page})=>{
    const h=new HomePage(page); await h.open("#grupos");
    await h.group(); await h.act('g-finance'); await expect(h.body).toContainText('modelo financeiro ainda será definido');
  });
  // Sair da Resenha; confirmar; abrir Perfil; consultar histórico da Resenha. Resultado esperado: Grupo anterior sem acesso interno; histórico preservado.
  test("CT-GRP-016 | Saída e preservação do histórico",async({page})=>{
    const h=new HomePage(page); await h.open("#grupos");
    await h.group(1); await h.act('g-leave'); await h.dialogAct('g-leave-confirm'); await expect(h.content.locator('.group-list-card')).toHaveCount(1); await expect(h.content).toContainText('Grupos anteriores'); await h.nav('Perfil'); await h.field('pf-group').selectOption('Resenha de Domingo'); await h.profile('history'); await expect(h.content.locator('.profile-history article')).toHaveCount(3);
  });
  // Sair da Resenha; solicitar retorno. Resultado esperado: Solicitação pendente sem restaurar vínculo.
  test("CT-GRP-017 | Retorno depende de aprovação",async({page})=>{
    const h=new HomePage(page); await h.open("#grupos");
    await h.group(1); await h.act('g-leave'); await h.dialogAct('g-leave-confirm'); await h.act('g-request-return'); await expect(h.content).toContainText('Aguardando aprovação do administrador'); await expect(h.content.locator('.group-list-card')).toHaveCount(1);
  });
  // Tentar sair da Confraria como proprietário. Resultado esperado: Modal de transferência pendente; grupo permanece.
  test("CT-GRP-018 | Proprietário não pode abandonar grupo nesta versão",async({page})=>{
    const h=new HomePage(page); await h.open("#grupos");
    await h.group(); await h.act('g-leave'); await h.dialogAct('g-leave-confirm'); await expect(h.body).toContainText('transferência de propriedade'); await h.close(); await expect(h.content.locator('.group-title')).toContainText('Confraria Monstra');
  });
  // Selecionar new; abrir Grupos; inserir MONSTRA; aceitar. Resultado esperado: Grupo ingressado e nenhum check-in automático.
  test("CT-GRP-019 | Convite fictício válido",async({page})=>{
    const h=new HomePage(page); await h.open("#grupos");
    await h.scenario('new'); await h.nav('Grupos'); await h.act('g-invite'); await h.field('g-invite-code').fill('MONSTRA'); await h.body.getByRole('button',{name:'Consultar convite'}).click(); await h.dialogAct('invite-accept'); await expect(h.content.locator('.group-list-card')).toHaveCount(1); await h.nav('Início'); await h.confirmed(14);
  });
  // Selecionar new; abrir Grupos; inserir código errado. Resultado esperado: Erro visível, não ingressa.
  test("CT-GRP-020 | Convite inválido",async({page})=>{
    const h=new HomePage(page); await h.open("#grupos");
    await h.scenario('new'); await h.nav('Grupos'); await h.act('g-invite'); await h.field('g-invite-code').fill('INVALIDO'); await h.body.getByRole('button',{name:'Consultar convite'}).click(); await expect(h.body.locator('.form-error')).toContainText('Convite inválido');
  });
  // Buscar grupos; solicitar entrada; cancelar solicitação. Resultado esperado: Status pendente sem ingresso; depois solicitação removida.
  test("CT-GRP-021 | Solicitar entrada e cancelar",async({page})=>{
    const h=new HomePage(page); await h.open("#grupos");
    await h.act('g-discover'); await h.dialogAct('g-request-new'); await expect(h.content).toContainText('Aguardando aprovação do administrador'); await expect(h.content.locator('.group-list-card')).toHaveCount(2); await h.act('g-withdraw'); await expect(h.content.getByRole('heading',{name:'Solicitações de entrada'})).toHaveCount(0);
  });
  // Selecionar suspended; abrir Confraria. Resultado esperado: Status suspenso, novos check-ins indisponíveis.
  test("CT-GRP-022 | Suspensão bloqueia check-in",async({page})=>{
    const h=new HomePage(page); await h.open("#grupos");
    await h.scenario('suspended'); await h.group(); await expect(h.content.locator('.group-title')).toContainText('Suspenso'); await expect(h.content).toContainText('Novos check-ins'); await expect(h.content.locator('[data-action="checkin"]')).toHaveCount(0);
  });
  // Selecionar inactive; abrir Confraria. Resultado esperado: Status inativo; sem nova participação.
  test("CT-GRP-023 | Inatividade bloqueia check-in",async({page})=>{
    const h=new HomePage(page); await h.open("#grupos");
    await h.scenario('inactive'); await h.group(); await expect(h.content.locator('.group-title')).toContainText('Inativo'); await expect(h.content.locator('[data-action="checkin"]')).toHaveCount(0);
  });
  // Selecionar ended; abrir Confraria. Resultado esperado: Encerrado, histórico e desempenho disponíveis, sem check-in.
  test("CT-GRP-024 | Grupo encerrado preserva desempenho",async({page})=>{
    const h=new HomePage(page); await h.open("#grupos");
    await h.scenario('ended'); await h.group(); await expect(h.content).toContainText('Este grupo foi encerrado'); await expect(h.content.getByRole('heading',{name:'Meu desempenho no grupo'})).toBeVisible(); await expect(h.content.locator('[data-action="checkin"]')).toHaveCount(0);
  });
  // Abrir Grupos; abrir Confraria; abrir Jogadores. Resultado esperado: Sem overflow horizontal do documento.
  test("CT-GRP-025 | Responsividade da lista e das abas",async({page})=>{
    const h=new HomePage(page); await h.open("#grupos");
    await h.widthOK(); await h.group(); await h.widthOK(); await h.groupTab('Jogadores'); await h.widthOK();
  });
});
