# ADRs — Registro de decisões de arquitetura

Formato: contexto, decisão, alternativas e consequências. Para mudar uma decisão, crie um novo ADR que substitua o anterior. Não edite o conteúdo de um ADR aceito.

| # | Decisão | Status |
|---|---|---|
| 0001 | [Banco de dados e armazenamento de arquivos](0001-banco-de-dados.md) | Proposto |
| 0002 | [Monólito modular em vez de microserviços](0002-monolito-modular.md) | Proposto |
| 0003 | [Stack TypeScript: Next.js, Fastify, Drizzle e pnpm/Turborepo](0003-stack-typescript.md) | Proposto |
| 0004 | [Abstração de provedor de IA, com Gemini como primeira implementação](0004-provedor-de-ia.md) | Proposto |
| 0005 | [Filas e tarefas assíncronas com pg-boss no Postgres](0005-filas-pg-boss.md) | Proposto |
| 0006 | [Fontes de vagas por adaptadores independentes, sem scraping](0006-fontes-de-vagas.md) | Proposto |
| 0007 | [Score explicável: a IA extrai sinais e uma rubrica determinística pontua](0007-score-explicavel.md) | Proposto |
| 0008 | [Retenção de 30 dias, exclusão completa e crypto-shredding](0008-retencao-e-exclusao.md) | Proposto |
| 0009 | [Autenticação com OAuth/OIDC e sessões no servidor](0009-autenticacao.md) | Proposto |
| 0010 | [Planos por entitlements e ledger de consumo](0010-planos-e-quotas.md) | Proposto |
| 0011 | [Design tokens com fonte da verdade no repositório](0011-design-tokens.md) | Proposto |
| 0012 | [Extração só com texto verificável](0012-extracao-so-com-texto-verificavel.md) | Proposto |
| 0013 | [Score do perfil v1 sem chamada de IA](0013-score-v1-sem-ia.md) | Proposto |
| 0014 | [Exportação de currículos com pdfkit e docx](0014-exportacao-com-pdfkit.md) | Proposto |
| 0015 | [Vagas importadas por usuário, sem acessar o link](0015-vagas-importadas-por-usuario.md) | Proposto |
| 0016 | [Compatibilidade v1 só por regras, sem embeddings](0016-compatibilidade-v1-por-regras.md) | Proposto |
| 0017 | [Preferências calculadas a partir do feedback](0017-preferencias-derivadas-do-feedback.md) | Proposto |
| 0018 | [Material por vaga conferido contra os fatos](0018-material-por-vaga.md) | Proposto |
| 0019 | [Exclusão da conta e exportação de dados](0019-exclusao-e-exportacao.md) | Proposto |
| 0020 | [Criptografia por usuário, com as chaves fora do banco](0020-criptografia-por-usuario.md) | Proposto |
| 0021 | [Limites por plano e pagamento com Stripe](0021-planos-limites-e-stripe.md) | Proposto |
| 0022 | [Eventos de produto e métricas em SQL](0022-eventos-e-metricas.md) | Proposto |
| 0023 | [Avaliação de IA com armadilhas](0023-avaliacao-de-ia.md) | Proposto |
| 0024 | [Vagas automáticas por um catálogo de fontes públicas](0024-vagas-automaticas.md) | Proposto |
| 0025 | [Conferência ATS e aprendizado com as correções](0025-analise-ats.md) | Proposto |
| 0026 | [Novas fontes de vagas: Ashby, SmartRecruiters e comunidades no GitHub](0026-novas-fontes-de-vagas.md) | Proposto |
| 0027 | [Login com LinkedIn, Termos de Uso e Política de Privacidade](0027-login-linkedin-e-textos-legais.md) | Proposto |
| 0028 | [Conferência do arquivo do currículo pelo padrão ATS](0028-conferencia-do-arquivo.md) | Proposto |
| 0029 | [Currículo em inglês e orientado por uma vaga salva](0029-curriculo-idioma-e-vaga.md) | Proposto |
| 0030 | [Material por vaga aprende com as correções](0030-correcoes-no-material.md) | Proposto |
| 0031 | [Portais de vagas remotas: Himalayas e Jobicy](0031-portais-de-vagas-remotas.md) | Proposto |
| 0032 | [Perfil profissional preenchido pelo documento e editado num formulário](0032-perfil-preenchido-pelo-documento.md) | Proposto |
| 0033 | [Modelos de reserva quando o Gemini está sobrecarregado](0033-modelos-de-reserva.md) | Proposto |
| 0034 | [Análise do perfil do LinkedIn a partir do PDF](0034-analise-do-linkedin.md) | Proposto |
| 0035 | [Análise de currículo separada da geração](0035-analise-de-curriculo.md) | Proposto |
| 0036 | [Gerar currículo em etapas](0036-gerar-curriculo-em-etapas.md) | Proposto |
| 0037 | [Vagas do dia](0037-vagas-do-dia.md) | Proposto |
| 0038 | [Currículo com as correções da análise](0038-curriculo-com-as-correcoes-da-analise.md) | Proposto |
