# 08 — Operação: filas, observabilidade, testes e deploy

## 9. Filas e tarefas assíncronas

**pg-boss sobre o próprio Postgres** ([ADR 0005](../adr/0005-filas-pg-boss.md)): nenhuma peça nova de infraestrutura, e enfileirar a tarefa pode acontecer na mesma transação da mudança de dados.

| Fila | Tarefa | Repetições | Tempo limite |
|---|---|---|---|
| `documents.extract` | Extrair texto e fatos de um documento | 3, com backoff | 2 min |
| `profile.score` | Calcular o score do perfil | 3 | 1 min |
| `jobs.structure` | Estruturar uma vaga importada | 3 | 1 min |
| `jobs.sync_source` | Sincronizar uma fonte autorizada (agendada) | 5 | 10 min |
| `matching.compute` | Calcular a compatibilidade de vagas para um objetivo | 3 | 2 min |
| `matching.update_preferences` | Aplicar feedback | 3 | 30 s |
| `applications.generate_materials` | Gerar currículo, carta e respostas | 2 | 3 min |
| `applications.submit` | Enviar candidatura ou criar pendência manual | 3, só para erro técnico | 2 min |
| `privacy.purge_user` | Exclusão completa | Até concluir | 10 min |
| `privacy.expire_documents` | Expirar documentos com mais de 30 dias (diária) | 3 | 30 min |
| `privacy.export_user` | Exportar dados | 3 | 10 min |
| `outbox.publish` | Publicar eventos da outbox | Contínua | — |
| `notifications.send` | Enviar e-mail | 5 | 30 s |

**Regras:**
- Todo handler é idempotente, com chave de idempotência por tarefa.
- O payload da fila leva IDs, não dados pessoais.
- Tarefas que esgotam as tentativas vão para uma fila de falhas (dead letter), com alerta.
- Concorrência por fila é configurável. As tarefas de IA têm limite próprio para respeitar a cota do provedor.
- **Gatilho para migrar para Redis/BullMQ ou SQS:** throughput sustentado acima de centenas de tarefas por segundo, ou contenção medida no Postgres.

## 10. Observabilidade e logs

| Sinal | Ferramenta | Conteúdo |
|---|---|---|
| Logs | pino, em JSON | `requestId`, `userId` pseudonimizado (hash), módulo, evento, duração. Lista de redação automática (`email`, `name`, `text`, `content`, `resume`, `token`, `authorization`...). |
| Traces | OpenTelemetry → backend compatível com OTLP | API → fila → worker → IA/fonte, com o mesmo `traceId` |
| Erros | Sentry, com `beforeSend` removendo PII | Stack traces, sem payloads |
| Métricas técnicas | OpenTelemetry metrics | Latência p50/p95 por rota, profundidade das filas, falhas por fonte, tokens e custo de IA por tarefa, taxa de validação anti-invenção |
| Métricas de produto | `product_events` no Postgres | Ver [09](09-planos-quotas-metricas.md) |

**Regras:**
- É proibido logar documentos, textos extraídos, prompts renderizados ou respostas da IA. Para depurar, use o `ai_generation_id` e consulte com acesso auditado.
- Um teste automatizado injeta PII conhecida num fluxo completo e verifica que ela não aparece nos logs capturados.
- Alertas para: fila de falhas com itens, taxa de falha de envio acima do limiar, custo diário de IA acima do orçamento, erro 5xx acima de 1%.

## 19. Testes

| Nível | Ferramenta | O que cobre |
|---|---|---|
| Unidade (domínio) | Vitest | Máquina de estados, rubricas de score, regras de quota, validador anti-invenção. Rápidos e sem I/O. |
| Integração | Vitest + Testcontainers (Postgres com pgvector; S3 local quando o módulo de documentos entrar) | Repositórios, políticas de RLS, migrações, handlers de fila |
| Contrato de adaptadores | Vitest + respostas gravadas | Cada `JobSourceAdapter` e o `GeminiProvider` contra fixtures. Um teste de contrato compartilhado garante que todo adaptador segue a interface. |
| API | Vitest + `fastify.inject` | Autenticação, autorização (acesso a dados de outro usuário deve falhar), validação, quotas |
| Avaliação de IA | Conjunto próprio em `packages/ai-evals` ([ADR 0023](../adr/0023-avaliacao-de-ia.md)) | 30 currículos sintéticos com fatos esperados e armadilhas. Mede precisão da extração, taxa de invenção (meta: 0 alegações sem fonte aprovadas) e estabilidade do score. Rodada manual, a cada mudança de prompt ou de modelo. |
| Privacidade | Integração | Exclusão apaga tudo (inclusive embeddings e storage), expiração de 30 dias funciona, logs não têm PII |
| Ponta a ponta | Playwright | Fluxos do MVP: cadastro → upload → score → currículo → aprovação → importação de vaga → compatibilidade → feedback → exclusão |
| Arquitetura | dependency-cruiser | O domínio não importa infraestrutura, e um módulo não acessa arquivos internos de outro |

O CI roda lint, typecheck, testes de unidade, integração e arquitetura em todo PR. A avaliação de IA com o modelo real é manual, porque tem custo. Testes ponta a ponta ainda não existem.

## 20. Deploy

