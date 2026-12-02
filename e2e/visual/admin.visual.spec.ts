import { test, expect } from '@playwright/test';
import { captureVisual } from './capture';
import { LoginPage } from '../pages/login.page';
import { CadastroPage } from '../pages/cadastro.page';
import { HomePage } from '../pages/home.page';
import { jogador, dataReferencia } from '../fixtures/jogadores';
test.describe("Área administrativa",()=>{
  test("CV-ADM-001 | Painel administrativo Confraria",async({page})=>{
    const h=new HomePage(page); await page.clock.setFixedTime(dataReferencia); await h.open(""); await h.mode('Admin');
    await expect(h.content).toContainText('Painel administrativo');
    await captureVisual(page,"CV-ADM-001-painel-monstra.png",true);
  });
  test("CV-ADM-002 | Painel administrativo Resenha",async({page})=>{
    const h=new HomePage(page); await page.clock.setFixedTime(dataReferencia); await h.open(""); await h.mode('Admin');
    await h.field('group').selectOption('1'); await expect(h.content.getByRole('heading',{name:'Resenha de Domingo',exact:true})).toBeVisible();
    await captureVisual(page,"CV-ADM-002-painel-resenha.png",true);
  });
  test("CV-ADM-003 | Modal Check-ins",async({page})=>{
    const h=new HomePage(page); await page.clock.setFixedTime(dataReferencia); await h.open(""); await h.mode('Admin');
    await h.act('admin-checkins','').count().then(async n=>{if(n===1)await h.act('admin-checkins');else await h.content.getByRole('button',{name:'Gerenciar check-ins',exact:true}).click()}); await expect(h.dialog).toBeVisible();
    await captureVisual(page,"CV-ADM-003-checkins.png",false);
  });
  test("CV-ADM-004 | Agenda administrativa (prévia)",async({page})=>{
    const h=new HomePage(page); await page.clock.setFixedTime(dataReferencia); await h.open(""); await h.mode('Admin');
    await h.nav('Agenda'); await expect(h.content).toContainText('Prévia de navegação');
    await captureVisual(page,"CV-ADM-004-agenda-admin.png",true);
  });
  test("CV-ADM-005 | Gestão administrativa (prévia)",async({page})=>{
    const h=new HomePage(page); await page.clock.setFixedTime(dataReferencia); await h.open(""); await h.mode('Admin');
    await h.nav('Gestão'); await expect(h.content).toContainText('Prévia de navegação');
    await captureVisual(page,"CV-ADM-005-gestao-admin.png",true);
  });
});
