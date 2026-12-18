import {test,expect} from '@playwright/test';
import {HomePage} from '../pages/home.page';
import {dataReferencia} from '../fixtures/jogadores';
import {auditAccessibility} from './audit';

for(const [id,tab] of [['CA-FIN-001','Resumo'],['CA-FIN-002','Cobranças'],['CA-FIN-003','Movimentações'],['CA-FIN-004','Configurações']]){
 test(id+' | Financeiro: '+tab,async({page})=>{
  await page.clock.setFixedTime(dataReferencia);
  const h=new HomePage(page);await h.open('#financeiro');
  const trigger=h.button(tab);await trigger.focus();await expect(trigger).toBeFocused();await page.keyboard.press('Enter');
  await expect(h.button(tab)).toHaveAttribute('aria-pressed','true');
  for(const el of await page.locator('[data-fn-tab]').all()){
   const b=await el.boundingBox();expect(b?.height??0).toBeGreaterThanOrEqual(44);expect(b?.width??0).toBeGreaterThanOrEqual(44);
  }
  await h.widthOK();await auditAccessibility(page,id);
  await test.info().attach(id+'-'+test.info().project.name+'.png',{body:await page.screenshot({fullPage:true,animations:'disabled',caret:'hide',scale:'css'}),contentType:'image/png'});
 });
}
