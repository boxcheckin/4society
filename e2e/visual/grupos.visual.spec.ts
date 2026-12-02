import { test, expect } from '@playwright/test';
import { captureVisual } from './capture';
import { LoginPage } from '../pages/login.page';
import { CadastroPage } from '../pages/cadastro.page';
import { HomePage } from '../pages/home.page';
import { jogador, dataReferencia } from '../fixtures/jogadores';
test.describe("Meus grupos",()=>{
  test("CV-GRP-001 | Lista de grupos",async({page})=>{
    const h=new HomePage(page); await page.clock.setFixedTime(dataReferencia); await h.open("#grupos");
    await expect(h.content.locator('.group-list-card')).toHaveCount(2);
    await captureVisual(page,"CV-GRP-001-lista.png",true);
  });
  test("CV-GRP-002 | Grupo favoritado",async({page})=>{
    const h=new HomePage(page); await page.clock.setFixedTime(dataReferencia); await h.open("#grupos");
    await h.act('g-favorite','[data-group="1"]'); await expect(h.content.locator('.group-card-open').first()).toContainText('Resenha de Domingo');
    await captureVisual(page,"CV-GRP-002-favorito.png",true);
  });
  test("CV-GRP-003 | Resumo do grupo",async({page})=>{
    const h=new HomePage(page); await page.clock.setFixedTime(dataReferencia); await h.open("#grupos");
    await h.group(); await expect(h.content).toContainText('Sobre o grupo');
    await captureVisual(page,"CV-GRP-003-resumo.png",true);
  });
  test("CV-GRP-004 | Modal regras do grupo",async({page})=>{
    const h=new HomePage(page); await page.clock.setFixedTime(dataReferencia); await h.open("#grupos");
    await h.group(); await h.act('g-rules'); await expect(h.body.locator('.group-rule-list li')).toHaveCount(4);
    await captureVisual(page,"CV-GRP-004-regras.png",false);
  });
  test("CV-GRP-005 | Jogadores do grupo",async({page})=>{
    const h=new HomePage(page); await page.clock.setFixedTime(dataReferencia); await h.open("#grupos");
    await h.group(); await h.groupTab('Jogadores'); await expect(h.content.locator('.group-member')).toHaveCount(28);
    await captureVisual(page,"CV-GRP-005-jogadores.png",true);
  });
  test("CV-GRP-006 | Modal perfil de integrante",async({page})=>{
    const h=new HomePage(page); await page.clock.setFixedTime(dataReferencia); await h.open("#grupos");
    await h.group(); await h.groupTab('Jogadores'); await h.act('g-member','[data-member="1"]'); await expect(h.body).toContainText('Estatísticas não exibidas');
    await captureVisual(page,"CV-GRP-006-outro-perfil.png",false);
  });
  test("CV-GRP-007 | Agenda do grupo",async({page})=>{
    const h=new HomePage(page); await page.clock.setFixedTime(dataReferencia); await h.open("#grupos");
    await h.group(); await h.groupTab('Agenda'); await h.confirmed(14);
    await captureVisual(page,"CV-GRP-007-agenda.png",true);
  });
  test("CV-GRP-008 | Ranking do grupo",async({page})=>{
    const h=new HomePage(page); await page.clock.setFixedTime(dataReferencia); await h.open("#grupos");
    await h.group(); await h.groupTab('Ranking'); await expect(h.field('g-rank')).toBeVisible();
    await captureVisual(page,"CV-GRP-008-ranking.png",true);
  });
  test("CV-GRP-009 | Avisos do grupo",async({page})=>{
    const h=new HomePage(page); await page.clock.setFixedTime(dataReferencia); await h.open("#grupos");
    await h.group(); await h.groupTab('Avisos'); await expect(h.content.locator('.group-notice').first()).toBeVisible();
    await captureVisual(page,"CV-GRP-009-avisos.png",true);
  });
  test("CV-GRP-010 | Aviso com ciência",async({page})=>{
    const h=new HomePage(page); await page.clock.setFixedTime(dataReferencia); await h.open("#grupos");
    await h.group(); await h.groupTab('Avisos'); await h.act('g-ack','[data-notice="n1"]'); await expect(h.content.locator('.group-notice').first().locator('.status')).toHaveText('Ciente');
    await captureVisual(page,"CV-GRP-010-ciencia.png",true);
  });
  test("CV-GRP-011 | Grupo com membro suspenso",async({page})=>{
    const h=new HomePage(page); await page.clock.setFixedTime(dataReferencia); await h.open("#grupos");
    await h.scenario('suspended'); await h.group(); await expect(h.content).toContainText('Novos check-ins');
    await captureVisual(page,"CV-GRP-011-suspenso.png",true);
  });
  test("CV-GRP-012 | Grupo anterior após saída",async({page})=>{
    const h=new HomePage(page); await page.clock.setFixedTime(dataReferencia); await h.open("#grupos");
    await h.group(1); await h.act('g-leave'); await h.dialogAct('g-leave-confirm'); await expect(h.content).toContainText('Grupos anteriores');
    await captureVisual(page,"CV-GRP-012-grupo-anterior.png",true);
  });
});
