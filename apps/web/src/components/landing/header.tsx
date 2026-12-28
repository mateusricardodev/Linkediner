'use client';

import { useMotionValueEvent, useScroll } from 'motion/react';
import Link from 'next/link';
import { useState } from 'react';
import { SECTIONS, SIGN_UP } from './content';
import shared from './shared.module.css';
import styles from './header.module.css';

type Stage = 'dark' | 'light';

/** Qual palco está sob a barra: cada seção diz o seu com data-nav="dark" ou "light". */
function stageUnderBar(): Stage {
  for (const el of document.elementsFromPoint(window.innerWidth / 2, 28)) {
    if (el.closest('header')) continue;
    const stage = el.closest<HTMLElement>('[data-nav]');
    if (stage) return stage.dataset.nav === 'light' ? 'light' : 'dark';
  }
  return 'dark';
}

/**
 * A seção em leitura: a última cujo topo já passou de 40% da altura da tela. Se ela não tem atalho no
 * cabeçalho (o hero, a cena do score, o fecho), nenhum atalho fica marcado.
 */
function sectionInView(): string | null {
  let current: string | null = null;
  for (const el of document.querySelectorAll<HTMLElement>('main > section')) {
    if (el.getBoundingClientRect().top <= window.innerHeight * 0.4) current = el.id || null;
  }
  return SECTIONS.some((s) => s.id === current) ? current : null;
}

/**
 * Barra fina. Transparente sobre o hero; ao rolar mais de 24 px, ganha vidro na cor do palco que está
 * embaixo (data-stage="dark" leva os tokens do escuro). No computador, os atalhos das seções, com a
 * seção em leitura marcada.
 */
export function Header() {
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  const [stage, setStage] = useState<Stage>('dark');
  const [active, setActive] = useState<string | null>(null);

  useMotionValueEvent(scrollY, 'change', (y) => {
    setSolid(y > 24);
    setStage(stageUnderBar());
    setActive(sectionInView());
  });

  return (
    <header
      className={`${styles.header} ${solid ? styles.solid : ''}`}
      data-stage={stage === 'dark' ? 'dark' : undefined}
    >
      <div className={`${shared.container} ${styles.inner}`}>
        <Link href="/" className={styles.brand} aria-label="LinkedIner, página inicial">
          <span className={styles.mark} aria-hidden>
            L
          </span>
          LinkedIner
        </Link>
        <nav className={styles.nav} aria-label="Seções">
          <ul>
            {SECTIONS.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className={styles.navLink}
                  aria-current={active === id ? 'true' : undefined}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className={styles.actions}>
          <Link href="/entrar" className={styles.signIn}>
            Entrar
          </Link>
          <Link href={SIGN_UP} className={`${shared.btn} ${shared.btnSmall} ${shared.btnPrimary}`}>
            Começar grátis
          </Link>
        </div>
      </div>
    </header>
  );
}
