import { expect, test, type Page } from '@playwright/test';
export async function captureVisual(page: Page, filename:string, fullPage=true) {
  if(test.info().config.metadata.accessibilityAudit===true){
    const {auditAccessibility}=await import('../accessibility/audit');
    await auditAccessibility(page,filename.replace(/\.png$/,''));
    return;
  }
  await page.evaluate(async()=>{await document.fonts.ready; (document.activeElement as HTMLElement | null)?.blur(); window.scrollTo(0,0);});
  // O toast é efêmero; seu estado é validado nos testes funcionais.
  // Não mascarar mensagens de erro, botões, texto ou regiões de negócio.
  await page.addStyleTag({content:'#toast { visibility: hidden !important; }'});
  await expect(page).toHaveScreenshot(filename,{fullPage,animations:'disabled',caret:'hide',scale:'css',threshold:0.2,maxDiffPixels:0,timeout:15000});
}
