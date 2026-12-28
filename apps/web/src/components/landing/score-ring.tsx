'use client';

import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { scoreTone } from '../../lib/analysis';
import styles from './score-ring.module.css';

const TONE_COLOR = {
  success: 'var(--color-status-success)',
  warning: 'var(--color-status-warning)',
  danger: 'var(--color-status-danger)',
} as const;

export function toneColor(score: number): string {
  const tone = scoreTone(score);
  return tone === 'success' || tone === 'warning' || tone === 'danger'
    ? TONE_COLOR[tone]
    : TONE_COLOR.danger;
}

/**
 * Desenho do anel para quem já tem o valor como MotionValue (a cena ligada à rolagem). Cresce com o
 * contêiner: o tamanho e o corpo do número vêm da classe passada.
 */
export function RingShape({
  progress,
  stroke,
  color,
  label,
  className,
}: {
  /** De 0 a 100. */
  progress: MotionValue<number>;
  /** Espessura, em unidades de um anel de 100. */
  stroke: number;
  color: string | MotionValue<string>;
  label: ReactNode;
  className?: string;
}) {
  const radius = (100 - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = useTransform(progress, (v) => circumference * (1 - v / 100));
  return (
    <div className={`${styles.ring} ${styles.fluid} ${className ?? ''}`}>
      <svg viewBox="0 0 100 100" aria-hidden>
        <circle
          className={styles.track}
          cx={50}
          cy={50}
          r={radius}
          fill="none"
          strokeWidth={stroke}
        />
        <motion.circle
          cx={50}
          cy={50}
          r={radius}
          fill="none"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          style={{ strokeDashoffset: offset, stroke: color }}
        />
      </svg>
      <span className={styles.label}>{label}</span>
    </div>
  );
}

/**
 * A assinatura da página: o anel do score se desenha ao aparecer e o número conta até o valor.
 * O HTML do servidor já traz o número certo; o anel começa vazio e, sem JavaScript, o <noscript>
 * do layout o mostra cheio até o valor (`--ring-final`). Com "reduzir movimento", aparece pronto.
 *
 * `count`: o número conta a partir de zero. Fica desligado no topo da página, onde o número aparece
 * já na primeira pintura (contar a partir de zero faria o valor piscar quando o JavaScript chega).
 */
export function ScoreRing({
  value,
  size = 112,
  stroke = 8,
  trigger = 'mount',
  count = false,
  delay = 0,
}: {
  value: number;
  size?: number;
  stroke?: number;
  /** "mount": desenha ao abrir a página; "view": quando o anel entra na tela. */
  trigger?: 'mount' | 'view';
  count?: boolean;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: '0px 0px -15% 0px' });
  const progress = useMotionValue(0);
  const shown = useMotionValue(value);
  const rounded = useTransform(shown, (v) => Math.round(v));
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = useTransform(progress, (v) => circumference * (1 - v / 100));
  const go = trigger === 'mount' || inView;

  useEffect(() => {
    if (!go) return;
    if (reduce) {
      progress.set(value);
      shown.set(value);
      return;
    }
    const ease = [0.65, 0, 0.35, 1] as const;
    if (count) shown.set(0);
    const ring = animate(progress, value, { duration: 1.1, ease, delay });
    const number = count ? animate(shown, value, { duration: 1.1, ease, delay }) : undefined;
    return () => {
      ring.stop();
      number?.stop();
    };
  }, [go, reduce, value, count, delay, progress, shown]);

  return (
    <div
      ref={ref}
      className={styles.ring}
      style={
        {
          width: size,
          height: size,
          '--ring-final': `${circumference * (1 - value / 100)}px`,
        } as CSSProperties
      }
      role="img"
      aria-label={`Score ${value} de 100`}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden>
        <circle
          className={styles.track}
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={stroke}
        />
        <motion.circle
          className="ring-draw"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          style={{ strokeDashoffset: offset, stroke: toneColor(value) }}
        />
      </svg>
      <motion.span aria-hidden className={styles.label} style={{ fontSize: size * 0.3 }}>
        {rounded}
      </motion.span>
    </div>
  );
}
