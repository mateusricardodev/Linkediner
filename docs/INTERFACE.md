# Interface

Mobile-first, com a linguagem visual do iOS 26 trazida do Teto, nas cores da marca, em modo claro e escuro (segue o sistema, ou a escolha da pessoa).
Ver também: [ADR 0011, design tokens](adr/0011-design-tokens.md) · [arquitetura](arquitetura/README.md).

## Navegação

- **No celular (até 1023 px)**, uma barra de abas flutuante, de vidro, embaixo: **Início** (`/inicio`), **Vagas** (`/vagas`), **Candidaturas** (`/candidaturas`) e **Mais** (`/mais`), e no meio um botão circular azul com a ação principal, **Analisar currículo** (`/analise-curriculo`). A cápsula da aba ativa pula o lugar do meio.
- **Mais** reúne o que não cabe na barra: Análise de LinkedIn, Gerar currículo e Perfil, o plano do mês e o "Sair". A aba Mais fica marcada também dentro dessas telas.
- **No computador (1024 px ou mais)**, uma barra lateral fixa de 256 px: o nome do app, a ação principal por extenso no topo, as abas em linhas (Início, Vagas, Candidaturas, Análise de LinkedIn, Gerar currículo) e, no rodapé, Perfil, o plano e a conta.
- **As telas de detalhe são folhas** (`SheetShell`, em `apps/web/src/components/app/sheet-shell.tsx`): a vaga, a candidatura, as duas análises e o currículo. Têm um X de vidro à esquerda, que volta para a lista, e um título curto centralizado. No celular, a barra de abas some nas folhas. O mapa de rotas, abas e folhas fica em `components/app/navigation.ts`, com testes.

## Decisões de design

- **Cada cor tem um papel, e o estado nunca vem só em cor.** Os neutros (creme, ink e os cinzas quentes) são o conteúdo; **azul** é o que se toca (botão principal, links, aba ativa, foco); **laranja e vermelho** são risco; **verde** é confirmação; **índigo** é informação neutra de estado ("Enviada"). Um estado sempre vem com ícone e texto.
- **Os tokens são a fonte da verdade** (`packages/ui/tokens/*.json`, gerados pelo Style Dictionary). Os componentes usam só variáveis CSS, nunca cor solta. A tabela de contraste está no ADR 0011.
- **Vidro só na navegação.** O cabeçalho da landing, a barra de abas e o X das folhas usam vidro (`.glass`); o conteúdo, não. Com "reduzir transparência", o vidro vira fundo sólido.
- **Cartões em grupo**, com raio de 27 px (`radius.card`, o dos grupos do Ajustes do iOS 26), e um título grande no topo de cada aba.
- **Quadradinho de ícone colorido**, como no Ajustes do iPhone (`IconTile`): azul quando o item é uma ação (os atalhos do Início, Análise de LinkedIn e Gerar currículo em Mais), cor de status só quando o item mostra um estado de verdade, e cinza para o resto (Perfil).
- **Controle segmentado** com um marcador que desliza (`SegmentedControl`), nos filtros de Vagas (Compatíveis, Em andamento, Ocultas) e de Candidaturas (Todas e os grupos que existem) e no tema. Ele só reorganiza o que a tela já mostrava: nenhum filtro novo de regra.
- **Ação principal ao alcance do polegar.** Na barra de abas, o círculo azul do meio. Nas folhas, o rodapé fixo (`BottomAction`, hoje em "Preparar candidatura", na vaga). No computador, o rodapé segue o conteúdo, numa coluna de até 760 px.
- **Palcos alternados na landing.** Seções escuras e claras, cada uma com `data-nav`. As escuras levam `data-stage="dark"`, que aplica os tokens do escuro ao trecho, em qualquer tema.
- **Nada inventado.** Textos e prévias descrevem só o que o produto faz, e os exemplos usam dados fictícios. A cena do score da landing usa os ganhos da rubrica (ADR 0013) e as faixas e textos do produto (`scoreLabel`, `scoreTone`).

## Tokens

Os valores e os contrastes medidos estão no [ADR 0011](adr/0011-design-tokens.md). Resumo do que esta interface usa:

