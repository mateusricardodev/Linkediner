# ADR 0011 — Design tokens com fonte da verdade no repositório

- **Status:** Proposto
- **Data:** 2026-11-05
- **Decisores:** time LinkedIner

## Contexto

O visual (estilo Apple, sem cara de IA) foi desenhado no Figma. O plano Starter do Figma limita a 1 modo de variáveis (sem tema escuro) e restringe as chamadas da integração. Os tokens precisam valer igualmente no design e no código.

## Decisão

- Tokens em JSON no formato DTCG, em `packages/ui/tokens`: primitivos, cores semânticas (claro e escuro), espaçamento, raio, tipografia e sombra.
- Style Dictionary gera as variáveis CSS (`--color-bg-surface`, `--spacing-md`...), com os mesmos nomes do code syntax configurado no Figma.
- Tema escuro por `[data-theme="dark"]` e `prefers-color-scheme`.
- Fonte: Inter, com fallback para a fonte do sistema (SF Pro em dispositivos Apple). A SF Pro não é usada diretamente na web, por restrição de licença.
- O Figma espelha os tokens. Mudança de token acontece primeiro no repositório.
- Storybook para documentar os componentes em código, quando a implementação começar.

## Alternativas consideradas

| Alternativa | Motivo da rejeição |
|---|---|
| Figma como fonte da verdade, com export pela API de variáveis | Limitações do plano Starter |
| Kit pronto (Material, Eva etc.) | Visual genérico, contrário ao direcionamento de design |
| Ferramentas pagas de tokens (Specify etc.) | Custo e status incerto nesta fase |

## Consequências

- Positivas: tema escuro disponível no código mesmo sem o Figma pago; tokens revisados por PR.
- Negativas: sincronizar com o Figma é manual enquanto o plano não mudar.

## Atualização de 2026-11-09 — paleta da marca

- **Primárias:** Cream `#F3EEE3` no fundo e Ink Black `#111111` no texto. **Secundária:** Electric Blue `#2F6BFF` nos botões principais e destaques.
- Cartões usam um creme mais claro (`#FFFDF8`), e bordas e cinzas passaram a tons quentes, para combinar com o creme.
- **Contraste (WCAG AA):** o texto branco sobre o azul dá 4,5:1. O azul puro sobre o creme dá 3,9:1, abaixo do mínimo para texto pequeno. Por isso, links e textos azuis usam um tom mais escuro (`#1F55E0`, 5,3:1), e o `#2F6BFF` fica para fundos de botão, anéis e foco. O verde de texto também escureceu (`#1D7432`) pelo mesmo motivo.
- **Tema escuro:** fundo Ink Black, texto Cream, botões no mesmo azul e texto azul mais claro (`#6B95FF`). Por enquanto, o site não segue o modo escuro do sistema: o tema claro é sempre o padrão, e o escuro só vale com `data-theme="dark"`, que nada ativa hoje.
- O Figma precisa ser atualizado à mão com estes valores.

## Atualização de 2026-12-28 — linguagem visual do Teto

A interface passa a seguir a linguagem visual e de movimento do Teto (app estilo iOS 26), mantendo a paleta da marca. O detalhe de navegação, animações e layout está em [`docs/INTERFACE.md`](../INTERFACE.md).

### Papéis de cor

Cada cor tem um papel, e o estado nunca vem só em cor: sempre com ícone e texto.

- **Neutros** (creme, ink e os cinzas quentes) são o conteúdo.
- **Azul** é só o que se toca: botão principal, links, aba ativa, foco.
- **Laranja e vermelho** são risco; **verde** é confirmação; **índigo** é informação neutra de estado (por exemplo, "Enviada").

### Tema escuro segue o sistema

Substitui o item "o site não segue o modo escuro do sistema" da atualização de 2026-11-09. O `build-tokens.mjs` gera o escuro duas vezes: em `@media (prefers-color-scheme: dark) { :root:not([data-theme='light']) {…} }`, para seguir o sistema, e em `:root[data-theme='dark']`, para quem escolhe o escuro. `data-theme='light'` fixa o claro. O `base.css` declara `color-scheme: light dark`. O escuro passa a mudar também as sombras do tema (`shadow.glow`, `shadow.material`): o filtro do escuro leva tudo que o `dark.json` define.

### Contraste medido (WCAG 2.1)

Texto precisa de 4,5:1 ou mais; gráficos (pontos, vistos, anéis, barras), de 3:1 ou mais. Fundo do claro: canvas `#F3EEE3` e cartão `#FFFDF8`; do escuro: canvas `#111111` e cartão `#1B1B1A`. Os selos foram medidos sobre o tingido já composto no cartão.

