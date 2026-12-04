import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { jogador } from '../fixtures/jogadores';

test.describe('Login | requisitos 02', () => {
  test.beforeEach(async ({page}) => { await new LoginPage(page).open(); });
  test('CT-LOG-001 @smoke | entrada simulada com dados válidos', async ({page}) => {
    await new LoginPage(page).login(jogador.email,jogador.senha);
    await expect(page.getByRole('heading',{name:'Entrada simulada'})).toBeVisible();
    await expect(page.getByText('Área do jogador',{exact:true})).toBeVisible();
    await expect(page.locator('#continue-player')).toBeVisible();
    await expect(page.locator('#continue-register')).toBeHidden();
    await page.getByRole('button',{name:'Voltar ao login'}).click();
    await expect(page.locator('#login')).toBeVisible();
  });
  test('CT-LOG-002 | campos obrigatórios impedem envio', async ({page}) => {
    const login=new LoginPage(page);
    await login.entrar.click();
    await expect(login.form).toBeVisible();
    expect(await login.email.evaluate(el=>(el as HTMLInputElement).validity.valueMissing)).toBe(true);
    await expect(page.locator('#destino')).toBeHidden();
  });
  test('CT-LOG-003 | e-mail inválido não avança', async ({page}) => {
    const login=new LoginPage(page);
    await login.login('email-invalido',jogador.senha);
    expect(await login.email.evaluate(el=>(el as HTMLInputElement).validity.typeMismatch)).toBe(true);
    await expect(page.locator('#destino')).toBeHidden();
  });
  test('CT-LOG-004 | senha obrigatória', async ({page}) => {
    const login=new LoginPage(page);
    await login.login(jogador.email,'');
    expect(await login.senha.evaluate(el=>(el as HTMLInputElement).validity.valueMissing)).toBe(true);
    await expect(page.locator('#destino')).toBeHidden();
  });
  test('CT-LOG-005 | mostrar e ocultar senha', async ({page}) => {
    const login=new LoginPage(page);
    await login.senha.fill(jogador.senha);
    await page.getByRole('button',{name:'Mostrar senha'}).click();
    await expect(login.senha).toHaveAttribute('type','text');
    await page.getByRole('button',{name:'Ocultar senha'}).click();
    await expect(login.senha).toHaveAttribute('type','password');
    await expect(login.senha).toHaveValue(jogador.senha);
  });
  for(const [id,provider] of [['006','Google'],['007','Apple']]) {
    test('CT-LOG-'+id+' | entrada social simulada '+provider,async({page})=>{
      await page.getByRole('button',{name:'Entrar com '+provider}).click();
      await expect(page.getByRole('heading',{name:'Entrada com '+provider+' simulada'})).toBeVisible();
      await expect(page.getByText(/Nenhuma conta externa foi acessada/)).toBeVisible();
      await expect(page.locator('#continue-player')).toBeVisible();
      await expect(page.locator('#continue-register')).toBeHidden();
    });
  }
  test('CT-LOG-008 | recuperação de senha',async({page})=>{
    await page.getByRole('link',{name:'Esqueci minha senha'}).click();
    await page.locator('#recover-email').fill(jogador.email);
    await page.getByRole('button',{name:'Simular envio'}).click();
    await expect(page.locator('#recover-message')).toContainText('Nenhum e-mail foi enviado');
  });
  test('CT-LOG-009 | acesso Master separado',async({page})=>{
    await page.getByRole('link',{name:/Acesso Master/}).click();
    await expect(page.getByRole('heading',{name:'Acesso Master'})).toBeVisible();
    await page.getByRole('button',{name:'Simular acesso Master'}).click();
    await expect(page.getByRole('heading',{name:'Acesso Master simulado'})).toBeVisible();
    await expect(page.locator('#continue-player')).toBeHidden();
    await expect(page.locator('#continue-register')).toBeHidden();
  });
  test('CT-LOG-010 | termos e privacidade',async({page})=>{
    for(const name of ['Termos de uso','Política de privacidade']){
      await page.getByRole('link',{name,exact:true}).click();
      await expect(page.locator('#legal-dialog')).toBeVisible();
      await expect(page.locator('#legal-title')).toHaveText(name);
      await page.getByRole('button',{name:'Fechar',exact:true}).click();
      await expect(page.locator('#legal-dialog')).toBeHidden();
    }
  });
  test('CT-LOG-011 | atalho de cadastro',async({page})=>{
    await page.getByRole('link',{name:'Criar minha conta'}).click();
    await expect(page.getByRole('heading',{name:'Criar minha conta'})).toBeVisible();
    await page.getByRole('button',{name:'Simular criação de conta'}).click();
    await expect(page.getByRole('heading',{name:'Cadastro simulado'})).toBeVisible();
    await expect(page.locator('#continue-player')).toBeHidden();
    await expect(page.locator('#continue-register')).toBeVisible();
  });
});

test('CT-LOG-012 | Login e cadastro levam às telas completas',async({page})=>{await page.goto('./login.html');await page.getByRole('link',{name:'Criar minha conta'}).click();await page.getByRole('button',{name:'Simular criação de conta'}).click();await expect(page.locator('#continue-player')).toBeHidden();await expect(page.locator('#continue-register')).toBeVisible();await page.locator('#continue-register').click();await expect(page).toHaveURL(/cadastro\.html\?entry=register/);await expect(page.locator('#wizard')).toBeVisible();});
