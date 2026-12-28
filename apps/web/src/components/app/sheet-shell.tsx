import { X } from '@phosphor-icons/react/dist/ssr';
import Link from 'next/link';
import type { ReactNode } from 'react';
import styles from './sheet-shell.module.css';

/**
 * Casca das telas de detalhe, como uma folha do iOS: X de vidro à esquerda, título curto centralizado
 * e entrada com `.page-enter`. O título da folha não é o h1: o h1 continua no conteúdo (um por tela).
 * No computador, o conteúdo fica numa coluna de até 760 px, a não ser com `wide`.
 */
export function SheetShell({
  title,
  closeHref,
  closeLabel,
  wide = false,
  children,
}: {
  title: string;
  closeHref: string;
  /** Para onde o X leva, dito para o leitor de tela ("Voltar para Vagas"). */
  closeLabel: string;
  /** Telas com duas colunas no computador (o currículo, as análises) usam a largura toda. */
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={`page-enter ${styles.sheet}`}>
      <header className={styles.header}>
        <Link
          href={closeHref}
          aria-label={closeLabel}
          className={`glass pressable ${styles.close}`}
        >
          <X size={20} weight="bold" aria-hidden />
        </Link>
        <p className={styles.title} aria-hidden>
          {title}
        </p>
      </header>
      <div className={wide ? styles.wide : styles.column}>{children}</div>
    </div>
  );
}

/**
 * Rodapé com a ação principal, ao alcance do polegar no celular. No computador, a ação segue o
 * conteúdo, sem ficar presa embaixo.
 */
export function BottomAction({ children }: { children: ReactNode }) {
  return (
    <div className={styles.bottom}>
      <div className={styles.bottomInner}>{children}</div>
    </div>
  );
}
