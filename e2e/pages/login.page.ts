import type { Page } from '@playwright/test';
export class LoginPage {
  constructor(readonly page: Page) {}
  async open() { await this.page.goto('./login.html'); }
  get form() { return this.page.locator('#login-form'); }
  get email() { return this.form.getByLabel('E-mail', { exact: true }); }
  get senha() { return this.form.locator('#password'); }
  get entrar() { return this.form.getByRole('button', { name: 'Entrar', exact: true }); }
  async preencher(email: string, senha: string) { await this.email.fill(email); await this.senha.fill(senha); }
  async login(email: string, senha: string) { await this.preencher(email,senha); await this.entrar.click(); }
}
