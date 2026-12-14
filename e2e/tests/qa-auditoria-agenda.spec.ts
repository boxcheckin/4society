import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/home.page';

test('QA-AUD-008 | convidante identificado junto ao nome na fila', async ({ page }) => {
  const h = new HomePage(page);
  await h.open('#agenda');
  await h.page.locator('#ag-demo-panel summary').click();
  await h.field('ag-demo').selectOption('priority-wait');
  await h.game('g1').locator('button[data-action="ag-roster"]').last().click();
  await h.body.locator('button[data-action="ag-guest-add"]').click();
  await h.field('ag-guest-name').fill('Amigo Auditoria');
  await h.body.getByRole('button', { name: 'Adicionar à lista', exact: true }).click();
  const row = h.body.locator('[data-roster-block="guests"] .roster-row').filter({ hasText: 'Amigo Auditoria' });
  await expect(row).toHaveCount(1);
  // Known discrepancy in prototype; unexpected pass requires reviewing this marker.
  test.fail(true, 'QA-AUD-008: current prototype renders inviter in a separate note');
  await expect(row.locator('.roster-name')).toHaveText(/^Amigo Auditoria\s*\([^()]+\)$/);
});
