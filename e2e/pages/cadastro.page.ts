import type { Page } from '@playwright/test';
import { jogador, dataReferencia } from '../fixtures/jogadores';
export class CadastroPage {
  constructor(readonly page: Page) {}
  async open() { await this.page.clock.setFixedTime(dataReferencia); await this.page.goto('./cadastro.html'); }
  campo(id: string) { return this.page.locator('#'+id); }
  erro(id: string) { return this.campo('error-'+id); }
  async preencherCampo(id: string, value: string) { await this.campo(id).fill(value); await this.campo(id).press('Tab'); }
  async pessoais(opts: {birth?: string; nickname?: string; social?: boolean} = {}) {
    await this.campo('fullname').fill(jogador.nome);
    await this.campo('nickname').fill(opts.nickname ?? jogador.apelido);
    await this.preencherCampo('birth',opts.birth ?? jogador.nascimento);
    await this.campo('phone').fill(jogador.celular);
    await this.campo('email').fill(jogador.email);
    await this.campo('state').selectOption(jogador.estado);
    await this.campo('city').fill(jogador.cidade);
    if (!opts.social) {
      await this.campo('password').fill(jogador.senha);
      await this.campo('confirm').fill(jogador.senha);
    }
  }
  async continuar() { await this.page.locator('[data-next]:visible').click(); }
  async esporte() {
    await this.campo('pos1').selectOption(jogador.posicao);
    await this.campo('pos2').selectOption(jogador.secundaria);
    await this.page.locator('label[for="footr"]').click();
    await this.page.locator('.level').filter({ hasText: 'Intermediário' }).click();
    await this.campo('bio').fill(jogador.bio);
  }
  async privacidade() { await this.pessoais(); await this.continuar(); await this.esporte(); await this.continuar(); }
}
