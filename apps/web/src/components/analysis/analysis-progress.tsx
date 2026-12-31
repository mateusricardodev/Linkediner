'use client';

import { useEffect, useState } from 'react';
import { analysisTips, estimateProgress, TIP_MS } from '../../lib/analysis-progress';
import styles from './analysis-progress.module.css';

const TICK_MS = 250;
const FINISH_PAUSE_MS = 700;

/**
 * Quando o pedido sai de `from` (processando) para `to` (pronto) com a página aberta, segura a
 * barra em 100% por um instante antes de mostrar o resultado, para o fim não parecer um salto.
 */
export function useFinishPause(status: string | undefined, from: string, to: string) {
  const [previous, setPrevious] = useState(status);
  const [finishing, setFinishing] = useState(false);
  // Na própria renderização (estado derivado), para o resultado não aparecer por um quadro antes.
  if (status !== previous) {
    setPrevious(status);
    if (previous === from && status === to) setFinishing(true);
  }
  useEffect(() => {
    if (!finishing) return;
    const timer = setTimeout(() => setFinishing(false), FINISH_PAUSE_MS);
    return () => clearTimeout(timer);
  }, [finishing]);
  return finishing;
}

/** Barra estimada e frases que se revezam, para a espera da análise e da geração do currículo. */
export function AnalysisProgress({
  startedAt,
  subject,
  tips: customTips,
  label,
  done = false,
}: {
  /** Quando o pedido foi criado (ISO). */
  startedAt: string;
  subject: string;
  /** Frases próprias. Sem elas, as da análise do `subject`. */
  tips?: readonly string[];
  /** Nome da barra para leitores de tela. */
  label?: string;
  /** O pedido ficou pronto: a barra completa antes de dar lugar ao resultado. */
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
  const tips = customTips ?? analysisTips(subject);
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
          aria-label={label ?? `Progresso da análise do seu ${subject}`}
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
