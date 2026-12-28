import type { ReactNode } from 'react';
import styles from './icon-tile.module.css';

/**
 * O quadradinho do ícone, como no Ajustes do iPhone: a cor ajuda a achar o item de relance.
 * - "action" (azul): o item é uma ação.
 * - Tons de estado (success, warning, danger): só quando o item mostra um estado de verdade, e
 *   sempre com texto ao lado.
 * - "neutral": explicação ou conta, nem ação nem estado.
 */
export type TileTone = 'neutral' | 'action' | 'success' | 'warning' | 'danger';

export function IconTile({ tone = 'neutral', children }: { tone?: TileTone; children: ReactNode }) {
  return (
    <span className={styles.tile} data-tone={tone} aria-hidden>
      {children}
    </span>
  );
}
