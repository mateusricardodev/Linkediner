# ADR 0038 — Currículo com as correções da análise

- **Status:** Proposto
- **Data:** 2026-12-30
- **Decisores:** time LinkedIner

## Contexto

Depois de analisar o currículo (ADR 0035), o usuário pediu um botão na mesma página para gerar um currículo com as correções da análise. A página do currículo gerado mostra a espera com a mesma barra de progresso da análise.

A geração (ADR 0018, ADR 0029) só escreve o que os fatos do perfil comprovam. Parte das recomendações da análise pede dados que o LinkedIner não tem, como métricas ("inclua percentuais de redução de tempo") ou palavras-chave ausentes ("Data Governance"). Aplicar essas recomendações ao pé da letra seria inventar.

## Decisão

- **A análise orienta e não comprova.** `POST /v1/resumes` aceita `analysisId`, de uma análise pronta da própria pessoa. O currículo guarda o vínculo em `resumes.analysis_id`, que vira nulo se a análise for apagada. No worker, a geração lê a análise já decifrada e manda à IA só as melhorias, as palavras-chave ausentes e as ações de cada parte. A seção da conferência do arquivo fica de fora, porque o currículo gerado já sai no formato ATS.
- **Prompt `generate_resume` v4.** Ele mantém as regras da v3 e acrescenta:
  - aplicar o que é redação (o cargo no resumo, os verbos de ação, a ordem e as tecnologias que já estão nos fatos);
  - nunca escrever o que os fatos não têm, como números, resultados, tecnologias ou certificações;
  - usar uma palavra-chave ausente só se ela já estiver nos fatos;
  - tratar o cargo pedido pela análise como objetivo ("em busca de oportunidades como…"), nunca como o cargo atual.
- **A conferência de sempre continua valendo.** Cada frase passa por `buildResume`. O que não tiver fonte vira sugestão, que a pessoa confirma ou remove antes de aprovar (ADR 0018).
- **Tela.** Na análise de currículo, o botão "Gerar currículo com as correções" pede um currículo em português e geral, e abre a página dele. Enquanto o currículo é gerado, a página mostra a barra estimada e as frases que se revezam, como na análise. A barra só completa quando o currículo fica pronto. O "Tentar de novo" de um currículo que falhou mantém a análise.

## Avaliação

O conjunto de avaliação (`packages/ai-evals`) cobre a geração de material para vagas (`tailor_resume`), não o `generate_resume`. Rodamos uma avaliação pontual com o Gemini e um perfil sintético de estagiário de dados. A análise pedia métricas, quatro palavras-chave ausentes e o cargo "Analista de Dados". Em cinco gerações:

- nenhum número fora dos fatos;
- nenhuma das palavras-chave ausentes apareceu (Data Governance, Stakeholder Management, Data Quality);
- antes do ajuste do cargo, uma geração afirmou "Atuo como Analista de Dados", e a conferência a marcou como sugestão. Depois do ajuste, o resumo passou a dizer "Em busca de oportunidades como Analista de Dados" e manteve o cargo real.

Uma avaliação permanente do `generate_resume` com análise fica como pendência.

## Alternativas consideradas

| Alternativa | Motivo da rejeição |
|---|---|
| Aplicar todas as recomendações, inclusive métricas | Inventaria números e experiências: contraria o ADR 0018. |
| Pedir os dados que faltam antes de gerar | Mais etapas para o usuário. O fluxo de sugestões já pede o dado na revisão, frase por frase. |
| Usar só as ações marcadas no checklist | O usuário pediu "todas essas correções". O checklist marca o que a pessoa já fez por conta própria. |
