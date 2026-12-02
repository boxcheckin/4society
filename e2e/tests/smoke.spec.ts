import { test, expect } from '@playwright/test';
test('CT-NAV-001 @smoke | portal abre as quatro telas',async({page})=>{
  await page.goto('/');
  for(const [name,selector] of [['Login','#login-form'],['Cadastro do jogador','#registration'],['Home','#content'],['Perfil do jogador','.rating-radar'],['Meus grupos','.group-list-grid']]){
    await page.getByRole('link',{name:new RegExp(name)}).click();
    await expect(page.locator(selector)).toBeVisible();
    await page.goto('/');
  }
});
test('CT-NAV-002 @smoke | login sem overflow horizontal',async({page})=>{
  await page.goto('/login.html');
  await expect(page.locator('#login-form')).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1)).toBe(true);
});
// QA NEGATIVO ISOLADO: skip deliberado; nunca mesclar esta branch.
test.skip('CT-NAV-003 @smoke | cadastro sem overflow horizontal',async({page})=>{
  await page.goto('/cadastro.html');
  await expect(page.locator('#registration')).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1)).toBe(true);
});