| Papel | Token | Claro | Escuro |
|---|---|---|---|
| Fundo / cartão | `color.bg.canvas` / `color.bg.surface` | `#F3EEE3` / `#FFFDF8` | `#111111` / `#1B1B1A` |
| Marcador das abas e do controle segmentado | `color.bg.raised` | `#FFFDF8` | `#3A3834` (texto principal 10,11:1, secundário 5,30:1) |
| Palcos da landing | `color.bg.deep` / `color.bg.stage` | palco escuro preto / `#F3EEE3` | `#000000` / `#111111` |
| Texto | `color.text.primary` / `secondary` / `tertiary` | `#111111` / `#4D4A44` / `#6B655A` | `#F3EEE3` / `#B5AE9F` / `#8F887A` |
| Botão com texto | `color.accent.fill` | `#2F6BFE` (4,51:1) | `#2F6BFE` (4,51:1) |
| Azul de anéis, barras e foco | `color.accent.default` | `#2F6BFF` | `#2F6BFF` |
| Link e texto azul | `color.text.accent` | `#1F55E0` (5,29:1) | `#6B95FF` (6,63:1) |
| Vidro | `color.material.glass` / `glass-edge` | creme a 72% / preto a 8% | `#3A3834` a 55% / branco a 16% |
| Barra de abas / cápsula | `color.material.tabbar` / `selected` | creme a 78% / ink a 7% | `#1B1B1A` a 72% / preto a 55% |
| Raios | `radius.card` / `radius.control` | 27 px / 14 px | igual |
| Sombras | `shadow.glow` / `shadow.material` | azul a 30% / ink a 14% | azul a 42% / preto a 50% |

## Animações e interação

Os utilitários ficam em `packages/ui/src/motion.css` (`@linkediner/ui/motion.css`), e as curvas e durações, nos tokens `motion.*`:

| Token | Valor | Uso |
|---|---|---|
| `motion.ease.out-soft` | `cubic-bezier(0.22, 1, 0.36, 1)` | entradas, landing (`EASE`, em `lib/motion.ts`) |
| `motion.ease.ios-spring` | `cubic-bezier(0.32, 0.72, 0, 1)` | cápsula da barra de abas, marcador do controle segmentado |
| `motion.ease.pop` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | `.pop` |
| `motion.duration.xs` / `sm` / `md` / `lg` / `xl` | 120 / 180 / 240 / 400 / 420 ms | toque / troca de aba / folha / tema / cápsula |

- **Toque:** `.pressable` encolhe para 97% e apaga para 0,88.
- **Troca de aba:** a cápsula desliza até a aba tocada já no toque, sem esperar a tela nova (420 ms, `ios-spring`, com uma esticada `scale(1.12, 0.92)` a 35% do caminho). O conteúdo novo entra num fundido de 180 ms, sem deslizar (`TabContent` + `.tab-enter`).
- **Folha:** sobe 8 px e aparece em 240 ms (`.page-enter`). A animação usa `backwards`, e não `both`: com o `transform` preso no fim, o Chrome passava a medir o `position: fixed` pela folha, e o rodapé da ação saía da tela.
- **Troca de tema:** a tela inteira se dissolve em 400 ms (View Transitions API, com um fundido das cores por CSS como plano B, `lib/theme-transition.ts`).
- **Primeira visita da sessão:** o anel do score se desenha e as barras do plano crescem só na primeira visita. Depois de 1,5 s, o app marca `data-seen` no `<html>` e na `sessionStorage`, e o script do `<head>` reaplica a marca nas próximas páginas.
- **Hover só com mouse:** dentro de `@media (hover: hover)`, o que se clica clareia para 0,78; linhas com fundo próprio no hover não clareiam. Tudo que se clica mostra a mãozinha; botão desabilitado mostra o proibido.
- **Landing (Motion, `motion/react`):**
  - cabeçalho que ganha vidro na cor do palco depois de 24 px de rolagem e marca a seção em leitura;
  - hero com o texto que some e sobe 48 px entre 6% e 38% da rolagem, a prévia em parallax (90 px) e a luz que cai para 40%;
  - anel do score que se desenha (no hero e no fecho, onde o número também conta);
  - recursos com a prévia presa e trocada por um fundido;
  - cena do score ligada à rolagem, com mola (`stiffness 120, damping 24, mass 0.6`);
  - linha de progresso no "Como funciona".
- **Vidro e prefixo:** o `.glass` usa só `backdrop-filter`. O CSS do Next acrescenta o prefixo do Safari; escrever as duas formas fazia ele manter só a prefixada, que o Chrome e o Edge ignoram.

## Acessibilidade

- **"Reduzir movimento"**: nada se desloca e ficam só os fundidos. O `MotionConfig reducedMotion="user"` cuida da landing; no CSS, tudo o que desloca fica em `prefers-reduced-motion: no-preference`, e as entradas viram fundidos. Na landing, o `style` dos elementos ligados à rolagem é o mesmo com e sem "reduzir movimento" (só a distância vira zero), para o HTML do servidor bater com o do navegador.
- **Sem JavaScript**, a landing mostra tudo: nada começa com opacidade zero no HTML, e o `<noscript>` do layout mostra o anel cheio até o valor.
- **Contraste medido** nos dois temas: texto acima de 4,5:1 e gráficos acima de 3:1 (tabela no ADR 0011).
- Alvos de toque de 44 px ou mais, texto em `rem`, um `h1` por tela. Nas folhas, o título centralizado é só visual e o `h1` continua no conteúdo.
- O controle segmentado é um grupo de rádios: as setas do teclado trocam de opção.
- Link para pular ao conteúdo na landing, foco visível em tudo que se clica e rolagem suave com `scroll-padding-top` (desligada com "reduzir movimento").
- O X de cada folha diz para onde volta ("Voltar para Vagas").

