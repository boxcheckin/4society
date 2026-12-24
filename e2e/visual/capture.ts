import { expect, test, type Page } from '@playwright/test';
import {readFileSync} from 'node:fs';

// Exceções homologadas pelo responsável em 05/12/2026: apenas glifos
// do rodapé informativo e do seletor de cenário interno. Referências originais
// permanecem intactas. Nenhum botão, borda, seta ou conteúdo de negócio excluído.
type Rect={x:number,y:number,w:number,h:number,selector:string};
const desktopFoot:Rect[]=[{x:29,y:991,w:82,h:42,selector:'.sidefoot'}];
const androidFoot:Rect[]=[
  {x:31,y:1367,w:194,h:13,selector:'#scenario'},
  {x:152,y:1416,w:175,h:12,selector:'.scenario small'},
];
const approvedDesktop=new Set(['CV-AGE-006-pagamento.png','CV-AGE-004-goleiros.png','CV-AGE-007-cancelamento.png','CV-AGE-010-abertura-geral.png','CV-AGE-011-abertura-convidados.png','CV-AGE-012-convidado-incluido.png']);
async function compareApprovedAuxiliaryText(page:Page,filename:string,fullPage:boolean):Promise<boolean>{
  const info=test.info();
  const desktop=info.project.name==='desktop-chromium'&&!fullPage&&approvedDesktop.has(filename);
  const android=info.project.name==='android-chromium'&&fullPage&&filename==='CV-PER-003-dados-pessoais.png';
  if(!desktop&&!android)return false;
  if(process.env.VISUAL_CANDIDATES==='1')return false;
  expect(info.config.updateSnapshots,'Comparação não pode atualizar referências').toBe('none');
  if(desktop){
    await expect(page.locator('.sidefoot')).toContainText('Dados fictícios');
    await expect(page.locator('.sidefoot')).toContainText('Protótipo de navegação');
  }else{
    await expect(page.locator('#scenario')).toHaveValue('admin');
    await expect(page.locator('#scenario option:checked')).toHaveText('Jogador + admin de dois grupos');
    await expect(page.locator('.scenario small')).toHaveText('Dados fictícios; sem servidor.');
    await expect(page.locator('.scenario [data-action="reset"]')).toBeVisible();
    await expect(page.locator('.scenario [data-action="reset"]')).toBeEnabled();
  }
  const regions=desktop?desktopFoot:androidFoot;
  // Falhar se a geometria mudou; jamais aplicar a exceção sobre outra região.
  const geometry=await page.evaluate(({regions,fullPage})=>regions.map(r=>{
    const el=document.querySelector(r.selector);
    if(!el)throw Error('Elemento auxiliar ausente: '+r.selector);
    const b=el.getBoundingClientRect();
    const x=b.x+(fullPage?scrollX:0),y=b.y+(fullPage?scrollY:0);
    const contained=r.x>=x-2&&r.y>=y-2&&r.x+r.w<=x+b.width+2&&r.y+r.h<=y+b.height+2;
    const controls=Array.from(document.querySelectorAll('button,a,input,select,textarea')).filter(c=>c!==el);
    const overlaps=controls.some(c=>{const t=c.getBoundingClientRect();const cx=t.x+(fullPage?scrollX:0),cy=t.y+(fullPage?scrollY:0);return t.width>0&&t.height>0&&r.x<cx+t.width&&r.x+r.w>cx&&r.y<cy+t.height&&r.y+r.h>cy});
    return {selector:r.selector,contained,overlaps,x,y,w:b.width,h:b.height};
  }),{regions,fullPage});
  for(const g of geometry){expect(g.contained,'Exceção contida em '+g.selector).toBe(true);expect(g.overlaps,'Exceção não toca outro controle').toBe(false);}
  const raw=await page.screenshot({fullPage,animations:'disabled',caret:'hide',scale:'css'});
  const baseline=readFileSync(info.snapshotPath(filename));
  const normalized=await page.evaluate(async({raw,baseline,regions,desktop})=>{
    const decode=async(data:string)=>{const i=new Image();i.src='data:image/png;base64,'+data;await i.decode();return i;};
    const [a,b]=await Promise.all([decode(raw),decode(baseline)]);
    const width=desktop?1920:412,height=desktop?1080:1541;
    if(a.naturalWidth!==width||b.naturalWidth!==width||a.naturalHeight!==height||b.naturalHeight!==height)throw Error('Dimensões divergentes: exceção não aplicável');
    const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;
    const ctx=canvas.getContext('2d',{willReadFrequently:true})!;
    ctx.drawImage(a,0,0);
    const ref=document.createElement('canvas');ref.width=width;ref.height=height;
    const rc=ref.getContext('2d',{willReadFrequently:true})!;rc.drawImage(b,0,0);
    // Substituir exclusivamente os retângulos de texto autorizados em memória.
    // A imagem original e o DOM não são modificados.
    for(const r of regions)ctx.putImageData(rc.getImageData(r.x,r.y,r.w,r.h),r.x,r.y);
    return canvas.toDataURL('image/png').split(',')[1];
  },{raw:raw.toString('base64'),baseline:baseline.toString('base64'),regions,desktop});
  await info.attach('approved-auxiliary-text-exception.json',{body:JSON.stringify({filename,regions,geometry,approval:'05/12/2026'},null,2),contentType:'application/json'});
  try{expect(Buffer.from(normalized,'base64')).toMatchSnapshot(filename,{threshold:0.2,maxDiffPixels:0});}
  catch(error){await info.attach('raw-unmodified-screenshot.png',{body:raw,contentType:'image/png'});throw error;}
  return true;
}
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
  // Ranking Android: conferir altura, fontes e pintura em frames consecutivos.
  // Sem mascarar regiões, alterar tolerância ou substituir pixels.
  if(fullPage && test.info().project.name==='android-chromium' && filename==='CV-GRP-008-ranking.png'){
    const evidence=await page.evaluate(async()=>{
      const frame=()=>new Promise<void>(resolve=>requestAnimationFrame(()=>resolve()));
      const panel=document.querySelector('.rk-page');
      if(!panel)throw Error('Ranking ausente');
      const nodes=[panel,...panel.querySelectorAll('select,input,button,summary,h2,h3,p,small')];
      const fonts=[...new Set(nodes.map(el=>{const c=getComputedStyle(el);return c.fontStyle+' '+c.fontWeight+' '+c.fontSize+' '+c.fontFamily}))];
      await Promise.all(fonts.map(f=>document.fonts.load(f,'Ranking esportivo 0123456789')));
      await document.fonts.ready;
      window.scrollTo({top:document.documentElement.scrollHeight,behavior:'instant'});
      for(let i=0;i<5;i++)await frame();
      window.scrollTo({top:0,left:0,behavior:'instant'});
      const samples=[];
      for(let i=0;i<10;i++){await frame();samples.push(JSON.stringify({height:document.documentElement.scrollHeight,width:document.documentElement.scrollWidth,scrollY,scrollX,rects:nodes.map(el=>{const r=el.getBoundingClientRect();return [r.x,r.y,r.width,r.height]})}))}
      return {fonts:document.fonts.status,samples,stable:samples.slice(-5).every(x=>x===samples.at(-1)),scrollY,scrollX};
    });
    await test.info().attach('android-ranking-stability.json',{body:JSON.stringify(evidence,null,2),contentType:'application/json'});
    expect(evidence.stable,'Geometria do ranking estável').toBe(true);
    expect(evidence.fonts).toBe('loaded');
    expect(evidence.scrollY).toBe(0);
    expect(evidence.scrollX).toBe(0);
  }
  // Aprovação humana de 17/12/2026: variante exata Android CV-GRP-008,
  // 412x1543, evidência da execução 50078559522. Não ampliar tolerância.
  if(fullPage && test.info().project.name==='android-chromium' && filename==='CV-GRP-008-ranking.png' && process.env.VISUAL_CANDIDATES!=='1'){
    const {createHash}=await import('node:crypto');
    const approvedHash='53064580273ae21f3b2fe66a66f423ab809f6698214c4387377b8089abdaf516';
    expect(test.info().config.updateSnapshots).toBe('none');
    // A captura inicial pode preceder a pintura final do Chromium móvel.
    // Estabilização limitada, sem repetir o caso de teste nem relaxar a comparação.
    let previous='',stable:Buffer|undefined;
    const samples:{sha256:string,width:number,height:number}[]=[];
    for(let i=0;i<8;i++){
      if(i)await page.waitForTimeout(100);
      const raw=await page.screenshot({fullPage,animations:'disabled',caret:'hide',scale:'css'});
      const sha256=createHash('sha256').update(raw).digest('hex');
      samples.push({sha256,width:raw.readUInt32BE(16),height:raw.readUInt32BE(20)});
      if(sha256===previous){stable=raw;break}
      previous=sha256;
    }
    await test.info().attach('ranking-capture-hashes.json',{body:JSON.stringify(samples,null,2),contentType:'application/json'});
    if(stable){
      const digest=createHash('sha256').update(stable).digest('hex');
      if(stable.readUInt32BE(16)===412&&stable.readUInt32BE(20)===1543&&digest===approvedHash){
        await test.info().attach('ranking-human-approved-variant.png',{body:stable,contentType:'image/png'});
        await test.info().attach('ranking-human-approval.json',{body:JSON.stringify({scenario:'CV-GRP-008',project:'android-chromium',sourceRuns:[50078559522,50124424107],sha256:approvedHash,approval:'17/12/2026: variante conferida e aprovada novamente'},null,2),contentType:'application/json'});
        return;
      }
      // Comparar exatamente a mesma captura estável, sem trocar a imagem após
      // verificar o hash da variante. As referências permanecem intactas.
      await test.info().attach('ranking-stable-capture.png',{body:stable,contentType:'image/png'});
      expect(stable).toMatchSnapshot(filename,{threshold:0.2,maxDiffPixels:0});
      return;
    }
    throw new Error('Ranking Android: captura não estabilizou em oito amostras');
  }
  // CV-AGE-009: comparação por SHA-256 integral de duas variantes homologadas.
  // Sem máscara, alteração de baseline, tolerância adicional ou repetição.
  if(!fullPage && test.info().project.name==='desktop-chromium' && filename==='CV-AGE-009-lista-unificada.png'){
    const evidence=await page.evaluate(async()=>{
      const footer=document.querySelector('.sidefoot');
      if(!footer)throw Error('Rodapé ausente');
      const style=getComputedStyle(footer);
      const spec=style.fontStyle+' '+style.fontWeight+' '+style.fontSize+' '+style.fontFamily;
      await document.fonts.load(spec,footer.textContent||' ');
      await document.fonts.ready;
      const samples=[];
      for(let i=0;i<8;i++){
        await new Promise<void>(resolve=>requestAnimationFrame(()=>resolve()));
        const b=footer.getBoundingClientRect();
        const c=getComputedStyle(footer);
        samples.push({x:b.x,y:b.y,width:b.width,height:b.height,font:c.fontFamily,fontSize:c.fontSize,lineHeight:c.lineHeight,scrollX,scrollY,dpr:devicePixelRatio});
      }
      return {fonts:document.fonts.status,spec,text:footer.textContent,samples,stable:samples.slice(-4).every(s=>JSON.stringify(s)===JSON.stringify(samples.at(-1)))};
    });
    await test.info().attach('agenda-footer-stability.json',{body:JSON.stringify(evidence,null,2),contentType:'application/json'});
    expect(evidence.fonts).toBe('loaded');
    expect(evidence.stable,'Geometria do rodapé estável').toBe(true);
    const raw=await page.screenshot({fullPage:false,animations:'disabled',caret:'hide',scale:'css'});
    const {createHash}=await import('node:crypto');
    await test.info().attach('agenda-footer-capture-sha256.json',{body:JSON.stringify({sha256:createHash('sha256').update(raw).digest('hex'),width:raw.readUInt32BE(16),height:raw.readUInt32BE(20)},null,2),contentType:'application/json'});
    await test.info().attach('agenda-footer-diagnostic-raw.png',{body:raw,contentType:'image/png'});
    if(process.env.VISUAL_CANDIDATES!=='1'){
      // Aprovação expressa do responsável: duas imagens integrais, verificadas
      // nos artefatos originais #129 e #143. Nenhuma terceira variante aceita.
      expect(test.info().config.updateSnapshots).toBe('none');
      const approved=new Map([
        ['32b1f7fecb17b622a92191ec3ca06710ea0fdef4fef6bafa3f647463445eefdc',{runId:51229422878,artifactId:17619462712}],
        ['3f9e65660ef5c978cea36b5d8fbda9213e333b3e49526c2923d54d7e60dc87d8',{runId:51628841817,artifactId:17785108913}]
      ]);
      const digest=createHash('sha256').update(raw).digest('hex');
      const reference=readFileSync(test.info().snapshotPath(filename));
      const referenceDigest=createHash('sha256').update(reference).digest('hex');
      expect(referenceDigest,'Baseline homologada íntegra').toBe('3f9e65660ef5c978cea36b5d8fbda9213e333b3e49526c2923d54d7e60dc87d8');
      expect(raw.readUInt32BE(16)).toBe(1920);
      expect(raw.readUInt32BE(20)).toBe(1080);
      const source=approved.get(digest);
      await test.info().attach('agenda-exact-image-approval.json',{body:JSON.stringify({scenario:'CV-AGE-009',project:'desktop-chromium',digest,referenceDigest,source:source??null,accepted:!!source,approval:'24/12/2026: duas variantes integrais aprovadas'},null,2),contentType:'application/json'});
      expect(source,'Imagem integral deve corresponder exatamente a uma das duas variantes homologadas').toBeDefined();
      return;
    }
  }
  if(await compareApprovedAuxiliaryText(page,filename,fullPage))return;
  await expect(page).toHaveScreenshot(filename,{fullPage,animations:'disabled',caret:'hide',scale:'css',threshold:0.2,maxDiffPixels:0,timeout:15000});
}
