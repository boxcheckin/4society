# Tela 15.2 — ciclos, renovação e alterações

Base homologada automática: commit 7ec94de40bcb4d02cd602f65bb6529221a653b4d, [pipeline 50640907095](https://github.com/boxcheckin/4society/actions/runs/50640907095): 1.032 funcionais, 260 visuais, 352 acessibilidade e 48 smoke; gate aprovado. Novas capturas da Tela 15 seguem como evidências de revisão, sem substituir baselines anteriores.

## Requisitos implementados

| Regra | Comportamento | Casos principais |
|---|---|---|
| RN15-11 | Início na contratação; dia original preservado após meses curtos | CT-PLA-012 |
| RN15-12 | Renovação automática simulada; uma cobrança por competência | CT-PLA-013 |
| RN15-13 | Desativar e reativar com confirmação explícita | CT-PLA-014, 024 |
| RN15-14–15 | Upgrade imediato, proporcional em centavos e data preservada | CT-PLA-016, 022 |
| RN15-16 | Downgrade apenas no próximo ciclo; removível | CT-PLA-017, 021 |
| RN15-17 | Cancelar mantém benefícios até fim do período pago | CT-PLA-015 |
| RN15-18 | Tolerância de teste configurável por cenário | CT-PLA-018 |
| RN15-19 | Suspensão e regularização preservam dados e histórico | CT-PLA-018–019 |
| RN15-20 | Cobranças, avisos e estado de leitura persistentes | CT-PLA-020 |

CT-PLA-023 verifica falha de armazenamento sem falsa confirmação. CT-PLA-025 rejeita oferta obsoleta. CA-PLA-003–004 verificam acessibilidade, reflow e capturas da gestão, upgrade e cobranças. O CT-PLA-011 continua impedindo recompra do mesmo plano; a opção de upgrade passa a estar habilitada.

## Decisões técnicas para revisão

- Proporcional = diferença entre mensalidades × fração exata de tempo restante no ciclo, arredondada para centavos. A descrição do cálculo e o total aparecem antes do aceite.
- Upgrade de 5 para 10 acrescenta a diferença de 5 participações ao saldo disponível; não repõe cotas já usadas e mantém vencimento.
- Renovação repõe somente a cota mensal; participações avulsas e históricos ficam preservados. Lotes e integração com candidaturas continuam no escopo da 15.3.
- Desativar a renovação remove mudanças de plano agendadas, informado antes do aceite.
- Reativação após inadimplência cobra uma nova mensalidade simulada e inicia novo ciclo na data da regularização. A tentativa anterior permanece no histórico, marcada regularizada.
- Tolerância padrão de QA: zero dias, sem fixar uma política comercial. Configuração via localStorage, chave `4society.qa.plans.billing.<cenario>`, objeto `{"graceDays":3,"outcome":"failed"}`. Aceita dias inteiros de 0 a 365; ausência de configuração usa `{"graceDays":0,"outcome":"paid"}`. Essa configuração não aparece como ferramenta administrativa para jogadores.
- Durante a pendência e suspensão, a nova cota mensal só é liberada após pagamento. Nenhuma diária, dado ou avulsa de grupo é alterada.
- O processamento ocorre ao abrir esta área no protótipo. Não há servidor, agendamento em segundo plano ou cobrança real.
- Dados locais da 15.1 são migrados em leitura, preservando aquisições e criando o histórico de cobranças correspondente.
- Guardas de contexto, consentimento, estado e revisão da oferta atuam na simulação. Segurança e transações reais dependem do backend.

## Auditoria e pendências

QA-AUD-040: cobertura parcial de upgrade/downgrade e preservação do uso já feito; reservas e capacidade dependem das etapas seguintes. QA-AUD-038–039 e 042 (convites, lotes, restituições e reservas) continuam na 15.3. QA-AUD-041 (experiência de grupo) fica na 15.4; QA-AUD-043 e 052–057 dependem dos respectivos cupons, concorrência, indicação e contestações. QA-AUD-050–051: quantidade existente, reflow, toque e quatro projetos. QA-AUD-058: integração do saldo compartilhado com candidaturas ainda pendente. As regras RN15-30, 36 e 37 continuam aguardando decisão e não foram presumidas.

Nenhuma tolerância visual, referência homologada, retry, skip ou critério de gate foi alterado. A submissão deste código à regressão não equivale à homologação dos seus resultados.


## Revisão das evidências

A primeira regressão da 15.2 encontrou apenas CT-PLA-009 no Firefox: uma medida de 43,99997 px. A correção aumenta os botões locais para 46 px, mantendo a exigência dos testes em 44 px. A revisão das capturas também levou a subabas que cabem em 320 px, remoção do título duplicado no modal e aplicação do botão escuro no escopo da assinatura.

O axe registrou revisão manual de contraste em elementos do modal porque não conseguiu determinar o fundo por sobreposição. Nas capturas inspecionadas de iPhone e Android, os textos estão legíveis e sem obstrução: texto #3f544a sobre branco tem contraste 8,14:1; título e consentimento usam #0b0d0c sobre branco. Nenhuma regra automática foi suprimida e o toast foi mantido nas auditorias.


A regressão de 0176294 encontrou uma variação de rasterização do rodapé auxiliar no CV-AGE-006 desktop Chromium. O comparativo de 1920×1080 é idêntico fora de x29 y991 largura82 altura42. Foi reutilizada a exceção de rodapé autorizada pelo responsável, limitada ao caso/navegador e registrada em `e2e/visual/review-auxiliary-text-exceptions.md`; referências e tolerância não foram alteradas. Isso não constitui uma falha da contratação ou mudança na Agenda.
