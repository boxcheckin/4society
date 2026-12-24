import { test, expect } from '@playwright/test';
import { captureVisual } from './capture';
import { LoginPage } from '../pages/login.page';
import { CadastroPage } from '../pages/cadastro.page';
import { HomePage } from '../pages/home.page';
import { jogador, dataReferencia } from '../fixtures/jogadores';
test.describe("Home do jogador",()=>{
  test("CV-HOM-001 | Home inicial",async({page})=>{
    const h=new HomePage(page); await page.clock.setFixedTime(dataReferencia); await h.open("");
    await h.confirmed(14);
    await captureVisual(page,"CV-HOM-001-home-inicial.png",true);
  });
  test("CV-HOM-002 | Novo jogador sem grupo",async({page})=>{
    const h=new HomePage(page); await page.clock.setFixedTime(dataReferencia); await h.open("");
    await h.scenario('new'); await expect(h.content).toContainText('Você ainda não participa de nenhum grupo');
    await captureVisual(page,"CV-HOM-002-sem-grupo.png",true);
  });
  test("CV-HOM-003 | Convite recebido",async({page})=>{
    const h=new HomePage(page); await page.clock.setFixedTime(dataReferencia); await h.open("");
    await h.scenario('invited'); await expect(h.content.locator('.invite-card')).toBeVisible();
    await captureVisual(page,"CV-HOM-003-convite.png",true);
  });
  test("CV-HOM-004 | Convite aceito",async({page})=>{
    const h=new HomePage(page); await page.clock.setFixedTime(dataReferencia); await h.open("");
    await h.scenario('invited'); await h.act('invite-details'); await h.dialogAct('invite-accept'); await h.confirmed(14);
    await captureVisual(page,"CV-HOM-004-convite-aceito.png",true);
  });
  test("CV-HOM-005 | Pelada lotada",async({page})=>{
    const h=new HomePage(page); await page.clock.setFixedTime(dataReferencia); await h.open("");
    await h.scenario('full'); await h.confirmed(18); await expect(h.game()).toContainText('Lotada');
    await captureVisual(page,"CV-HOM-005-lotada.png",true);
  });
  test("CV-HOM-006 | Fila de espera",async({page})=>{
    const h=new HomePage(page); await page.clock.setFixedTime(dataReferencia); await h.open("");
    await h.scenario('full'); await h.gameAct('queue'); await expect(h.game()).toContainText('Posição 1');
    await captureVisual(page,"CV-HOM-006-fila.png",true);
  });
  test("CV-HOM-007 | Presença confirmada",async({page})=>{
    const h=new HomePage(page); await page.clock.setFixedTime(dataReferencia); await h.open("");
    await page.evaluate(()=>{const w=window as any;w.__checkinDiagnostic=[];const log=(stage:string,details:any)=>w.__checkinDiagnostic.push({stage,details,at:performance.now()});document.addEventListener('click',e=>{const target=e.target as HTMLElement;log('click',{action:target.closest('[data-action]')?.getAttribute('data-action'),connected:target.isConnected})},true);const guard=w.pgGuard;w.pgGuard=async (...args:any[])=>{log('guard-start',args);try{const result=await guard(...args);log('guard-result',result);return result}catch(e){log('guard-error',String(e));throw e}};const start=w.agStart;w.agStart=(g:any)=>{log('start',{id:g.id,state:g.state});const result=start(g);log('end',{state:g.state,self:g.ag?.self,confirmed:g.confirmed});return result};});
    try{await h.gameAct('checkin'); await h.confirmed(15);}finally{const diagnostic=await page.evaluate(()=> (window as any).__checkinDiagnostic);console.log('CHECKIN_DIAGNOSTIC '+JSON.stringify(diagnostic));await test.info().attach('checkin-diagnostic',{body:JSON.stringify(diagnostic,null,2),contentType:'application/json'});}
    await captureVisual(page,"CV-HOM-007-confirmada.png",true);
  });
  test("CV-HOM-008 | Modal lista de presença",async({page})=>{
    const h=new HomePage(page); await page.clock.setFixedTime(dataReferencia); await h.open("");
    await h.roster(); await expect(h.body.locator('[data-roster-block="confirmed"] .roster-row')).toHaveCount(14);
    await captureVisual(page,"CV-HOM-008-lista-presenca.png",false);
  });
  test("CV-HOM-009 | Candidatura e pagamento pendentes",async({page})=>{
    const h=new HomePage(page); await page.clock.setFixedTime(dataReferencia); await h.open("");
    await h.scenario('pending'); await expect(h.game('g2')).toContainText('Pagamento pendente');
    await captureVisual(page,"CV-HOM-009-pendencias.png",true);
  });
  test("CV-HOM-010 | Modal notificações",async({page})=>{
    const h=new HomePage(page); await page.clock.setFixedTime(dataReferencia); await h.open("");
    await h.scenario('invited'); await page.getByRole('button',{name:'Notificações',exact:true}).click(); await expect(h.body).toContainText('Você recebeu um convite');
    await captureVisual(page,"CV-HOM-010-notificacoes.png",false);
  });
});
