import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/home.page';
test.describe('home | requisitos 04',()=>{
  // Abrir Home; confirmar g1; abrir Agenda. Resultado esperado: 14→15 confirmados, estado confirmado e mesma contagem na Agenda.
  test("CT-HOM-001 | Confirmação de presença e sincronização com Agenda",async({page})=>{
    const h=new HomePage(page); await h.open("");
    await h.confirmed(14); await h.gameAct('checkin'); await h.confirmed(15); await expect(h.game('g1')).toContainText('Presença confirmada'); await h.nav('Agenda'); await h.confirmed(15);
  });
  // Confirmar g1; abrir detalhes; solicitar cancelamento; confirmar. Resultado esperado: Contagem retorna a 14 e botão Confirmar presença reaparece.
  test("CT-HOM-002 | Cancelamento confirmado",async({page})=>{
    const h=new HomePage(page); await h.open("");
    await h.gameAct('checkin'); await h.cancel(); await h.confirmed(14); await expect(h.game('g1').getByRole('button',{name:'Confirmar presença'})).toBeVisible();
  });
  // Confirmar g1; iniciar cancelamento; clicar Voltar. Resultado esperado: Presença mantida em 15.
  test("CT-HOM-003 | Desistir do cancelamento",async({page})=>{
    const h=new HomePage(page); await h.open("");
    await h.gameAct('checkin'); await h.gameAct('game-details'); await h.dialogAct('cancel-game'); await h.dialogAct('close'); await h.confirmed(15);
  });
  // Clicar no título do card; conferir modal e lista. Resultado esperado: 14 linhas de jogadores, nomes e avatares; modal claro.
  test("CT-HOM-004 | Lista de presença por clique no card",async({page})=>{
    const h=new HomePage(page); await h.open("");
    await h.game().getByRole('heading',{name:'Confraria Monstra'}).click(); await expect(h.dialog).toBeVisible(); await expect(h.body.locator('[data-roster-block="confirmed"] .roster-row')).toHaveCount(14); await expect(h.body.locator('.roster-avatar')).toHaveCount(14); await expect(h.dialog).toHaveCSS('background-color','rgb(255, 255, 255)');
  });
  // Confirmar g1; abrir lista; fechar; cancelar; abrir lista. Resultado esperado: 15 linhas e Você; depois 14 e sem Você.
  test("CT-HOM-005 | Lista de presença após confirmar e cancelar",async({page})=>{
    const h=new HomePage(page); await h.open("");
    await h.gameAct('checkin'); await h.roster(); await expect(h.body.locator('[data-roster-block="confirmed"] .roster-row')).toHaveCount(15); await expect(h.body.locator('[data-roster-block="confirmed"] .roster-you')).toHaveText('Você'); await h.close(); await h.cancel(); await h.roster(); await expect(h.body.locator('[data-roster-block="confirmed"] .roster-row')).toHaveCount(14); await expect(h.body.locator('[data-roster-block="confirmed"] .roster-you')).toHaveCount(0);
  });
  // Abrir segundo card. Resultado esperado: Aviso de abertura e ausência de botão de confirmar.
  test("CT-HOM-006 | Check-in fechado",async({page})=>{
    const h=new HomePage(page); await h.open("");
    await expect(h.game('g2')).toContainText('Check-in fechado'); await expect(h.game('g2')).toContainText('Check-in abre em'); await expect(h.game('g2').locator('[data-action="checkin"]')).toHaveCount(0);
  });
  // Selecionar cenário full; entrar na fila; consultar lista; sair da fila. Resultado esperado: 18 vagas ocupadas; fila posição 1; Você não consta na lista; após saída, lotada.
  test("CT-HOM-007 | Fila de espera sem ocupar vaga",async({page})=>{
    const h=new HomePage(page); await h.open("");
    await h.scenario('full'); await h.confirmed(18); await h.gameAct('queue'); await expect(h.game()).toContainText('Posição 1'); await h.roster(); await expect(h.body.locator('[data-roster-block="confirmed"] .roster-row')).toHaveCount(18); await expect(h.body.locator('[data-roster-block="confirmed"] .roster-you')).toHaveCount(0); await h.close(); await h.cancel(); await expect(h.game()).toContainText('Lotada'); await h.confirmed(18);
  });
  // Selecionar new; acessar Agenda. Resultado esperado: Estado vazio, busca disponível e nenhuma pelada agendada.
  test("CT-HOM-008 | Novo usuário sem convite",async({page})=>{
    const h=new HomePage(page); await h.open("");
    await h.scenario('new'); await expect(h.content).toContainText('Você ainda não participa de nenhum grupo'); await h.nav('Agenda'); await expect(h.content).toContainText('Nenhuma pelada agendada');
  });
  // Selecionar invited; conhecer grupo; aceitar. Resultado esperado: Convite desaparece, pelada pendente com 14 confirmados.
  test("CT-HOM-009 | Convite aceito sem check-in automático",async({page})=>{
    const h=new HomePage(page); await h.open("");
    await h.scenario('invited'); await h.act('invite-details'); await expect(h.body).toContainText('não confirma presença'); await h.dialogAct('invite-accept'); await expect(h.content.locator('.invite-card')).toHaveCount(0); await h.confirmed(14); await expect(h.game()).toContainText('Pendente');
  });
  // Selecionar invited; recusar e confirmar. Resultado esperado: Convite não aparece; estado sem grupo permanece.
  test("CT-HOM-010 | Recusa de convite",async({page})=>{
    const h=new HomePage(page); await h.open("");
    await h.scenario('invited'); await h.act('invite-reject'); await h.dialogAct('invite-reject-confirm'); await expect(h.content.locator('.invite-card')).toHaveCount(0); await expect(h.content).toContainText('Você ainda não participa de nenhum grupo');
  });
  // Selecionar invited; abrir sino; ver convite. Resultado esperado: Notificação de Confraria Monstra; ponto de notificação apagado; detalhes acessíveis.
  test("CT-HOM-011 | Notificações de convite",async({page})=>{
    const h=new HomePage(page); await h.open("");
    await h.scenario('invited'); await expect(h.field('notification-dot')).toBeVisible(); await page.getByRole('button',{name:'Notificações',exact:true}).click(); await expect(h.body).toContainText('Você recebeu um convite'); await expect(h.field('notification-dot')).toBeHidden(); await h.dialogAct('invite-details'); await expect(h.field('dialog-title')).toHaveText('Conheça o grupo');
  });
  // Abrir Admin; escolher segundo grupo; voltar Jogador. Resultado esperado: Menu Admin distinto; painel mostra Resenha; Perfil volta no modo Jogador.
  test("CT-HOM-012 | Alternância de perfil e grupo administrado",async({page})=>{
    const h=new HomePage(page); await h.open("");
    await h.mode('Admin'); await expect(h.content).toContainText('Painel administrativo'); await expect(page.locator('nav:visible [data-tab="Perfil"]')).toHaveCount(0); await h.field('group').selectOption('1'); await expect(h.content.getByRole('heading',{name:'Resenha de Domingo',exact:true})).toBeVisible(); await h.mode('Jogador'); await expect(page.locator('nav:visible [data-tab="Perfil"]')).toBeVisible();
  });
  // Selecionar player. Resultado esperado: Alternância Admin oculta e menu Grupos visível.
  test("CT-HOM-013 | Jogador sem permissões administrativas",async({page})=>{
    const h=new HomePage(page); await h.open("");
    await h.scenario('player'); await expect(h.field('tabs')).toBeHidden(); await expect(page.locator('nav:visible [data-tab="Grupos"]')).toBeVisible();
  });
  // Selecionar pending; consultar ambos os detalhes. Resultado esperado: Em análise e Pagamento pendente; sem confirmar presença.
  test("CT-HOM-014 | Candidatura e pagamento pendentes",async({page})=>{
    const h=new HomePage(page); await h.open("");
    await h.scenario('pending'); await expect(h.game()).toContainText('Em análise'); await h.gameAct('game-details'); await expect(h.body).toContainText('Aguarde a análise'); await h.close(); await expect(h.game('g2')).toContainText('Pagamento pendente'); await h.gameAct('game-details','g2'); await expect(h.body).toContainText('Pagamento da diária pendente');
  });
  // Conferir largura da Home; abrir lista; conferir largura e conteúdo. Resultado esperado: Sem rolagem horizontal do documento; lista e fechamento visíveis.
  test("CT-HOM-015 | Responsividade Home e modal",async({page})=>{
    const h=new HomePage(page); await h.open("");
    await h.widthOK(); await h.roster(); await h.widthOK(); await expect(h.body.locator('[data-roster-block="confirmed"] .roster-list').first()).toBeVisible(); await expect(h.dialog.locator('.close')).toBeVisible();
  });
});
