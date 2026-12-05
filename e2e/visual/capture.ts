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
  // Firefox: o painel sticky pode conservar a posição anterior após o blur
  // dos campos inferiores. Confirmar a geometria no topo antes da captura.
  if(fullPage && test.info().project.name==='desktop-firefox' && ['CV-CAD-003-menor-idade.png','CV-CAD-004-pessoais-preenchido.png'].includes(filename)){
    const settled=await page.evaluate(async()=>{
      await document.fonts.ready;
      window.scrollTo({top:0,left:0,behavior:'instant'});
      const hero=document.querySelector('.hero');
      if(!hero)throw new Error('Painel lateral ausente');
      const samples=[];
      for(let i=0;i<5;i++){
        await new Promise<void>(resolve=>requestAnimationFrame(()=>resolve()));
        const r=hero.getBoundingClientRect();
        samples.push({scrollX:window.scrollX,scrollY:window.scrollY,top:r.top,left:r.left,width:r.width,height:r.height,documentHeight:document.documentElement.scrollHeight});
      }
      return {samples,fonts:document.fonts.status,position:getComputedStyle(hero).position};
    });
    await test.info().attach('firefox-cadastro-capture-stability.json',{body:JSON.stringify(settled,null,2),contentType:'application/json'});
    expect(settled.fonts).toBe('loaded');
    expect(settled.position).toBe('sticky');
    const last=settled.samples.slice(-3);
    for(const sample of last){
      expect(sample.scrollX).toBe(0);
      expect(sample.scrollY).toBe(0);
      expect(Math.abs(sample.top),'Painel sticky no topo').toBeLessThanOrEqual(1);
      expect(sample).toEqual(last[0]);
    }
  }
  // Em Chromium móvel, o formulário longo pode deixar o rodapé fora dos tiles
  // já pintados após a navegação. Pré-pintar a região e restaurar o scroll
  // estabiliza a captura sem alterar DOM, estilos, escala ou referência.
  if(fullPage && test.info().project.name==='android-chromium' && filename==='CV-PER-003-dados-pessoais.png'){
    const settled=await page.evaluate(async()=>{
      const frames=async()=>{for(let i=0;i<3;i++)await new Promise<void>(resolve=>requestAnimationFrame(()=>resolve()));};
      const geometry=()=>{
        const el=document.querySelector('.scenario');
        if(!el)throw new Error('Painel de cenário ausente');
        const r=el.getBoundingClientRect();
        return JSON.stringify({width:document.documentElement.scrollWidth,height:document.documentElement.scrollHeight,top:r.top+window.scrollY,left:r.left,boxWidth:r.width,boxHeight:r.height,viewportWidth:window.innerWidth,viewportHeight:window.innerHeight});
      };
      const before=geometry();
      window.scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'});
      await frames();
      const panel=document.querySelector('.scenario');
      if(!panel)throw new Error('Painel de cenário ausente');
      const elements=[panel,...panel.querySelectorAll('select,option,small,p,label,span')];
      const fontSpecs=[...new Set(elements.map(el=>{
        const c=getComputedStyle(el);
        return c.fontStyle+' '+c.fontWeight+' '+c.fontSize+' '+c.fontFamily;
      }))];
      await Promise.all(fontSpecs.map(font=>document.fonts.load(font,panel.textContent||' ')));
      await document.fonts.ready;
      const samples=[];
      for(let i=0;i<8;i++){
        await new Promise<void>(resolve=>requestAnimationFrame(()=>resolve()));
        samples.push(JSON.stringify(elements.map(el=>{
          const r=el.getBoundingClientRect();
          return [r.x,r.y,r.width,r.height,getComputedStyle(el).fontFamily];
        })));
      }
      const footerStable=samples.slice(-4).every(sample=>sample===samples[samples.length-1]);
      const reachedEnd=Math.abs(document.documentElement.scrollHeight-window.innerHeight-window.scrollY)<=1;
      await document.fonts.ready;
      window.scrollTo({top:0,behavior:'instant'});
      await frames();
      const after=geometry();
      return {before,after,reachedEnd,footerStable,fontSpecs,samples,scrollY:window.scrollY,scrollX:window.scrollX,fonts:document.fonts.status};
    });
    expect(settled.footerStable,'Geometria do rodapé estável').toBe(true);
    expect(settled.reachedEnd,'Pré-pintura alcançou o rodapé').toBe(true);
    expect(settled.scrollY,'Captura começa no topo').toBe(0);
    expect(settled.scrollX).toBe(0);
    expect(settled.fonts).toBe('loaded');
    expect(settled.after,'Geometria preservada durante estabilização').toBe(settled.before);
    await test.info().attach('android-capture-stability.json',{body:JSON.stringify(settled,null,2),contentType:'application/json'});
  }
  await expect(page).toHaveScreenshot(filename,{fullPage,animations:'disabled',caret:'hide',scale:'css',threshold:0.2,maxDiffPixels:0,timeout:15000});
}
