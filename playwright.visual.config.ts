import { defineConfig } from '@playwright/test';
import base from './playwright.config';
const candidates=process.env.VISUAL_CANDIDATES==='1';
export default defineConfig({
  ...base,
  testDir:'./e2e/visual',
  outputDir:'visual-results',
  snapshotPathTemplate: candidates ? '{testDir}/../visual-candidates/{projectName}/{arg}{ext}' : '{testDir}/../visual-baselines/{projectName}/{arg}{ext}',
  updateSnapshots: candidates ? 'all' : 'none',
  timeout:60000,
  reporter:[['list'],['html',{outputFolder:'visual-report',open:'never'}],['junit',{outputFile:'visual-results/junit.xml'}], ['json',{outputFile:'visual-results/results.json'}]],
  use:{...base.use,colorScheme:'light',reducedMotion:'reduce'},
});
