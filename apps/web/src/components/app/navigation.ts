/**
 * Mapa da navegação da área logada (docs/INTERFACE.md). Sem React, para ter testes.
 *
 * No celular, a barra de baixo tem cinco lugares: Início e Vagas, a ação principal no meio
 * (Analisar currículo), Candidaturas e Mais. Mais reúne Análise de LinkedIn, Gerar currículo e
 * Perfil. No computador, a barra lateral mostra tudo em linhas, com a ação principal no topo.
 */
export const PRIMARY_ACTION = { href: '/analise-curriculo', label: 'Analisar currículo' } as const;

export const MOBILE_TABS = [
  { href: '/inicio', label: 'Início', matches: ['/inicio'] },
  { href: '/vagas', label: 'Vagas', matches: ['/vagas'] },
  { href: '/candidaturas', label: 'Candidaturas', matches: ['/candidaturas'] },
  {
    href: '/mais',
    label: 'Mais',
    matches: ['/mais', '/analise-linkedin', '/curriculo', '/perfil', '/conta'],
  },
] as const;

export const SIDEBAR_TABS = [
  { href: '/inicio', label: 'Início' },
  { href: '/vagas', label: 'Vagas' },
  { href: '/candidaturas', label: 'Candidaturas' },
  { href: '/analise-linkedin', label: 'Análise de LinkedIn' },
  { href: '/curriculo', label: 'Gerar currículo' },
] as const;

const within = (pathname: string, href: string) =>
  pathname === href || pathname.startsWith(`${href}/`);

/** A aba da barra de baixo que fica marcada, ou -1 (na ação principal, nenhuma). */
export function mobileTabIndex(pathname: string): number {
  return MOBILE_TABS.findIndex((tab) => tab.matches.some((href) => within(pathname, href)));
}

/** A linha da barra lateral que fica marcada, ou -1 (Perfil e a ação principal têm marca própria). */
export function sidebarTabIndex(pathname: string): number {
  return SIDEBAR_TABS.findIndex((tab) => within(pathname, tab.href));
}

/** Lugar da aba na barra de baixo: o do meio é da ação principal, então as duas últimas pulam um. */
export const CENTER_SLOT = 2;
export const slotOf = (tab: number) => (tab < CENTER_SLOT ? tab : tab + 1);

/** Telas de detalhe abrem como folhas: sem a barra de baixo no celular, com o X para voltar. */
export function isSheet(pathname: string): boolean {
  return /^\/(vagas|candidaturas|analise-curriculo|analise-linkedin|curriculo)\/[^/]+/.test(
    pathname,
  );
}

export const isPrimaryAction = (pathname: string) => within(pathname, PRIMARY_ACTION.href);
