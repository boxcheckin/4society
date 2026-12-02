import { defineConfig } from '@playwright/test';
import base from './playwright.config';
export default defineConfig({
  ...base,
  testDir:'./e2e',
  testMatch:['**/*.visual.spec.ts','**/*.a11y.spec.ts'],
  metadata:{accessibilityAudit:true},
  outputDir:'a11y-results',
  timeout:90000,
  reporter:[['list'],['html',{outputFolder:'a11y-report',open:'never'}],['junit',{outputFile:'a11y-results/junit.xml'}], ['json',{outputFile:'a11y-results/results.json'}]],
  use:{...base.use,colorScheme:'light'},
});
