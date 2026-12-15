import {test,expect,type Page} from '@playwright/test';
import {HomePage} from '../pages/home.page';
async function agenda(page:Page,scenario?:string){
 const h=new HomePage(page);await h.open('#agenda');
 if(scenario){await h.content.locator('#ag-demo-panel summary').click();await h.field('ag-demo').selectOption(scenario);}
 return h;
}
const control=(h:HomePage,a:string)=>h.content.locator('button[data-action="ag-'+a+'"]');
async function admin(h:HomePage,a:string){
 const p=h.content.locator('#ag-demo-panel');
 if(!(await p.evaluate(e=>(e as HTMLDetailsElement).open)))await p.locator('summary').click();
 await control(h,a).first().click();
}
const game=(h:HomePage,a:string)=>h.game().locator('button[data-action="ag-'+a+'"]').last();

test('CT-AUD-001 | QA-AUD-005 | dois contatos exigem dois códigos; cancelar preserva dados',async({page})=>{
 const h=new HomePage(page);await h.open('#perfil');await h.profile('personal');
 const email=await h.field('p-email').inputValue(),phone=await h.field('p-phone').inputValue();
 async function change(){await h.edit('p-email','auditoria@example.invalid');await h.edit('p-phone','21988887777');await h.save();await expect(h.field('p-email-code')).toBeVisible();await expect(h.field('p-phone-code')).toBeVisible();}
 await change();await h.edit('p-email-code','123456');await h.edit('p-phone-code','000000');await h.save();
 await expect(h.field('p-phone-code')).toHaveAttribute('aria-invalid','true');
 await h.content.locator('#profile-form').getByRole('button',{name:'Voltar',exact:true}).click();await h.profile('personal');await expect(h.field('p-email')).toHaveValue(email);await expect(h.field('p-phone')).toHaveValue(phone);
 await change();await h.edit('p-email-code','000000');await h.edit('p-phone-code','123456');await h.save();
 await expect(h.field('p-email-code')).toHaveAttribute('aria-invalid','true');
 await h.edit('p-email-code','123456');await h.save();await h.profile('personal');
 await expect(h.field('p-email')).toHaveValue('auditoria@example.invalid');await expect(h.field('p-phone')).toHaveValue('(21) 98888-7777');
});
test('CT-AUD-002 | QA-AUD-012 | reserva em análise permanece ao navegar e confirma uma vaga',async({page})=>{
 const h=await agenda(page,'payment');await game(h,'start').click();await h.confirmed(14);
 await game(h,'payment').click();await h.dialogAct('ag-receipt');
 await expect(h.game()).toContainText('1 reservada');await h.nav('Início');await h.nav('Agenda');
 await h.confirmed(14);await expect(h.game()).toContainText('Aguardando confirmação do ADM');await expect(control(h,'expire')).toHaveCount(0);
 await admin(h,'approve');await h.confirmed(15);await expect(h.game()).toContainText('Pagamento: Confirmado');
 await expect(h.game()).not.toContainText('1 reservada');await expect(control(h,'approve')).toHaveCount(0);await expect(control(h,'manual-paid')).toHaveCount(0);
 await h.nav('Início');await h.nav('Agenda');await h.confirmed(15);
});
test('CT-AUD-003 | QA-AUD-035 | devolução não excede saldo e auditoria registra somente valores válidos',async({page})=>{
 const h=await agenda(page);await game(h,'start').click();await admin(h,'manual-paid');await expect(control(h,'manual-paid')).toHaveCount(0);
 await admin(h,'cancel-game');await admin(h,'refund');
 const value=h.field('ag-refund-value'),reason=h.field('ag-refund-reason'),save=h.body.getByRole('button',{name:'Registrar devolução simulada'});
 await expect(value).toHaveAttribute('max','20');await value.fill('7.50');await reason.fill('Parcial auditoria');await save.click();
 await expect(h.game()).toContainText('Devolução parcial');await admin(h,'refund');await expect(value).toHaveAttribute('max','12.5');
 await value.fill('12.51');await reason.fill('Excedente inválido');await save.click();await expect(h.dialog).toBeVisible();
 expect(await value.evaluate(e=>(e as HTMLInputElement).validity.rangeOverflow)).toBe(true);
 await value.fill('12.50');await reason.fill('Saldo auditoria');await save.click();
 await expect(h.game()).toContainText('Pagamento: Devolvido');await expect(control(h,'refund')).toHaveCount(0);
 await admin(h,'audit');await expect(h.body.getByText('Devolução registrada',{exact:true})).toHaveCount(2);
 await expect(h.body).toContainText('Parcial auditoria');await expect(h.body).toContainText('Saldo auditoria');await expect(h.body).not.toContainText('Excedente inválido');
});
test('CT-AUD-004 | QA-AUD-019 | avisos permanentes e expirados isolados por grupo',async({page})=>{
 const h=await agenda(page);await h.group();await h.groupTab('Avisos');
 async function publish(title:string,validity:string){await h.act('g-notice-new');await h.field('ag-notice-title').fill(title);await h.field('ag-notice-body').fill('Mensagem fictícia de auditoria');await h.field('ag-notice-validity').selectOption(validity);await h.body.getByRole('button',{name:'Publicar aviso',exact:true}).click();}
 await publish('Aviso QA permanente','none');await publish('Aviso QA temporário','7');
 await expect(h.content.getByText('Aviso QA permanente',{exact:true})).toBeVisible();await expect(h.content.getByText('Aviso QA temporário',{exact:true})).toBeVisible();
 await h.act('g-notice-clock');await expect(h.content.getByText('Aviso QA permanente',{exact:true})).toBeVisible();await expect(h.content.getByText('Aviso QA temporário',{exact:true})).toHaveCount(0);
 await h.act('g-notice-archive');await expect(h.body).toContainText('Aviso QA temporário');await expect(h.body).not.toContainText('Aviso QA permanente');
 await h.close();await h.group(1);await h.groupTab('Avisos');await expect(h.content).not.toContainText('Aviso QA permanente');await expect(h.content).not.toContainText('Aviso QA temporário');
});
test('CT-AUD-005 | QA-AUD-017 | fila existente não pode ser desabilitada',async({page})=>{
 const h=await agenda(page,'priority-wait');await game(h,'start').click();await expect(h.game()).toContainText('Na fila');
 await admin(h,'config');await h.body.locator('[name="queue"]').uncheck();await h.field('ag-config-reason').fill('Tentativa desativar fila');
 await h.body.getByRole('button',{name:'Salvar configuração simulada'}).click();await expect(h.field('ag-config-error')).toContainText('Não desabilite uma fila');
 await h.close();await expect(h.game()).toContainText('Na fila');await admin(h,'config');await expect(h.body.locator('[name="queue"]')).toBeChecked();
});
test('CT-AUD-006 | QA-AUD-050 | capacidade rejeita vazio, negativo, decimal e excesso',async({page})=>{
 const h=await agenda(page);await admin(h,'config');const value=h.field('ag-config-capacity'),original=await value.inputValue();
 await h.field('ag-config-reason').fill('Limites numéricos QA');const save=h.body.getByRole('button',{name:'Salvar configuração simulada'});
 for(const invalid of ['', '-1','15.5','101']){await value.fill(invalid);expect(await value.evaluate(e=>(e as HTMLInputElement).validity.valid),invalid).toBe(false);await save.click();await expect(h.dialog).toBeVisible();}
 await value.fill(original);expect(await value.evaluate(e=>(e as HTMLInputElement).validity.valid)).toBe(true);await save.click();await expect(h.dialog).toBeHidden();await h.confirmed(14);
});
