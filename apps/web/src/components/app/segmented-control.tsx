'use client';

import type { CSSProperties, ReactNode } from 'react';
import styles from './segmented-control.module.css';

export interface Segment<T extends string> {
  id: T;
  label: string;
  /** Ícone opcional, sempre acompanhado do texto. */
  icon?: ReactNode;
}

/**
 * Controle segmentado do iOS: um marcador desliza de uma opção à outra. É um grupo de rádios, então
 * as setas do teclado trocam de opção.
 */
export function SegmentedControl<T extends string>({
  label,
  segments,
  value,
  onChange,
}: {
  label: string;
  segments: Segment<T>[];
  value: T;
  onChange: (next: T) => void;
}) {
  const index = Math.max(
    0,
    segments.findIndex((s) => s.id === value),
  );
  const move = (step: number) => {
    const next = segments[(index + step + segments.length) % segments.length];
    if (next) onChange(next.id);
  };
  return (
    <div
      role="radiogroup"
      aria-label={label}
      className={styles.control}
      data-dense={segments.length > 3 ? '' : undefined}
      style={{ '--count': segments.length, '--index': index } as CSSProperties}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
          event.preventDefault();
          move(1);
        } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
          event.preventDefault();
          move(-1);
        }
      }}
    >
      <span aria-hidden className={styles.marker} />
      {segments.map((segment) => {
        const checked = segment.id === value;
        return (
          <button
            key={segment.id}
            type="button"
            role="radio"
            aria-checked={checked}
            tabIndex={checked ? 0 : -1}
            className={`pressable ${styles.option}`}
            onClick={() => onChange(segment.id)}
          >
            {segment.icon}
            <span className={styles.text}>{segment.label}</span>
          </button>
        );
      })}
    </div>
  );
}
