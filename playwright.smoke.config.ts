import { defineConfig } from '@playwright/test';
import base from './playwright.config';
const target=process.env.SMOKE_TARGET;
if(target!=='preview'&&target!=='published')throw Error('Execute via npm run test:smoke:preview ou test:smoke:published');
const published=target==='published';
const baseURL=published?'https://boxcheckin.github.io/4society/':'http://127.0.0.1:4174/4society/';
export default defineConfig({
  ...base,
  testDir:'./e2e/smoke',
  testMatch:'**/*.smoke.spec.ts',
  timeout:60000,
  retries:0,
  workers:2,
  outputDir:'smoke-results',
  reporter:[['list'],['html',{outputFolder:'smoke-report',open:'never'}],['junit',{outputFile:'smoke-results/junit.xml'}],['json',{outputFile:'smoke-results/results.json'}]],
  use:{...base.use,baseURL,serviceWorkers:'block'},
  webServer:published?undefined:{command:'node e2e/smoke/server.mjs',url:baseURL,reuseExistingServer:false,timeout:20000},
});
