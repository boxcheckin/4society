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

test('CT-MAS-011 | Separação financeira dos grupos',async({page})=>{await page.goto('./master.html');const op=async(a:string)=>{await page.locator('#mf-action').selectOption(a);await page.locator('#mf-reason').fill('Teste auditado');await page.locator('#mf-confirm').check();await page.getByRole('button',{name:'Registrar simulação'}).click()};await page.getByRole('button',{name:'Financeiro'}).click();await expect(page.locator('#mf-summary')).toContainText('Saldo da plataforma');await expect(page.locator('#mf-rows')).not.toContainText('Mensalidade interna');await page.locator('#mf-view').selectOption('Grupos');await expect(page.locator('#mf-rows')).toContainText('Mensalidade interna');await expect(page.locator('#mf-form')).toBeHidden();});
test('CT-MAS-012 | Fechamento e reabertura auditada',async({page})=>{await page.goto('./master.html');const op=async(a:string)=>{await page.locator('#mf-action').selectOption(a);await page.locator('#mf-reason').fill('Teste auditado');await page.locator('#mf-confirm').check();await page.getByRole('button',{name:'Registrar simulação'}).click()};await page.getByRole('button',{name:'Financeiro'}).click();await op('Fechar período');await expect(page.locator('#mf-summary')).toContainText('Período fechado');await expect(page.locator('#mf-action option')).toHaveCount(1);await op('Reabrir período');await expect(page.locator('#mf-summary')).toContainText('Período aberto');await expect(page.locator('#mf-history')).toContainText('Reabrir período');});
test('CT-MAS-013 | Financeiro sem reabertura ou exportação',async({page})=>{await page.goto('./master.html');const op=async(a:string)=>{await page.locator('#mf-action').selectOption(a);await page.locator('#mf-reason').fill('Teste auditado');await page.locator('#mf-confirm').check();await page.getByRole('button',{name:'Registrar simulação'}).click()};await page.locator('#profile').selectOption('Financeiro');await page.getByRole('button',{name:'Financeiro'}).click();await page.locator('#mf-period').selectOption('2026-11');await expect(page.locator('#mf-form')).toBeHidden();await expect(page.locator('#mf-export')).toBeDisabled();});
test('CT-MAS-014 | Reembolso limitado ao valor recebido',async({page})=>{await page.goto('./master.html');const op=async(a:string)=>{await page.locator('#mf-action').selectOption(a);await page.locator('#mf-reason').fill('Teste auditado');await page.locator('#mf-confirm').check();await page.getByRole('button',{name:'Registrar simulação'}).click()};await page.getByRole('button',{name:'Financeiro'}).click();await page.locator('#mf-action').selectOption('Registrar reembolso');await page.locator('#mf-target').selectOption('L001');await page.locator('#mf-amount').fill('100');await page.locator('#mf-reason').fill('Teste');await page.locator('#mf-confirm').check();await page.getByRole('button',{name:'Registrar simulação'}).click();await expect(page.locator('#mf-status')).toHaveText('Operação negada.');await page.locator('#mf-amount').fill('10');await page.getByRole('button',{name:'Registrar simulação'}).click();await page.locator('#mf-view').selectOption('Reembolsos');await expect(page.locator('#mf-rows')).toContainText('Reembolso L001');});
test('CT-MAS-015 | Consulta comercial e plano personalizado',async({page})=>{await page.goto('./master.html');const op=async(a:string)=>{await page.locator('#mf-action').selectOption(a);await page.locator('#mf-reason').fill('Teste auditado');await page.locator('#mf-confirm').check();await page.getByRole('button',{name:'Registrar simulação'}).click()};await page.locator('#profile').selectOption('Comercial');await page.getByRole('button',{name:'Planos e benefícios'}).click();await page.locator('#mf-amount').fill('120');await op('Criar plano personalizado');await expect(page.locator('#mf-rows')).toContainText('Personalizado fictício');await page.locator('#mf-view').selectOption('Assinaturas');await expect(page.locator('#mf-rows')).toContainText('Grupo Exemplo');await page.locator('#mf-view').selectOption('Participações');await expect(page.locator('#mf-rows')).toContainText('5 participações');});
test('CT-MAS-016 | Conciliação e exportação autorizada',async({page})=>{await page.goto('./master.html');const op=async(a:string)=>{await page.locator('#mf-action').selectOption(a);await page.locator('#mf-reason').fill('Teste auditado');await page.locator('#mf-confirm').check();await page.getByRole('button',{name:'Registrar simulação'}).click()};await page.getByRole('button',{name:'Financeiro'}).click();await op('Conciliar lançamento');await expect(page.locator('#mf-rows')).toContainText('Assinatura plataforma');await expect(page.locator('#mf-rows').getByText(/L001.*Conciliado/)).toBeVisible();const download=page.waitForEvent('download');await page.locator('#mf-export').click();expect((await download).suggestedFilename()).toBe('financeiro-demonstrativo.csv');});

