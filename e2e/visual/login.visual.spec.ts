import { test, expect } from '@playwright/test';
import { captureVisual } from './capture';
import { LoginPage } from '../pages/login.page';
import { CadastroPage } from '../pages/cadastro.page';
import { HomePage } from '../pages/home.page';
import { jogador, dataReferencia } from '../fixtures/jogadores';
test.describe("Login",()=>{
  test("CV-LOG-001 | Login inicial",async({page})=>{
    const l=new LoginPage(page); await page.clock.setFixedTime(dataReferencia); await l.open();
    await expect(l.form).toBeVisible();
    await captureVisual(page,"CV-LOG-001-login-inicial.png",true);
  });
  test("CV-LOG-002 | Senha visível",async({page})=>{
    const l=new LoginPage(page); await page.clock.setFixedTime(dataReferencia); await l.open();
    await l.preencher(jogador.email,jogador.senha); await page.getByRole('button',{name:'Mostrar senha'}).click(); await expect(l.senha).toHaveAttribute('type','text');
    await captureVisual(page,"CV-LOG-002-senha-visivel.png",true);
  });
  test("CV-LOG-003 | Recuperação de senha",async({page})=>{
    const l=new LoginPage(page); await page.clock.setFixedTime(dataReferencia); await l.open();
    await page.getByRole('link',{name:'Esqueci minha senha'}).click(); await page.locator('#recover-email').fill(jogador.email); await page.getByRole('button',{name:'Simular envio'}).click(); await expect(page.locator('#recover-message')).toContainText('Nenhum e-mail foi enviado');
    await captureVisual(page,"CV-LOG-003-recuperacao.png",true);
  });
  test("CV-LOG-004 | Acesso Master",async({page})=>{
    const l=new LoginPage(page); await page.clock.setFixedTime(dataReferencia); await l.open();
    await page.getByRole('link',{name:/Acesso Master/}).click(); await expect(page.getByRole('heading',{name:'Acesso Master',exact:true})).toBeVisible();
    await captureVisual(page,"CV-LOG-004-master.png",true);
  });
  test("CV-LOG-005 | Modal termos de uso",async({page})=>{
    const l=new LoginPage(page); await page.clock.setFixedTime(dataReferencia); await l.open();
    await page.getByRole('link',{name:'Termos de uso',exact:true}).click(); await expect(page.locator('#legal-dialog')).toBeVisible();
    await captureVisual(page,"CV-LOG-005-termos.png",false);
  });
  test("CV-LOG-006 | Entrada simulada",async({page})=>{
    const l=new LoginPage(page); await page.clock.setFixedTime(dataReferencia); await l.open();
    await l.login(jogador.email,jogador.senha); await expect(page.getByRole('heading',{name:'Entrada simulada'})).toBeVisible();
    await captureVisual(page,"CV-LOG-006-entrada-simulada.png",true);
  });
});
