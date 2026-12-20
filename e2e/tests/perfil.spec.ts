import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/home.page';
test.describe('perfil | requisitos 04',()=>{
  // Abrir Perfil; verificar gráfico e atributos. Resultado esperado: Seis atributos, três critérios de convivência e gráfico acessível.
  test("CT-PER-001 | Atributos esportivos e convivência",async({page})=>{
    const h=new HomePage(page); await h.open("#perfil");
    await expect(h.content.locator('.rating-radar')).toBeVisible(); await expect(h.content.locator('.rating-cell')).toHaveCount(6); await expect(h.content.locator('.rating-row')).toHaveCount(3);
  });
  // Selecionar Confraria; abrir histórico. Resultado esperado: Quatro registros, todos da Confraria.
  test("CT-PER-002 | Filtrar desempenho por grupo",async({page})=>{
    const h=new HomePage(page); await h.open("#perfil");
    await h.field('pf-group').selectOption('Confraria Monstra'); await h.profile('history'); await expect(h.content.locator('.profile-history article')).toHaveCount(4); await expect(h.content.locator('.profile-history article strong')).toHaveText(Array(4).fill('Confraria Monstra'));
  });
  // Selecionar primeiro ciclo e junho; abrir histórico. Resultado esperado: Dois registros de junho.
  test("CT-PER-003 | Filtros combinados por ciclo e mês",async({page})=>{
    const h=new HomePage(page); await h.open("#perfil");
    await h.field('pf-cycle').selectOption('1º ciclo de 2026'); await h.field('pf-period').selectOption('2026-06'); await h.profile('history'); await expect(h.content.locator('.profile-history article')).toHaveCount(2);
  });
  // Selecionar Fut de Domingo (antigo grupo); abrir histórico. Resultado esperado: Um registro preservado.
  test("CT-PER-004 | Histórico de grupo antigo",async({page})=>{
    const h=new HomePage(page); await h.open("#perfil");
    await h.field('pf-group').selectOption('Fut de Domingo (antigo grupo)'); await h.profile('history'); await expect(h.content.locator('.profile-history article')).toHaveCount(1); await expect(h.content.locator('.profile-history')).toContainText('Fut de Domingo (antigo grupo)');
  });
  // Editar pessoais; preencher nome e apelido; salvar e reabrir. Resultado esperado: Nome de exibição atualizado e dados mantidos durante navegação.
  test("CT-PER-005 | Editar nome e apelido",async({page})=>{
    const h=new HomePage(page); await h.open("#perfil");
    await h.profile('personal'); await h.edit('p-name','João Teste'); await h.edit('p-nickname','QA da Bola'); await h.save(); await expect(h.content.locator('.profile-hero h2')).toHaveText('QA da Bola'); await h.profile('personal'); await expect(h.field('p-name')).toHaveValue('João Teste');
  });
  // Editar pessoais; limpar nome e cidade; salvar. Resultado esperado: Erros nos campos e formulário permanece aberto.
  test("CT-PER-006 | Validar nome e cidade vazios",async({page})=>{
    const h=new HomePage(page); await h.open("#perfil");
    await h.profile('personal'); await h.edit('p-name',''); await h.edit('p-city',''); await h.save(); await expect(h.field('p-name')).toHaveAttribute('aria-invalid','true'); await expect(h.field('p-city')).toHaveAttribute('aria-invalid','true'); await expect(h.field('profile-form')).toBeVisible();
  });
  // Editar nascimento válido; salvar; reabrir pessoais. Resultado esperado: Nova data gravada e campo desabilitado.
  test("CT-PER-007 | Nascimento alterável uma única vez",async({page})=>{
    const h=new HomePage(page); await h.open("#perfil");
    await h.profile('personal'); await h.field('p-birth').fill('1994-05-18'); await h.save(); await h.profile('personal'); await expect(h.field('p-birth')).toHaveValue('1994-05-18'); await expect(h.field('p-birth')).toBeDisabled();
  });
  // Informar data de nascimento de 2020; salvar. Resultado esperado: Campo inválido, mensagem de 18 anos e formulário aberto.
  test("CT-PER-008 | Nascimento de menor bloqueado",async({page})=>{
    const h=new HomePage(page); await h.open("#perfil");
    await h.profile('personal'); await h.edit('p-birth','2020-01-01'); await h.save(); await expect(h.field('p-birth')).toHaveAttribute('aria-invalid','true'); await expect(h.field('err-p-birth')).toContainText('18 anos');
  });
  // Alterar e-mail; salvar; informar código errado e correto. Resultado esperado: Código errado impede avanço; correto salva novo e-mail.
  test("CT-PER-009 | Novo e-mail exige confirmação",async({page})=>{
    const h=new HomePage(page); await h.open("#perfil");
    await h.profile('personal'); await h.edit('p-email','novo@example.invalid'); await h.save(); await expect(h.field('p-email-code')).toBeVisible(); await h.edit('p-email-code','000000'); await h.save(); await expect(h.field('p-email-code')).toHaveAttribute('aria-invalid','true'); await h.edit('p-email-code','123456'); await h.save(); await h.profile('personal'); await expect(h.field('p-email')).toHaveValue('novo@example.invalid');
  });
  // Alterar telefone; salvar; inserir código 123456; reabrir. Resultado esperado: Telefone formatado e preservado.
  test("CT-PER-010 | Novo telefone exige confirmação",async({page})=>{
    const h=new HomePage(page); await h.open("#perfil");
    await h.profile('personal'); await h.edit('p-phone','21988887777'); await h.save(); await expect(h.field('p-phone-code')).toBeVisible(); await h.edit('p-phone-code','123456'); await h.save(); await h.profile('personal'); await expect(h.field('p-phone')).toHaveValue('(21) 98888-7777');
  });
  // Alterar posição, pé e apresentação; salvar. Resultado esperado: Novas informações visíveis no perfil.
  test("CT-PER-011 | Editar perfil esportivo",async({page})=>{
    const h=new HomePage(page); await h.open("#perfil");
    await h.profile('sport'); await h.field('p-position').selectOption('Zagueiro'); await h.field('p-foot').selectOption('Esquerdo'); await h.edit('p-bio','Perfil QA'); await h.save(); await expect(h.content).toContainText('Zagueiro'); await expect(h.content).toContainText('Esquerdo'); await expect(h.content).toContainText('Perfil QA');
  });
  // Selecionar Meia como secundária e salvar. Resultado esperado: Erro de posição diferente, sem salvar.
  test("CT-PER-012 | Impedir posições repetidas",async({page})=>{
    const h=new HomePage(page); await h.open("#perfil");
    await h.profile('sport'); await h.field('p-secondary').selectOption('Meia'); await h.save(); await expect(h.field('err-p-secondary')).toContainText('posição diferente');
  });
  // Desmarcar cidade e estatísticas; salvar; abrir visão pública. Resultado esperado: Sem cidade, desempenho, grupos, contatos ou área da conta; gráfico permanece.
  test("CT-PER-013 | Privacidade oculta estatísticas e cidade",async({page})=>{
    const h=new HomePage(page); await h.open("#perfil");
    await h.profile('privacy'); await h.content.locator('[name="showCity"]').uncheck(); await h.content.locator('[name="showStats"]').uncheck(); await h.save(); await h.profile('public'); await expect(h.content.locator('.profile-hero')).not.toContainText('Teresópolis'); await expect(h.content.getByRole('heading',{name:'Desempenho geral'})).toHaveCount(0); await expect(h.content.getByRole('heading',{name:'Meus grupos'})).toHaveCount(0); await expect(h.content.getByRole('heading',{name:'Minha conta'})).toHaveCount(0); await expect(h.content).not.toContainText('jogador@example.invalid'); await expect(h.content.locator('.rating-radar')).toBeVisible();
  });
  // Escolher nome completo e exibir grupos; salvar; abrir visão pública. Resultado esperado: Leonardo Gomes e ambos os grupos visíveis.
  test("CT-PER-014 | Privacidade permite exibir grupos e nome completo",async({page})=>{
    const h=new HomePage(page); await h.open("#perfil");
    await h.profile('privacy'); await h.field('p-display').selectOption('full'); await h.content.locator('[name="showGroups"]').check(); await h.save(); await h.profile('public'); await expect(h.content.locator('.profile-hero h2')).toHaveText('Leonardo Gomes'); await expect(h.content.locator('.profile-groups')).toContainText('Confraria Monstra'); await expect(h.content.locator('.profile-groups')).toContainText('Resenha de Domingo');
  });
  // Marcar quinta à noite e alertas; salvar; reabrir. Resultado esperado: Seleção e preferência permanecem.
  test("CT-PER-015 | Disponibilidade semanal",async({page})=>{
    const h=new HomePage(page); await h.open("#perfil");
    await h.profile('availability'); await h.content.getByRole('button',{name:'Noite quinta'}).click(); await h.content.locator('[name="availabilityAlerts"]').check(); await h.save(); await h.profile('availability'); await expect(h.content.getByRole('button',{name:'Noite quinta'})).toHaveAttribute('aria-pressed','true'); await expect(h.content.locator('[name="availabilityAlerts"]')).toBeChecked();
  });
  // Desativar check-ins e ativar peladas; salvar; reabrir. Resultado esperado: Preferências independentes preservadas.
  test("CT-PER-016 | Preferências de notificações",async({page})=>{
    const h=new HomePage(page); await h.open("#perfil");
    await h.profile('notifications'); await h.content.locator('[name="checkins"]').uncheck(); await h.content.locator('[name="games"]').check(); await h.save(); await h.profile('notifications'); await expect(h.content.locator('[name="checkins"]')).not.toBeChecked(); await expect(h.content.locator('[name="games"]')).toBeChecked();
  });
  // Abrir avaliações; denunciar primeira; confirmar. Resultado esperado: Status Denúncia registrada; segunda ainda disponível.
  test("CT-PER-017 | Denunciar avaliação",async({page})=>{
    const h=new HomePage(page); await h.open("#perfil");
    await h.profile('reviews'); await h.content.locator('[data-action="p-report"][data-id="r1"]').click(); await h.dialogAct('p-report-confirm'); await expect(h.content).toContainText('Denúncia registrada'); await expect(h.content.locator('[data-action="p-report"][data-id="r2"]')).toBeVisible();
  });
  // Informar código inválido e senhas válidas; corrigir código; salvar. Resultado esperado: Código inválido bloqueia; confirmação válida retorna ao perfil com sucesso.
  test("CT-PER-018 | Alteração simulada de senha",async({page})=>{
    const h=new HomePage(page); await h.open("#perfil");
    await h.profile('security'); await h.edit('p-code','000000'); await h.edit('p-pass','SenhaFicticia123!'); await h.edit('p-pass2','SenhaFicticia123!'); await h.save(); await expect(h.field('p-code')).toHaveAttribute('aria-invalid','true'); await h.edit('p-code','123456'); await h.save(); await expect(h.content.locator('.profile-hero')).toBeVisible(); await expect(h.toast).toContainText('Senha alterada na simulação');
  });
  // Abrir Meu plano e assinaturas. Resultado esperado: Free gratuito e contratação simulada, nenhuma cobrança real.
  test("CT-PER-019 | Área de plano sem cobrança real",async({page})=>{
    const h=new HomePage(page); await h.open("#perfil");
    await h.profile('plan'); await expect(h.field('pl-current')).toHaveText('Free'); await expect(h.content).toContainText('nenhum dado bancário ou cobrança real');
  });
  // Abrir Perfil e editar dados pessoais; verificar largura. Resultado esperado: Sem overflow horizontal do documento nas duas telas.
  test("CT-PER-020 | Responsividade do perfil",async({page})=>{
    const h=new HomePage(page); await h.open("#perfil");
    await h.widthOK(); await h.profile('personal'); await h.widthOK();
  });
});
