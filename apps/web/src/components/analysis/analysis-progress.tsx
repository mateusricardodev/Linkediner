'use client';

import { useEffect, useState } from 'react';
import { analysisTips, estimateProgress, TIP_MS } from '../../lib/analysis-progress';
import styles from './analysis-progress.module.css';

const TICK_MS = 250;

export function AnalysisProgress({
  startedAt,
  subject,
  done = false,
}: {
  /** Quando a análise foi criada (ISO). */
  startedAt: string;
  subject: string;
  /** A análise ficou pronta: a barra completa antes de dar lugar ao resultado. */
  done?: boolean;
}) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (done) return;
    const timer = setInterval(() => setNow(Date.now()), TICK_MS);
    return () => clearInterval(timer);
  }, [done]);

  const start = Date.parse(startedAt);
  // Relógio do aparelho atrasado ou data inválida: conta a partir de agora.
  const elapsedMs = Number.isFinite(start) ? Math.max(0, now - start) : 0;
  const value = done ? 100 : Math.max(3, Math.round(estimateProgress(elapsedMs / 1000)));
  const tips = analysisTips(subject);
  const tipIndex = Math.floor(elapsedMs / TIP_MS) % tips.length;

  return (
    <div className={styles.card}>
      <p className={styles.tip} key={tipIndex}>
        {tips[tipIndex]}
      </p>
      <div className={styles.row}>
        <div
          className={styles.track}
          role="progressbar"
          aria-label={`Progresso da análise do seu ${subject}`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={value}
          aria-valuetext={done ? 'Pronta' : `Cerca de ${value}%`}
        >
          <span className={styles.fill} style={{ transform: `translateX(${value - 100}%)` }} />
        </div>
        <span className={styles.value} aria-hidden>
          {value}%
        </span>
      </div>
    </div>
  );
}