| Ambiente | Como |
|---|---|
| **Local** | `docker compose up` sobe Postgres com pgvector, SeaweedFS (S3 local) e Mailpit (e-mail). Apps em modo dev com `pnpm dev`. `FakeAiProvider` por padrão. Gemini opcional, com chave pessoal e dados sintéticos. Seeds com usuários e vagas fictícios. |
| **Staging** | Mesma imagem de produção. Banco e storage separados. Dados somente sintéticos. Deploy automático a cada merge na `main`. |
| **Produção** | Deploy por tag ou aprovação manual. Migrações rodam antes de subir a nova versão, e precisam ser compatíveis com a versão anterior (expandir e depois contrair). Rollback pela imagem anterior. |

**Empacotamento:** imagens Docker para `api` e `worker`. O worker de geração de PDF inclui o Chromium. O `web` vai para uma plataforma de frontend ou para o mesmo PaaS de containers.

**Configuração:** `packages/config` valida todas as variáveis com Zod na inicialização e falha cedo se faltar alguma. Nenhum segredo vai para o código ou para o repositório.

**Sugestão de hospedagem para o MVP**, a confirmar conforme o orçamento ([00](00-descoberta.md)):
- Postgres gerenciado com pgvector (Supabase ou Neon), em região de São Paulo se disponível;
- Cloudflare R2 ou S3;
- API e worker num PaaS de containers (Fly.io, Railway ou Render);
- web na Vercel ou no mesmo PaaS.

**Ambiente público atual (staging):** web na Vercel, API e worker num serviço só do Render (plano gratuito, `scripts/render-start.sh`) ([`render.yaml`](../../render.yaml)), Postgres no Neon e storage no Cloudflare R2, todos nos EUA (leste). Dados só sintéticos, como todo staging.

- **Login com o Google:** cliente OAuth do tipo "Aplicativo da Web" no Google Cloud, com a origem `{site}` e o retorno `{site}/v1/auth/callback/google`. Os escopos são os básicos (`openid`, `email`, `profile`), que não pedem verificação do Google. `GOOGLE_CLIENT_ID` e `GOOGLE_CLIENT_SECRET` ficam no Render. Na Vercel, `NEXT_PUBLIC_AUTH_PROVIDERS=google`, do tipo Config, liga o botão; vale a partir do próximo deploy. Uma conta com senha e o mesmo e-mail não é ligada à do Google (ADR 0027): a tela pede para entrar com a senha.
- **IA:** Gemini no plano gratuito (`AI_PROVIDER=gemini`, `GEMINI_API_KEY` no painel). O `FakeAiProvider` não serve no servidor: ele só responde ao que um teste programa, então toda análise falharia e ficaria tentando de novo por uns 20 minutos.

- **Um domínio só:** a Vercel repassa `/v1/*` para a API (`API_PROXY_TARGET`, em `apps/web/next.config.ts`). Assim o cookie de sessão é do próprio site. Com a API em outro domínio, o navegador bloquearia o cookie. Por isso `WEB_ORIGIN`, `API_PUBLIC_URL` e `NEXT_PUBLIC_API_URL` recebem o endereço do site, e os retornos de OAuth ficam em `{site}/v1/auth/callback/{provedor}`.
- **Banco junto com o código:** cada merge na `main` dispara o deploy na Vercel e no Render. O build da API roda `pnpm db:migrate` antes de subir a versão nova. Se a migração falhar, o deploy para e a versão anterior continua no ar. As migrações seguem a regra de expandir e depois contrair, porque o worker pode subir alguns segundos antes ou depois da API.
- **Neon:** use a conexão direta (host sem `-pooler`), porque o pg-boss precisa de sessão. O worker consulta a fila o tempo todo e mantém o banco acordado: acompanhe as horas de computação do plano.
- **Plano gratuito do Render:** o Render não tem worker gratuito, então a API e o worker sobem juntos no mesmo serviço. Depois de 15 minutos sem acesso, os dois dormem: a primeira requisição leva perto de um minuto, os jobs esperam na fila e as tarefas agendadas só rodam com o serviço acordado. Para separar, volte a ter um serviço `worker` pago no `render.yaml`.

Variáveis do projeto na Vercel (diretório raiz `apps/web`): `API_PROXY_TARGET` com a URL da API no Render, `NEXT_PUBLIC_API_URL` com a URL do site e `NEXT_PUBLIC_STORAGE_URL` com a origem do R2. As do Render estão listadas no `render.yaml`; os segredos são preenchidos no painel.

**Upload pelo navegador:** o arquivo vai direto ao storage, por URL assinada. Em produção, a infraestrutura precisa:
- liberar CORS no bucket de documentos só para a origem do site (`WEB_ORIGIN`), com o método `PUT` e o cabeçalho `content-type`. No ambiente local, a API aplica essa regra ao subir;
- definir `NEXT_PUBLIC_STORAGE_URL` com a origem do storage antes do build do site. Sem isso, a CSP bloqueia o envio.

O SeaweedFS local ignora o pedido de download na URL assinada e abre o PDF na mesma aba. A conferir no provedor escolhido: no S3 e no R2, a resposta deve vir como anexo.

**Fontes de vagas:** começam desligadas ([ADR 0024](../adr/0024-vagas-automaticas.md)). Em produção, ligar exige a revisão jurídica dos termos e o registro da data:

```sql
UPDATE job_sources SET status = 'active', terms_reviewed_at = now() WHERE key IN ('greenhouse', 'lever');
```

Empresas ficam em `job_boards`. Falhas aparecem em `job_boards.last_error`, sem interromper as outras.

A arquitetura não depende de nenhum desses provedores.
