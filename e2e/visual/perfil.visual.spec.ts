import { test, expect } from '@playwright/test';
import { captureVisual } from './capture';
import { LoginPage } from '../pages/login.page';
import { CadastroPage } from '../pages/cadastro.page';
import { HomePage } from '../pages/home.page';
import { jogador, dataReferencia } from '../fixtures/jogadores';
test.describe("Perfil do jogador",()=>{
  test("CV-PER-001 | Perfil e radar",async({page})=>{
    const h=new HomePage(page); await page.clock.setFixedTime(dataReferencia); await h.open("#perfil");
    await expect(h.content.locator('.rating-radar')).toBeVisible();
    await captureVisual(page,"CV-PER-001-perfil-principal.png",true);
  });
  test("CV-PER-002 | Visão pública",async({page})=>{
    const h=new HomePage(page); await page.clock.setFixedTime(dataReferencia); await h.open("#perfil");
    await h.profile('public'); await expect(h.content).toContainText('Visão pública do perfil');
    await captureVisual(page,"CV-PER-002-perfil-publico.png",true);
  });
  test("CV-PER-003 | Editar dados pessoais",async({page})=>{
    const h=new HomePage(page); await page.clock.setFixedTime(dataReferencia); await h.open("#perfil");
    await h.profile('personal'); await expect(h.field('p-name')).toBeVisible();
    await captureVisual(page,"CV-PER-003-dados-pessoais.png",true);
  });
  test("CV-PER-004 | Editar perfil esportivo",async({page})=>{
    const h=new HomePage(page); await page.clock.setFixedTime(dataReferencia); await h.open("#perfil");
    await h.profile('sport'); await expect(h.field('p-position')).toBeVisible();
    await captureVisual(page,"CV-PER-004-perfil-esportivo.png",true);
  });
  test("CV-PER-005 | Erro de posições repetidas",async({page})=>{
    const h=new HomePage(page); await page.clock.setFixedTime(dataReferencia); await h.open("#perfil");
    await h.profile('sport'); await h.field('p-secondary').selectOption('Meia'); await h.save(); await expect(h.field('err-p-secondary')).toContainText('posição diferente');
    await captureVisual(page,"CV-PER-005-posicao-repetida.png",true);
  });
  test("CV-PER-006 | Preferências de privacidade",async({page})=>{
    const h=new HomePage(page); await page.clock.setFixedTime(dataReferencia); await h.open("#perfil");
    await h.profile('privacy'); await expect(h.field('p-display')).toBeVisible();
    await captureVisual(page,"CV-PER-006-privacidade.png",true);
  });
  test("CV-PER-007 | Disponibilidade semanal",async({page})=>{
    const h=new HomePage(page); await page.clock.setFixedTime(dataReferencia); await h.open("#perfil");
    await h.profile('availability'); await h.content.getByRole('button',{name:'Noite quinta'}).click(); await expect(h.content.getByRole('button',{name:'Noite quinta'})).toHaveAttribute('aria-pressed','true');
    await captureVisual(page,"CV-PER-007-disponibilidade.png",true);
  });
  test("CV-PER-008 | Preferências de notificações",async({page})=>{
    const h=new HomePage(page); await page.clock.setFixedTime(dataReferencia); await h.open("#perfil");
    await h.profile('notifications'); await expect(h.content.locator('[name="checkins"]')).toBeVisible();
    await captureVisual(page,"CV-PER-008-preferencias.png",true);
  });
  test("CV-PER-009 | Histórico de participação",async({page})=>{
    const h=new HomePage(page); await page.clock.setFixedTime(dataReferencia); await h.open("#perfil");
    await h.profile('history'); await expect(h.content.locator('.profile-history')).toBeVisible();
    await captureVisual(page,"CV-PER-009-historico.png",true);
  });
  test("CV-PER-010 | Avaliações recebidas",async({page})=>{
    const h=new HomePage(page); await page.clock.setFixedTime(dataReferencia); await h.open("#perfil");
    await h.profile('reviews'); await expect(h.content.locator('.profile-review').first()).toBeVisible();
    await captureVisual(page,"CV-PER-010-avaliacoes.png",true);
  });
});
