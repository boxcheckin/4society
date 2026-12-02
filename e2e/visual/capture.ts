import { expect, type Page } from '@playwright/test';
export async function captureVisual(page: Page, filename:string, fullPage=true) {
  await page.evaluate(async()=>{await document.fonts.ready; (document.activeElement as HTMLElement | null)?.blur(); window.scrollTo(0,0);});
  // O toast é efêmero; seu estado é validado nos testes funcionais.
  // Não mascarar mensagens de erro, botões, texto ou regiões de negócio.
  await page.addStyleTag({content:'#toast { visibility: hidden !important; }'});
  await expect(page).toHaveScreenshot(filename,{fullPage,animations:'disabled',caret:'hide',scale:'css',threshold:0.2,maxDiffPixels:0,timeout:15000});
}
