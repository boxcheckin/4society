import { test, expect } from '@playwright/test';

test.describe('Tela 16.1 | Master demonstrativo', () => {
  test('CT-MAS-001 | entrada separada a partir do login', async ({page}) => {
    await page.goto('./login.html#master');
    await page.getByRole('button', {name:'Simular acesso Master'}).click();
    await expect(page.locator('#continue-player')).toBeHidden();
    await expect(page.locator('#continue-register')).toBeHidden();
    await page.locator('#continue-master').click();
    await expect(page).toHaveURL(/master\.html$/);
    await expect(page.getByRole('heading',{name:'Visão geral'})).toBeVisible();
    await expect(page.getByText(/Ambiente demonstrativo/)).toBeVisible();
    await page.getByRole('link',{name:'Sair da demonstração'}).click();
    await expect(page).toHaveURL(/login\.html#master$/);
  });
  test('CT-MAS-002 | indicadores fictícios filtrados por período e região', async ({page}) => {
    await page.goto('./master.html');
    await expect(page.locator('#players')).toHaveText('500');
    await page.getByLabel('Período').selectOption('7');
    await expect(page.locator('#players')).toHaveText('127');
    await page.getByLabel('Região').selectOption('rj');
    await expect(page.locator('#players')).toHaveText('82');
    await expect(page.locator('#groups')).toHaveText('4');
    await expect(page.locator('#matches')).toHaveText('12');
    await expect(page.locator('#tickets')).toHaveText('2');
  });
  test('CT-MAS-003 | navegação e escopo dos módulos', async ({page}) => {
    await page.goto('./master.html');
    const nav=page.getByRole('navigation',{name:'Módulos Master'});
    await expect(nav.getByRole('button')).toHaveCount(9);
    await nav.getByRole('button',{name:'Operações e QA'}).click();
    await expect(page.getByRole('heading',{name:'Operações e QA'})).toBeVisible();
    await expect(page.getByText('Pipelines e resultados de testes')).toBeVisible();
    await expect(page.locator('#dashboard')).toBeHidden();
    await nav.getByRole('button',{name:'Visão geral'}).click();
    await expect(page.locator('#dashboard')).toBeVisible();
  });
  test('CT-MAS-004 | seleção de perfil limita navegação demonstrativa', async ({page}) => {
    await page.goto('./master.html');
    const nav=page.getByRole('navigation',{name:'Módulos Master'});
    await nav.getByRole('button',{name:'Auditoria'}).click();
    await page.getByLabel('Perfil de demonstração').selectOption('Financeiro');
    await expect(page.getByRole('heading',{name:'Visão geral'})).toBeVisible();
    await expect(nav.getByRole('button')).toHaveCount(2);
    await expect(nav.getByRole('button',{name:'Auditoria'})).toHaveCount(0);
    await nav.getByRole('button',{name:'Financeiro'}).click();
    await expect(page.getByText('Fechamento de período')).toBeVisible();
  });
  test('CT-MAS-005 | exportação restrita no cenário demonstrativo', async ({page}) => {
    await page.goto('./master.html');
    const button=page.getByRole('button',{name:'Exportar indicadores fictícios'});
    await page.getByLabel('Perfil de demonstração').selectOption('Suporte');
    await expect(button).toBeDisabled();
    await page.getByLabel('Perfil de demonstração').selectOption('Super Master');
    await expect(button).toBeEnabled();
    const download=page.waitForEvent('download');
    await button.click();
    expect((await download).suggestedFilename()).toBe('indicadores-demonstrativos.csv');
    await expect(page.getByRole('status')).toHaveText('Exportação fictícia solicitada.');
  });
  test('CT-MAS-006 | layout sem overflow horizontal', async ({page}) => {
    await page.goto('./master.html');
    expect(await page.evaluate(()=>document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    await expect(page.getByRole('button',{name:'Visão geral'})).toBeVisible();
  });
});

test.describe('Tela 16.2 | Gestão demonstrativa',()=>{
 test('CT-MAS-007 | consulta, filtro e suspensão com justificativa',async({page})=>{
 await page.goto('./master.html');await page.getByRole('button',{name:'Usuários e grupos'}).click();
 await page.getByLabel('Buscar cadastro').fill('J001');await expect(page.getByText('Jogadora Teste')).toHaveCount(0);
 await page.getByRole('button',{name:'Gerenciar J001'}).click();await page.getByLabel('Operação',{exact:true}).selectOption('Suspender');await page.getByLabel('Justificativa').fill('Teste de suspensão');await page.getByLabel('Confirmo a operação simulada').check();await page.getByRole('button',{name:'Confirmar operação'}).click();await expect(page.getByText('J001 · Suspenso',{exact:true})).toBeVisible();
 await page.getByRole('button',{name:'Gerenciar J001'}).click();await page.getByLabel('Operação',{exact:true}).selectOption('Reativar');await page.getByLabel('Justificativa').fill('Teste de reativação');await page.getByLabel('Confirmo a operação simulada').check();await page.getByRole('button',{name:'Confirmar operação'}).click();await expect(page.getByText('J001 · Ativo',{exact:true})).toBeVisible();
 });
 test('CT-MAS-008 | suporte consulta sem alterar',async({page})=>{await page.goto('./master.html');await page.getByLabel('Perfil de demonstração').selectOption('Suporte');await page.getByRole('button',{name:'Usuários e grupos'}).click();await expect(page.getByText('Jogador Exemplo')).toBeVisible();await expect(page.getByRole('button',{name:'Gerenciar J001'})).toHaveCount(0);await expect(page.locator('#mg-kind option[value=admins]')).toBeDisabled();});
 test('CT-MAS-009 | convite pendente e proteção do último Super Master',async({page})=>{await page.goto('./master.html');await page.getByRole('button',{name:'Acessos e permissões'}).click();await page.getByRole('button',{name:'Gerenciar A001'}).click();await expect(page.locator('#mg-action option',{hasText:'Suspender'})).toHaveCount(0);await page.getByRole('button',{name:'Cancelar'}).click();await page.getByLabel('E-mail fictício').fill('teste@example.invalid');await page.getByLabel('Perfil convidado').selectOption('Suporte');await page.getByRole('button',{name:'Criar convite simulado'}).click();await expect(page.getByText('A003 · Pendente · Suporte',{exact:true})).toBeVisible();await page.getByRole('button',{name:'Gerenciar A003'}).click();await page.getByLabel('Operação',{exact:true}).selectOption('Aceitar convite');await page.getByLabel('Justificativa').fill('Aceite fictício');await page.getByLabel('Confirmo a operação simulada').check();await page.getByRole('button',{name:'Confirmar operação'}).click();await expect(page.getByText('A003 · Ativo · Suporte',{exact:true})).toBeVisible();});
 test('CT-MAS-010 | grupos e privacidade sem exclusão automática',async({page})=>{await page.goto('./master.html');await page.getByRole('button',{name:'Usuários e grupos'}).click();await page.getByLabel('Cadastro',{exact:true}).selectOption('groups');await expect(page.getByText('Grupo Exemplo')).toBeVisible();await page.getByLabel('Cadastro',{exact:true}).selectOption('players');await page.getByRole('button',{name:'Gerenciar J001'}).click();await page.getByLabel('Operação',{exact:true}).selectOption('Solicitar anonimização');await page.getByLabel('Justificativa').fill('Solicitação fictícia');await page.getByLabel('Confirmo a operação simulada').check();await page.getByRole('button',{name:'Confirmar operação'}).click();await expect(page.locator('#mg-history')).toContainText('revisão de retenção');await expect(page.getByText('J001 · Ativo',{exact:true})).toBeVisible();});
});