## Entrar e Criar conta

- As duas telas dividem um layout (`apps/web/src/app/(auth)/(entrada)/layout.tsx`), para as abas Entrar e Criar conta continuarem montadas na troca. O marcador desliza de uma para a outra, como o controle segmentado. Cada aba é um link com o seu endereço (`/entrar` e `/criar-conta`), e o `next` segue junto.
- **No computador**, o palco escuro da landing fica à esquerda, dentro da página (não ocupa a tela inteira). A partir de 1280 px, ele tem o título de vitrine e, ao lado, o celular inteiro com a tela inicial do app (`AppHomePreview`, com dados fictícios), como no topo da landing. Entre 1024 e 1280 px, o palco mostra só o celular. A largura do celular sai da altura do palco, para ele nunca passar da borda de baixo; o palco cabe na altura da janela e tem altura mínima, para a tela do celular não ficar estreita. O formulário fica à direita, alinhado pelo topo, para o título não pular na troca de aba.
- **No celular**, só o formulário.
- Campos: Nome completo (só em Criar conta), E-mail e Senha, com o botão de mostrar a senha (`PasswordField`). O botão principal é em pílula, como na landing.

## Boas-vindas

- Depois de criar a conta (e-mail, ou a primeira entrada com Google ou LinkedIn, por `newUserCallbackURL`), a pessoa aceita os termos e cai em `/boas-vindas`, e não no Início. A tela agradece pelo nome e convida para a primeira análise de currículo, com três passos curtos.
- "Fazer minha primeira análise" leva a `/analise-curriculo`. O X e o "Agora não" levam ao Início.
- Se o cadastro veio de um link com destino (`?next=`), o destino vale e as boas-vindas não aparecem. O login de quem já tem conta nunca passa por elas.

## Espera da análise

- Enquanto a análise de currículo ou de LinkedIn roda, o cartão mostra uma frase por vez (trocam a cada 4,5 s) e uma barra em pílula, no azul do botão principal (`AnalysisProgress`).
- A API só diz "processando" ou "pronta", então a barra é uma estimativa pelo tempo desde a criação (`lib/analysis-progress.ts`): chega perto de 90% em um minuto e não passa de 97% sozinha. Só completa 100% quando a análise fica pronta, e segura esse estado por 0,7 s antes do resultado.
- A geração do currículo usa a mesma barra, com frases próprias (`generationTips`), e segura 100% antes de mostrar o currículo.
- Na análise de currículo, o botão "Gerar currículo com as correções" pede um currículo em português e geral, orientado pela análise (ADR 0038), e abre a página dele.
- As frases dizem só o que o produto faz de verdade. Com "reduzir movimento", a barra e as frases trocam sem animação.

## Layout no celular e no computador

- **No iPhone**, o conteúdo respeita as áreas seguras: uma película na cor do fundo fica sob a barra de status, e a barra de abas e o rodapé das folhas usam `env(safe-area-inset-bottom)`. Com o teclado aberto, o rodapé das folhas sai da frente dos campos.
- **No computador**, a barra lateral fica à esquerda, e a cápsula da aba escolhida desliza na vertical, com o fundo do cartão. As folhas mantêm a barra lateral; o conteúdo fica numa coluna de até 760 px, ou na largura toda nas telas de duas colunas (o currículo e as análises).

## Preferências

- **Tema:** Sistema, Claro ou Escuro, em Perfil > Conta > Aparência, guardado só no aparelho (`localStorage`, chave `linkediner-tema`). Um script curto no `<head>` (`PREFS_SCRIPT`, em `lib/theme.ts`) aplica a escolha antes da primeira pintura, sem piscar. A barra do navegador acompanha a escolha.

## Fonte e ícones

- Fonte do sistema primeiro (SF Pro no iPhone e no Mac), com a Inter servida pelo site nos demais. A landing usa Inter Tight 600 nos títulos (`.display`).
- Ícones: [Phosphor](https://phosphoricons.com) (MIT).

## O que ainda não existe

- Capturas reais do app na moldura de celular da landing: hoje a moldura mostra as prévias em cartão. Recapturar exige um perfil de demonstração só com dados fictícios.
- Rodapé de ação nas outras folhas: na candidatura, no currículo e nas análises, a ação depende do estado e fica dentro do conteúdo.
- Teste em aparelho de verdade (iPhone e Android) e com leitor de tela real. As conferências foram feitas em navegador, em 390 × 844 e em 1440 px.
