import { test, expect } from '@playwright/test';
import { captureVisual } from './capture';
import { LoginPage } from '../pages/login.page';
import { CadastroPage } from '../pages/cadastro.page';
import { HomePage } from '../pages/home.page';
import { jogador, dataReferencia } from '../fixtures/jogadores';
test.describe("Cadastro",()=>{
  test("CV-CAD-001 | Dados pessoais iniciais",async({page})=>{
    const c=new CadastroPage(page); await c.open();
    await expect(c.campo('step0')).toBeVisible();
    await captureVisual(page,"CV-CAD-001-pessoais-vazio.png",true);
  });
  test("CV-CAD-002 | Campos obrigatórios",async({page})=>{
    const c=new CadastroPage(page); await c.open();
    await c.continuar(); await expect(c.erro('fullname')).toBeVisible(); await expect(c.erro('email')).toBeVisible();
    await captureVisual(page,"CV-CAD-002-obrigatorios.png",true);
  });
  test("CV-CAD-003 | Erro de idade",async({page})=>{
    const c=new CadastroPage(page); await c.open();
    await c.pessoais({birth:'03/12/2008'}); await expect(c.erro('birth')).toContainText('18 anos completos');
    await captureVisual(page,"CV-CAD-003-menor-idade.png",true);
  });
  test("CV-CAD-004 | Dados pessoais preenchidos",async({page})=>{
    const c=new CadastroPage(page); await c.open();
    await c.pessoais(); await expect(c.campo('fullname')).toHaveValue(jogador.nome);
    await captureVisual(page,"CV-CAD-004-pessoais-preenchido.png",true);
  });
  test("CV-CAD-005 | Perfil esportivo inicial",async({page})=>{
    const c=new CadastroPage(page); await c.open();
    await c.pessoais(); await c.continuar(); await expect(c.campo('step1')).toBeVisible();
    await captureVisual(page,"CV-CAD-005-esporte-vazio.png",true);
  });
  test("CV-CAD-006 | Perfil esportivo preenchido",async({page})=>{
    const c=new CadastroPage(page); await c.open();
    await c.pessoais(); await c.continuar(); await c.esporte(); await expect(c.campo('pos1')).toHaveValue(jogador.posicao);
    await captureVisual(page,"CV-CAD-006-esporte-preenchido.png",true);
  });
  test("CV-CAD-007 | Privacidade e prévia",async({page})=>{
    const c=new CadastroPage(page); await c.open();
    await c.privacidade(); await c.campo('nickchoice').check(); await c.campo('showcity').check(); await c.campo('showage').check(); await expect(c.campo('preview-name')).toHaveText(jogador.apelido);
    await captureVisual(page,"CV-CAD-007-privacidade.png",true);
  });
  test("CV-CAD-008 | Cadastro concluído",async({page})=>{
    const c=new CadastroPage(page); await c.open();
    await c.privacidade(); await c.campo('terms').check(); await c.campo('finish').click(); await expect(page.getByRole('heading',{name:'Conta criada com sucesso!'})).toBeVisible();
    await captureVisual(page,"CV-CAD-008-sucesso.png",true);
  });
});
