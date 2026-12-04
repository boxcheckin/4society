import { expect, type Page } from '@playwright/test';
export class HomePage {
  constructor(readonly page: Page) {}
  async open(hash = '') { await this.page.goto('./home.html'+hash); }
  get content() { return this.page.locator('#content'); }
  get dialog() { return this.page.locator('#dialog'); }
  get body() { return this.page.locator('#dialog-body'); }
  get toast() { return this.page.locator('#toast'); }
  field(id:string) { return this.page.locator('#'+id); }
  action(name:string, attrs='') { return this.content.locator('[data-action="'+name+'"]'+attrs); }
  button(name:string) { return this.content.getByRole('button',{name,exact:true}); }
  async act(name:string, attrs='') { await this.action(name,attrs).click(); }
  async dialogAct(name:string) { await this.body.locator('[data-action="'+name+'"]').click(); }
  async close() { await this.dialog.locator('.close').click(); await expect(this.dialog).toBeHidden(); }
  async scenario(s:string) { await this.field('scenario').selectOption(s); }
  async nav(tab:string) { await this.page.locator('nav:visible [data-action="nav"][data-tab="'+tab+'"]').click(); }
  async mode(mode:string) { await this.page.locator('#tabs [data-mode="'+mode+'"]').click(); }
  game(id='g1') { return this.content.locator('article.game-card[data-id="'+id+'"]'); }
  async gameAct(action:string,id='g1') { await this.game(id).locator('button[data-action="'+action+'"]').click(); }
  async confirmed(n:number,id='g1') { await expect(this.game(id).getByRole('progressbar')).toHaveAttribute('aria-valuenow',String(n)); }
  async roster(id='g1') { await this.gameAct('roster',id); await expect(this.dialog).toBeVisible(); }
  async cancel(id='g1') { await this.gameAct('game-details',id); await this.dialogAct('cancel-game'); await this.dialogAct('cancel-confirm'); }
  async group(id=0) { await this.nav('Grupos'); await this.act('g-open','[data-group="'+id+'"]'); }
  async groupTab(tab:string) { await this.content.getByRole('tab',{name:tab,exact:true}).click(); }
  async profile(section:string) { await this.act('p-'+section); }
  async save() { await this.content.locator('#profile-form button[type=submit]').click(); }
  async edit(id:string,value:string) { await this.field(id).fill(value); await this.field(id).press('Tab'); }
  async widthOK() { expect(await this.page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1)).toBe(true); }
}
