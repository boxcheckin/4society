import { test, expect } from '@playwright/test';
import { CadastroPage } from '../pages/cadastro.page';
import { jogador, dataReferencia } from '../fixtures/jogadores';

// Derive boundary inputs from the same frozen clock used by CadastroPage.
function referenceBirth(yearOffset: number, dayOffset = 0) {
  const d = new Date(dataReferencia);
  d.setUTCFullYear(d.getUTCFullYear() + yearOffset);
  d.setUTCDate(d.getUTCDate() + dayOffset);
  return d.toISOString().slice(0,10).split('-').reverse().join('/');
}
function fixtureAge() {
  const [day, month, year] = jogador.nascimento.split('/').map(Number);
  const d = dataReferencia;
  return d.getUTCFullYear() - year - Number(d.getUTCMonth()+1 < month || (d.getUTCMonth()+1 === month && d.getUTCDate() < day));
}

test.describe('Cadastro | requisitos 01',()=>{
  test.beforeEach(async({page})=>{await new CadastroPage(page).open()});
  test('CT-CAD-001 @smoke | cadastro completo com aceite',async({page})=>{
    const cad=new CadastroPage(page);
    await cad.privacidade();
    await expect(cad.campo('finish')).toBeDisabled();
    await cad.campo('terms').check();
    await expect(cad.campo('finish')).toBeEnabled();
    await cad.campo('finish').click();
    await expect(page.getByRole('heading',{name:'Conta criada com sucesso!'})).toBeVisible();
    await expect(cad.campo('success-preview')).toContainText('João Teste');
    await cad.campo('go-home').click();
    await expect(cad.campo('welcome')).toHaveText('Fala, Juninho QA!');
  });
  test('CT-CAD-002 | avanço bloqueado sem dados obrigatórios',async({page})=>{
    const cad=new CadastroPage(page);
    await cad.continuar();
    await expect(cad.erro('fullname')).toContainText('nome e sobrenome');
    await expect(cad.erro('birth')).toBeVisible();
    await expect(cad.erro('email')).toBeVisible();
    await expect(cad.campo('step1')).toBeHidden();
  });
  test('CT-CAD-003 | menor de 18 anos por um dia',async({page})=>{
    const cad=new CadastroPage(page);
    await cad.pessoais({birth:referenceBirth(-18,1)});
    await expect(cad.erro('birth')).toContainText('18 anos completos');
    await cad.continuar();
    await expect(cad.campo('step0')).toBeVisible();
  });
  test('CT-CAD-004 | exatamente 18 anos',async({page})=>{
    const cad=new CadastroPage(page);
    await cad.pessoais({birth:referenceBirth(-18)});
    await cad.continuar();
    await expect(cad.campo('step1')).toBeVisible();
  });
  for(const [id,date,message] of [['005','32/05/1987','Dia inválido'],['006','18/13/1987','Mês inválido'],['007','29/02/2001','28 dias'],['008','01/01/1899','Ano inválido'],['009',referenceBirth(0,1),'futuro']]){
    test('CT-CAD-'+id+' | data inválida '+date,async({page})=>{
      const cad=new CadastroPage(page);
      await cad.preencherCampo('birth',date);
      await expect(cad.erro('birth')).toContainText(message);
    });
  }
  test('CT-CAD-010 | expansão de ano abreviado',async({page})=>{
    const cad=new CadastroPage(page);
    await cad.preencherCampo('birth','18/05/87');
    await expect(cad.campo('birth')).toHaveValue('18/05/1987');
    await cad.preencherCampo('birth','18/05/04');
    await expect(cad.campo('birth')).toHaveValue('18/05/2004');
    await expect(cad.erro('birth')).toHaveCount(0);
  });
  test('CT-CAD-011 | telefone e máscara',async({page})=>{
    const cad=new CadastroPage(page);
    await cad.preencherCampo('phone','2199999');
    await expect(cad.erro('phone')).toContainText('11 dígitos');
    await cad.preencherCampo('phone',jogador.celular);
    await expect(cad.campo('phone')).toHaveValue('(21) 99999-0000');
    await expect(cad.erro('phone')).toHaveCount(0);
  });
  test('CT-CAD-012 | e-mail inválido e correção',async({page})=>{
    const cad=new CadastroPage(page);
    await cad.preencherCampo('email','teste');
    await expect(cad.erro('email')).toContainText('e-mail válido');
    await cad.preencherCampo('email',jogador.email);
    await expect(cad.erro('email')).toHaveCount(0);
  });
  test('CT-CAD-013 | senha curta e confirmação diferente',async({page})=>{
    const cad=new CadastroPage(page);
    await cad.preencherCampo('password','123');
    await expect(cad.erro('password')).toContainText('8 caracteres');
    await cad.preencherCampo('password',jogador.senha);
    await cad.preencherCampo('confirm','Diferente123');
    await expect(cad.erro('confirm')).toContainText('iguais');
    await cad.preencherCampo('confirm',jogador.senha);
    await expect(cad.erro('confirm')).toHaveCount(0);
  });
  for(const [id,provider] of [['014','Google'],['015','Apple']]){
    test('CT-CAD-'+id+' | cadastro social sem senha '+provider,async({page})=>{
      const cad=new CadastroPage(page);
      await page.getByRole('button',{name:provider,exact:true}).click();
      await expect(cad.campo('password')).toBeHidden();
      await expect(cad.campo('password')).toBeDisabled();
      await cad.pessoais({social:true});
      await cad.continuar();
      await expect(cad.campo('step1')).toBeVisible();
    });
  }
  test('CT-CAD-016 | etapas não permitem ignorar campos obrigatórios',async({page})=>{
    const cad=new CadastroPage(page);
    await page.getByRole('button',{name:'Etapa 3: Privacidade'}).click();
    await expect(cad.campo('step0')).toBeVisible();
    await cad.pessoais();
    await page.getByRole('button',{name:'Etapa 3: Privacidade'}).click();
    await expect(cad.campo('step1')).toBeVisible();
    await expect(cad.campo('foot-error')).toBeVisible();
    await expect(cad.campo('level-error')).toBeVisible();
  });
  test('CT-CAD-017 | posição secundária não repete a principal',async({page})=>{
    const cad=new CadastroPage(page);
    await cad.pessoais();await cad.continuar();
    await cad.campo('pos1').selectOption('Meia');
    await expect(cad.campo('pos2').locator('option[value="Meia"]')).toBeDisabled();
    await cad.campo('pos2').selectOption('Atacante');
    await cad.campo('pos1').selectOption('Atacante');
    await expect(cad.campo('pos2')).toHaveValue('');
  });
  test('CT-CAD-018 | voltar mantém dados anteriores',async({page})=>{
    const cad=new CadastroPage(page);
    await cad.privacidade();
    await page.getByRole('button',{name:'Etapa 1: Dados pessoais'}).click();
    await expect(cad.campo('fullname')).toHaveValue(jogador.nome);
    await expect(cad.campo('birth')).toHaveValue(jogador.nascimento);
    await page.getByRole('button',{name:'Etapa 3: Privacidade'}).click();
    await expect(cad.campo('preview-position')).toHaveText('Meia / Atacante');
  });
  test('CT-CAD-019 | prévia respeita opções de privacidade',async({page})=>{
    const cad=new CadastroPage(page);
    await cad.privacidade();
    await expect(cad.campo('preview-name')).toHaveText('João Teste');
    await cad.campo('nickchoice').check();
    await expect(cad.campo('preview-name')).toHaveText(jogador.apelido);
    await cad.campo('showcity').check();
    await cad.campo('showage').check();
    await expect(cad.campo('preview-location')).toContainText('Teresópolis');
    await expect(cad.campo('preview-location')).toContainText(fixtureAge()+' anos');
    await cad.campo('showcity').uncheck();
    await cad.campo('showage').uncheck();
    await expect(cad.campo('preview-location')).toBeEmpty();
    const preview=page.locator('.preview-body').first();
    await expect(preview).not.toContainText(jogador.email);
    await expect(preview).not.toContainText(jogador.nascimento);
  });
  test('CT-CAD-020 | apelido ausente indisponível na privacidade',async({page})=>{
    const cad=new CadastroPage(page);
    await cad.pessoais({nickname:''});await cad.continuar();await cad.esporte();await cad.continuar();
    await expect(cad.campo('nickchoice')).toBeDisabled();
  });
  test('CT-CAD-021 | termos habilitam e desabilitam conclusão',async({page})=>{
    const cad=new CadastroPage(page);
    await cad.privacidade();
    await expect(cad.campo('finish')).toBeDisabled();
    await cad.campo('terms').check();
    await expect(cad.campo('finish')).toBeEnabled();
    await cad.campo('terms').uncheck();
    await expect(cad.campo('finish')).toBeDisabled();
  });
});

test('CT-CAD-031 | Cadastro integrado à Home sem papel administrativo',async({page})=>{const c=new CadastroPage(page);await c.open();await c.privacidade();await c.campo('terms').check();await c.campo('finish').click();await c.campo('go-home').click();await c.campo('open-integrated-home').click();await expect(page).toHaveURL(/home\.html\?entry=registered/);await expect(page.locator('#greeting')).toContainText(jogador.apelido);await expect(page.locator('#tabs')).toBeHidden();});
