'use client';

import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import type { CSSProperties } from 'react';
import { safePath } from '../../../lib/safe-path';
import styles from './entrada.module.css';

const TABS = [
  {
    href: '/entrar',
    label: 'Entrar',
    title: 'Bem-vindo de volta.',
    lead: 'Entre para ver o seu score, as suas vagas e as suas candidaturas.',
  },
  {
    href: '/criar-conta',
    label: 'Criar conta',
    title: 'Comece pelo seu currículo.',
    lead: 'A conta é gratuita e não pede cartão de crédito. Envie o seu currículo e veja o que está tirando pontos do seu perfil.',
  },
] as const;

/**
 * Título da tela e abas Entrar e Criar conta. As abas são links (cada uma tem o seu endereço), com um
 * marcador que desliza até a escolhida, como o controle segmentado do iOS. O `next` segue junto.
 */
export function AuthIntro() {
  const pathname = usePathname();
  const next = safePath(useSearchParams().get('next'));
  const index = Math.max(
    0,
    TABS.findIndex((tab) => tab.href === pathname),
  );
  const current = TABS[index] ?? TABS[0];
  const withNext = (href: string) =>
    next === '/inicio' ? href : `${href}?next=${encodeURIComponent(next)}`;

  return (
    <>
      <p className={styles.formEyebrow}>{current.label}</p>
      <h1 className={`display ${styles.title}`}>{current.title}</h1>
      <p className={styles.lead}>{current.lead}</p>
      <nav
        aria-label="Entrar ou criar conta"
        className={styles.tabs}
        style={{ '--index': index } as CSSProperties}
      >
        <span aria-hidden className={styles.tabMarker} />
        {TABS.map((tab) => (
          <Link
            key={tab.href}
            href={withNext(tab.href)}
            replace
            scroll={false}
            aria-current={tab.href === pathname ? 'page' : undefined}
            className={`pressable ${styles.tab}`}
          >
            {tab.label}
          </Link>
        ))}
      </nav>
    </>
  );
}
