import { test, expect, type Page, type Locator } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { CadastroPage } from '../pages/cadastro.page';
import { HomePage } from '../pages/home.page';
import { jogador, dataReferencia } from '../fixtures/jogadores';

async function tabTo(page:Page,target:Locator,limit=80){
  await expect(target).toBeVisible();
  for(let i=0;i<limit;i++){
    await page.keyboard.press('Tab');
    if(await target.evaluate(el=>el===document.activeElement))return;
  }
  await expect(target,'Controle deve ser alcançável pela tecla Tab').toBeFocused();
}
async function touchTarget(target:Locator,name:string){
  await expect(target,name).toBeVisible();
  const size=await target.boundingBox();
  expect(size?.height??0,name+' altura mínima do projeto').toBeGreaterThanOrEqual(44);
  expect(size?.width??0,name+' largura mínima do projeto').toBeGreaterThanOrEqual(44);
}
async function assertDialogFocus(page:Page,dialog:Locator,trigger:Locator){
  await expect(dialog).toBeVisible();
  expect(await dialog.evaluate(el=>el.contains(document.activeElement)),'Foco inicial no modal').toBe(true);
  for(let i=0;i<12;i++){
    await page.keyboard.press('Tab');
    const contained=await dialog.evaluate(el=>el.contains(document.activeElement)||document.activeElement===document.body);
    expect(contained,'Tab não deve focar controles da página atrás do modal').toBe(true);
  }
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(trigger,'Foco deve retornar ao acionador').toBeFocused();
}

test('CA-KBD-001 | Login navegável por teclado e envio por Enter',async({page})=>{
  const l=new LoginPage(page); await l.open();
  await tabTo(page,l.email);
  await page.keyboard.type(jogador.email);
  await tabTo(page,l.senha);
  await page.keyboard.type(jogador.senha);
  await tabTo(page,l.entrar);
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading',{name:'Entrada simulada'})).toBeVisible();
});
test('CA-KBD-002 | Termos: foco, Tab, Escape e retorno ao acionador',async({page})=>{
  const l=new LoginPage(page); await l.open();
  const trigger=page.getByRole('link',{name:'Termos de uso',exact:true});
  await tabTo(page,trigger); await page.keyboard.press('Enter');
  await assertDialogFocus(page,page.locator('#legal-dialog'),trigger);
});
test('CA-KBD-003 | Lista de presença: foco, rolagem por teclado, Escape e retorno ao acionador',async({page})=>{
  const h=new HomePage(page); await h.open();
  const trigger=h.game().locator('button[data-action="roster"]');
  await tabTo(page,trigger); await page.keyboard.press('Enter');
  await expect(h.dialog).toBeVisible();
  expect(await h.dialog.evaluate(el=>el.contains(document.activeElement)),'Foco inicial no modal').toBe(true);
  const list=h.dialog.getByRole('list',{name:'Lista de jogadores confirmados',exact:true});
  await expect(list.getByRole('listitem')).toHaveCount(14);
  await expect(list.getByRole('img',{name:'Presença confirmada',exact:true})).toHaveCount(14);
  await expect(list.locator('.roster-avatar[aria-hidden="true"]')).toHaveCount(14);
  await tabTo(page,list);
  await expect(list).toBeFocused();
  expect(await list.evaluate(el=>el.scrollHeight>el.clientHeight),'Lista precisa permitir rolagem').toBe(true);
  expect(await list.evaluate(el=>getComputedStyle(el).outlineStyle),'Indicação visual de foco').not.toBe('none');
  await page.keyboard.press('PageDown');
  await expect.poll(()=>list.evaluate(el=>el.scrollTop),{message:'PageDown deve rolar a lista focada'}).toBeGreaterThan(0);
  await assertDialogFocus(page,h.dialog,trigger);
});
test('CA-UI-001 | Áreas de toque de entrada e senha',async({page})=>{
  const l=new LoginPage(page); await l.open();
  await touchTarget(l.entrar,'Entrar');
  await touchTarget(page.getByRole('button',{name:'Mostrar senha',exact:true}),'Mostrar senha');
  await touchTarget(page.getByRole('button',{name:'Entrar com Google',exact:true}),'Google');
});
test('CA-UI-002 | Áreas de toque das etapas de cadastro',async({page})=>{
  const c=new CadastroPage(page); await c.open();
  await touchTarget(page.locator('[data-next]:visible'),'Continuar dados pessoais');
  await c.pessoais(); await c.continuar();
  await touchTarget(page.locator('[data-next]:visible'),'Continuar esporte');
  await c.esporte(); await c.continuar(); await c.campo('terms').check();
  await touchTarget(c.campo('finish'),'Finalizar cadastro');
});
test('CA-UI-003 | Áreas de toque de check-in, lista e notificações',async({page})=>{
  const h=new HomePage(page); await h.open();
  await touchTarget(h.game().locator('button[data-action="checkin"]'),'Confirmar presença');
  await touchTarget(h.game().locator('button[data-action="roster"]'),'Lista de presença');
  await touchTarget(page.getByRole('button',{name:'Notificações',exact:true}),'Notificações');
  await h.roster(); await touchTarget(h.dialog.locator('.close'),'Fechar lista');
});
test('CA-UI-004 | Áreas de toque de Perfil, Grupos e Admin',async({page})=>{
  const h=new HomePage(page); await h.open('#perfil');
  await h.profile('sport'); await touchTarget(h.content.locator('#profile-form button[type=submit]'),'Salvar perfil esportivo');
  await h.nav('Grupos'); await touchTarget(h.action('g-favorite','[data-group="0"]'),'Favoritar grupo');
  await h.group(); await touchTarget(h.action('g-rules'),'Consultar regras do grupo');
  await h.mode('Admin'); await h.nav('Início');
  await touchTarget(h.content.getByRole('button',{name:'Gerenciar check-ins',exact:true}),'Gerenciar check-ins');
});
test('CA-UI-005 | Reflow a 320px sem rolagem horizontal da página',async({page})=>{
  await page.setViewportSize({width:320,height:740});
  const l=new LoginPage(page); const c=new CadastroPage(page); const h=new HomePage(page);
  await l.open(); await h.widthOK();
  await c.open(); await h.widthOK();
  await c.privacidade(); await h.widthOK();
  await h.open(); await h.widthOK();
  await h.nav('Perfil'); await h.widthOK();
  await h.nav('Grupos'); await h.widthOK();
  await h.group(); await h.groupTab('Ranking'); await h.widthOK();
});