| Uso | Claro | Escuro |
|---|---|---|
| Texto principal | `#111111`: 16,32:1 | `#F3EEE3`: 16,32:1 |
| Texto secundário | `#4D4A44`: 7,63:1 | `#B5AE9F`: 8,56:1 |
| Texto terciário | `#6B655A`: 4,99:1 (canvas), 5,68:1 (cartão) | `#8F887A`: 5,37:1 (canvas), 4,90:1 (cartão) |
| Link e texto azul | `#1F55E0`: 5,29:1 | `#6B95FF`: 6,63:1 (canvas), 6,05:1 (cartão) |
| Texto branco no botão (`accent.fill`, `#2F6BFE`) | 4,51:1 | 4,51:1 |
| Azul como gráfico (anel, foco) | `#2F6BFF`: 3,89:1 | `#2F6BFF`: 4,20:1 |
| Verde como gráfico | `#248A3D`: 3,80:1 (antes `#34C759`: 1,92:1) | `#30D158`: 9,34:1 |
| Laranja como gráfico | `#CC6600`: 3,32:1 (antes `#FF9500`: 1,90:1) | `#FF9F0A`: 9,19:1 |
| Vermelho como gráfico | `#FF3B30`: 3,07:1 | `#FF453A`: 5,54:1 |
| Selo verde (texto no tingido) | `#1D7432`: 5,24:1 | `#30D158`: 5,78:1 |
| Selo laranja | `#C93400`: 4,74:1 | `#FF9F0A`: 5,66:1 |
| Selo vermelho | `#D70015`: 4,65:1 | `#FF6961`: 4,82:1 (antes `#FF453A`: 3,99:1) |
| Selo índigo | `#5856D6`: 4,83:1 | `#8E8CF2`: 4,87:1 (antes `#5E5CE6`: 3,41:1 no cartão) |
| Texto branco no botão vermelho (`status.danger-fill`, `#D70015`) | 5,38:1 | 5,38:1 (antes `#FF453A`: 3,41:1) |
| Selo azul | `#1F55E0`: 5,27:1 | `#6B95FF`: 4,92:1 |

Mudaram por isso: `status.success` e `status.warning` do claro (os tingidos e os textos continuam), e `status.danger-text` e `status.info-text` do escuro. O botão destrutivo cheio ganhou `status.danger-fill` (`#D70015` nos dois temas; no escuro, 3,51:1 como forma sobre o canvas), porque o texto vermelho do escuro é claro demais para levar texto branco. O texto branco sobre o azul da marca `#2F6BFF` dá 4,499:1, um milésimo abaixo do mínimo (a atualização de 2026-11-09 arredondou para 4,5:1). Por isso o fundo dos botões com texto usa `color.accent.fill` = `#2F6BFE`, uma unidade abaixo no canal azul, que dá 4,51:1 e não se distingue a olho. O `#2F6BFF` continua sendo o azul da marca, em `color.accent.default`, para anéis, foco e gráficos.

### Novos tokens

- **Materiais** (`color.material.*`), só para navegação (cabeçalho, barra de abas, botões flutuantes), nunca no conteúdo:
  - `glass`: creme do cartão a 72% no claro; grafite quente `#3A3834` a 55% no escuro (o `rgba(58,58,60,.55)` do Teto, puxado para o creme);
  - `glass-edge`: preto a 8% no claro; branco a 16% no escuro;
  - `tabbar`: creme do cartão a 78% no claro; `#1B1B1A` a 72% no escuro;
  - `selected` (cápsula da aba ativa): ink a 7% no claro; preto a 55% no escuro.
- **Raios:** `radius.card` = 27px (o raio dos grupos do Ajustes do iOS 26) e `radius.control` = 14px.
- **Sombras:** `shadow.glow` (sombra azul do botão principal, mais forte no escuro) e `shadow.material` (vidro).
- **Movimento:** `motion.ease.out-soft` = `cubic-bezier(0.22, 1, 0.36, 1)`, `motion.ease.ios-spring` = `cubic-bezier(0.32, 0.72, 0, 1)` e `motion.ease.pop` = `cubic-bezier(0.34, 1.56, 0.64, 1)`; durações `xs` 120 ms (toque), `sm` 180 ms (troca de aba), `md` 240 ms (folha que abre), `lg` 400 ms (troca de tema) e `xl` 420 ms (cápsula da barra de abas).

### Tipografia

- `font.family.sans` põe a fonte do sistema primeiro (`-apple-system, BlinkMacSystemFont, 'SF Pro Text', 'Inter', system-ui, sans-serif`): o iPhone e o Mac usam a SF Pro instalada, e os demais, a Inter servida pelo site. A SF Pro não é distribuída pelo site; o navegador só usa a do aparelho.
- `font.family.display` (Inter Tight 600) é para os títulos da página pública, pela classe `.display` (`letter-spacing: -0.045em`, `line-height: 0.98`, `text-wrap: balance`). Números que mudam usam `.tabular` (`font-variant-numeric: tabular-nums`).

### Utilitários de movimento

`packages/ui/src/motion.css` (exportado como `@linkediner/ui/motion.css`) traz `.glass`, `.pressable`, `.page-enter`, `.tab-enter`, `.pop` e `.bar-grow`, a mãozinha em tudo que se clica, o hover que clareia para 0,78 só em `@media (hover: hover)`, `-webkit-tap-highlight-color: transparent`, `touch-action: manipulation` e o vidro sólido para `prefers-reduced-transparency`. Os deslocamentos ficam dentro de `@media (prefers-reduced-motion: no-preference)`; com "reduzir movimento", as entradas viram só fundidos.

### Superfície elevada

`color.bg.raised` é o marcador que fica por cima de um trilho (abas de Entrar e Criar conta, controle segmentado): `#FFFDF8` no claro e `#3A3834` no escuro. O `bg.surface` do escuro (`#1B1B1A`) é mais escuro que o trilho (`bg.fill`), e a opção escolhida parecia apagada. Sobre o `#3A3834`, o texto principal dá 10,11:1, e o secundário, 5,30:1.

### Palcos da página pública

A página pública alterna palcos escuros e claros. Os escuros levam `data-stage="dark"`: o `build-tokens.mjs` aplica o mesmo bloco do escuro a `[data-stage='dark']`, então tudo dentro do palco usa os tokens do escuro em qualquer tema, sem cor solta nos componentes. O fundo do palco escuro é `color.bg.deep` (preto no escuro), e o do claro é `color.bg.stage` (creme no claro, `#111111` no escuro). Assim os palcos continuam diferentes no tema escuro, e os cartões (`bg.surface`) continuam se destacando dos dois. O texto terciário do escuro dá 5,97:1 sobre o preto.
