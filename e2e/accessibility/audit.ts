import { createRequire } from 'node:module';
import { expect, test, type Page } from '@playwright/test';
const require=createRequire(import.meta.url);
const tags=['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa'];
export async function auditAccessibility(page:Page,state:string){
  // Auditoria do estado real, sem ocultar toast, erro, modal ou região da aplicação.
  await page.evaluate(async()=>{await document.fonts.ready;});
  await page.addScriptTag({path:require.resolve('axe-core/axe.min.js')});
  const result=await page.evaluate(async tags=>{
    return await (window as any).axe.run(document,{runOnly:{type:'tag',values:tags}});
  },tags);
  const info=test.info();
  await info.attach(state+'-axe.json',{body:JSON.stringify({state,project:info.project.name,...result},null,2),contentType:'application/json'});
  // Incomplete é revisão manual, não uma aprovação automática.
  console.log('A11Y_SUMMARY '+JSON.stringify({state,project:info.project.name,rulesPassed:result.passes.length,violations:result.violations.map((v:any)=>({id:v.id,impact:v.impact,nodes:v.nodes.length})),manualReview:result.incomplete.map((v:any)=>({id:v.id,nodes:v.nodes.length}))}));
  expect(result.violations.map((v:any)=>({id:v.id,impact:v.impact,help:v.help,helpUrl:v.helpUrl,nodes:v.nodes.map((n:any)=>({target:n.target,summary:n.failureSummary}))})), 'Violações WCAG detectadas por axe-core (ver JSON anexado)').toEqual([]);
}