test('CT-MAS-017 | Suspensão e reativação de assinatura',async({page})=>{await page.goto('./master.html');await page.getByRole('button',{name:'Planos e benefícios'}).click();const view=async(v:string)=>{await page.locator('#mf-view').selectOption(v)};const op=async(a:string,n?:string)=>{await page.locator('#mf-action').selectOption(a);if(n)await page.locator('#mf-amount').fill(n);await page.locator('#mf-reason').fill('Teste auditado');await page.locator('#mf-confirm').check();await page.getByRole('button',{name:'Registrar simulação'}).click()};await view('Assinaturas');await op('Suspender assinatura');await expect(page.locator('#mf-rows')).toContainText('Suspensa');await op('Reativar assinatura');await expect(page.locator('#mf-rows')).toContainText('Ativa');});
test('CT-MAS-018 | Movimentação inteira e saldo não negativo',async({page})=>{await page.goto('./master.html');await page.getByRole('button',{name:'Planos e benefícios'}).click();const view=async(v:string)=>{await page.locator('#mf-view').selectOption(v)};const op=async(a:string,n?:string)=>{await page.locator('#mf-action').selectOption(a);if(n)await page.locator('#mf-amount').fill(n);await page.locator('#mf-reason').fill('Teste auditado');await page.locator('#mf-confirm').check();await page.getByRole('button',{name:'Registrar simulação'}).click()};await view('Participações');await op('Retirar participações','6');await expect(page.locator('#mf-status')).toHaveText('Operação negada.');await op('Conceder participações','2');await expect(page.locator('#mf-rows')).toContainText('7 participações');await expect(page.locator('#mf-history')).toContainText('saldo 7');});
test('CT-MAS-019 | Preço futuro preserva preço atual',async({page})=>{await page.goto('./master.html');await page.getByRole('button',{name:'Planos e benefícios'}).click();const view=async(v:string)=>{await page.locator('#mf-view').selectOption(v)};const op=async(a:string,n?:string)=>{await page.locator('#mf-action').selectOption(a);if(n)await page.locator('#mf-amount').fill(n);await page.locator('#mf-reason').fill('Teste auditado');await page.locator('#mf-confirm').check();await page.getByRole('button',{name:'Registrar simulação'}).click()};await page.locator('#mf-action').selectOption('Agendar preço');await page.locator('#mc-date').fill('2099-01-01');await op('Agendar preço','60');await expect(page.locator('#mf-rows')).toContainText('49,90');await expect(page.locator('#mf-rows')).toContainText('Preço futuro');});
test('CT-MAS-020 | Cupom percentual e desativação',async({page})=>{await page.goto('./master.html');await page.getByRole('button',{name:'Planos e benefícios'}).click();const view=async(v:string)=>{await page.locator('#mf-view').selectOption(v)};const op=async(a:string,n?:string)=>{await page.locator('#mf-action').selectOption(a);if(n)await page.locator('#mf-amount').fill(n);await page.locator('#mf-reason').fill('Teste auditado');await page.locator('#mf-confirm').check();await page.getByRole('button',{name:'Registrar simulação'}).click()};await view('Cupons');await page.locator('#mc-code').fill('TESTE10');await op('Criar cupom percentual','10');await expect(page.locator('#mf-rows')).toContainText('TESTE10');await op('Desativar cupom');await expect(page.locator('#mf-rows')).toContainText('Inativo');});
test('CT-MAS-021 | Indicação bloqueia autoindicação e repetição',async({page})=>{await page.goto('./master.html');await page.getByRole('button',{name:'Planos e benefícios'}).click();const view=async(v:string)=>{await page.locator('#mf-view').selectOption(v)};const op=async(a:string,n?:string)=>{await page.locator('#mf-action').selectOption(a);if(n)await page.locator('#mf-amount').fill(n);await page.locator('#mf-reason').fill('Teste auditado');await page.locator('#mf-confirm').check();await page.getByRole('button',{name:'Registrar simulação'}).click()};await view('Indicações');await page.locator('#mc-code').fill('W001');await op('Registrar indicação');await expect(page.locator('#mf-status')).toHaveText('Operação negada.');await page.locator('#mc-code').fill('W002');await op('Registrar indicação');await expect(page.locator('#mf-rows')).toContainText('benefício pendente');await page.locator('#mc-code').fill('W002');await op('Registrar indicação');await expect(page.locator('#mf-status')).toHaveText('Operação negada.');});
