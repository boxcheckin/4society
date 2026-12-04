import { readFileSync, appendFileSync } from 'node:fs';
function validateReport(report,policy,suite){
  const expected=policy.suites[suite],projects=policy.projects;
  if(!Array.isArray(expected)||expected.length===0||new Set(expected).size!==expected.length)throw Error("Política de casos inválida");
  if(!Array.isArray(projects)||projects.length!==4||new Set(projects).size!==4)throw Error("Política de ambientes inválida");
  if(!Array.isArray(report.suites)||!Array.isArray(report.errors)||report.errors.length)throw Error("Relatório ausente, inválido ou com erros globais");
  const seen=new Map(projects.map(p=>[p,new Set()]));
  const walk=s=>{
    for(const spec of s.specs??[]){
      const id=String(spec.title??"").match(/\b(?:CT|CV|CA)-[A-Z]+-\d{3}\b/)?.[0];
      if(!id||!expected.includes(id))throw Error("Cenário não catalogado: "+spec.title);
      if(!Array.isArray(spec.tests)||!spec.tests.length)throw Error("Cenário sem execução: "+id);
      for(const t of spec.tests){
        const project=t.projectName;
        if(!seen.has(project))throw Error("Ambiente inesperado: "+project);
        if(seen.get(project).has(id))throw Error("Execução duplicada: "+project+" "+id);
        if(t.expectedStatus!=="passed"||t.status!=="expected"||t.results?.length!==1||t.results[0].status!=="passed"||t.results[0].retry!==0)throw Error("Execução não aprovada na primeira tentativa: "+project+" "+id);
        seen.get(project).add(id);
      }
    }
    for(const child of s.suites??[])walk(child);
  };
  for(const s of report.suites)walk(s);
  for(const [project,found] of seen){const missing=expected.filter(id=>!found.has(id));if(missing.length)throw Error("Cenários obrigatórios ausentes em "+project+": "+missing.join(", "));}
  const total=expected.length*projects.length;
  if(!report.stats||report.stats.expected!==total||report.stats.skipped!==0||report.stats.unexpected!==0||report.stats.flaky!==0)throw Error("Totais do relatório não correspondem à política");
  return {suite,total,projects:Object.fromEntries([...seen].map(([p,v])=>[p,v.size]))};
}
function selfTest(){
  const policy={projects:["p1","p2","p3","p4"],suites:{functional:["CT-X-001","CT-X-002"]}};
  const sample=()=>({errors:[],stats:{expected:8,skipped:0,unexpected:0,flaky:0},suites:[{suites:[{specs:policy.suites.functional.map(id=>({title:id+" | teste",tests:policy.projects.map(projectName=>({projectName,status:"expected",expectedStatus:"passed",results:[{status:"passed",retry:0}]}))}))}]}]});
  const first=r=>r.suites[0].suites[0].specs[0].tests[0];
  if(validateReport(sample(),policy,"functional").total!==8)throw Error("Self-test válido falhou");
  const negatives=[
    ["pulou",r=>{first(r).results[0].status="skipped"}],
    ["falhou",r=>{first(r).results[0].status="failed"}],
    ["cancelado",r=>{first(r).results[0].status="interrupted"}],
    ["sem resultado",r=>{first(r).results=[]}],
    ["retry",r=>{first(r).results.push({status:"passed",retry:1})}],
    ["falha esperada",r=>{first(r).expectedStatus="failed"}],
    ["ambiente ausente",r=>{r.suites[0].suites[0].specs[0].tests.pop()}],
    ["cenário ausente",r=>{r.suites[0].suites[0].specs.pop()}],
    ["duplicado",r=>{r.suites[0].suites[0].specs[0].tests.push(first(r))}],
    ["erro global",r=>{r.errors.push({message:"erro"})}],
    ["total incorreto",r=>{r.stats.expected=7}],
    ["cenário não catalogado",r=>{r.suites[0].suites[0].specs[0].title="CT-X-999"}],
    ["ambiente não catalogado",r=>{first(r).projectName="outro"}],
    ["flaky",r=>{r.stats.flaky=1}]
  ];
  for(const [name,mutate] of negatives){const r=sample();mutate(r);let rejected=false;try{validateReport(r,policy,"functional")}catch{rejected=true}if(!rejected)throw Error("Self-test não bloqueou: "+name);}
  return 1+negatives.length;
}
const [suite,path]=process.argv.slice(2);
if(suite==='--self-test'){console.log('Quality Gate: '+selfTest()+' testes da política aprovados');process.exit(0);}
try{
  const policy=JSON.parse(readFileSync('e2e/quality/policy.json','utf8'));
  if(suite==='--baseline'){
    const manifest=JSON.parse(readFileSync('e2e/visual-baselines/APPROVED.json','utf8'));
    if(manifest.manifestSha256!==policy.approvedBaselineManifestSha256||manifest.imageCount!==policy.suites.visual.length*policy.projects.length)throw Error('Referências não correspondem à política homologada');
    console.log('Manifesto corresponde à política; integridade dos PNGs será verificada pelo runner visual.');
  } else {
    const report=JSON.parse(readFileSync(path,'utf8'));
    const result=validateReport(report,policy,suite);
    const line='QUALITY_GATE '+JSON.stringify({commit:process.env.GITHUB_SHA??'local',...result});
    console.log(line);
    if(process.env.GITHUB_STEP_SUMMARY)appendFileSync(process.env.GITHUB_STEP_SUMMARY,'\n'+line+'\n');
  }
}catch(error){console.error(suite==='smoke'?'SMOKE REPROVADO:':'PUBLICAÇÃO BLOQUEADA:',error.message);process.exit(1);}
