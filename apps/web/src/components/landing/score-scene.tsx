'use client';

import { CheckCircle, Warning, WarningOctagon } from '@phosphor-icons/react/dist/ssr';
import { useInView, useMotionValueEvent, useScroll, useSpring, useTransform } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { scoreLabel, scoreTone } from '../../lib/analysis';
import { RECOMMENDATIONS } from './previews';
import { RingShape, toneColor } from './score-ring';
import shared from './shared.module.css';
import styles from './score-scene.module.css';

/**
 * Um perfil de exemplo (fictício) que resolve as lacunas uma a uma. Os ganhos de pontos são os da
 * rubrica do score (ADR 0013), os mesmos da prévia "O que fazer agora"; as faixas e os textos de cada
 * faixa são os do produto (`scoreLabel` e `scoreTone`). Começa em 57 e termina em 82, o valor da prévia.
 */
const START = 57;
const STEPS = [
  {
    kicker: 'Ponto de partida',
    title: 'Um perfil com lacunas',
    body: 'Sem resultados medidos, sem idiomas e sem um projeto à vista. As lacunas aparecem com o que fazer para resolver cada uma.',
    score: START,
  },
  ...RECOMMENDATIONS.reduce<Array<{ kicker: string; title: string; body: string; score: number }>>(
    (acc, item) => {
      const previous = acc.at(-1)?.score ?? START;
      acc.push({
        kicker: `+${item.gain} pontos`,
        title: item.title,
        body: item.text,
        score: previous + item.gain,
      });
      return acc;
    },
    [],
  ),
];

const ICONS = { success: CheckCircle, warning: Warning, danger: WarningOctagon } as const;

function ToneLabel({ score }: { score: number }) {
  const tone = scoreTone(score);
  const Icon = tone === 'success' || tone === 'warning' ? ICONS[tone] : ICONS.danger;
  return (
    <p className={styles.tone} data-tone={tone}>
      <Icon size={20} weight="fill" aria-hidden />
      {scoreLabel(score)}
    </p>
  );
}

function Step({
  index,
  active,
  onActive,
}: {
  index: number;
  active: boolean;
  onActive: (i: number) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: '-45% 0px -45% 0px' });
  useEffect(() => {
    if (inView) onActive(index);
  }, [inView, index, onActive]);
  const step = STEPS[index];
  if (!step) return null;
  return (
    <div ref={ref} className={styles.step} data-active={active}>
      <div>
        <p className={shared.eyebrow}>{step.kicker}</p>
        <h3 className={`display ${styles.stepTitle}`}>{step.title}</h3>
        <p className={shared.lead}>{step.body}</p>
        <p className={styles.stepScore}>
          Score do exemplo: <strong className="tabular">{step.score}</strong>
        </p>
      </div>
    </div>
  );
}

/**
 * A cena ligada à rolagem: o anel sobe de faixa conforme a página rola (suavizado por uma mola), e a
 * cor muda por faixa com os tokens de status, sempre com ícone e texto.
 */
export function ScoreScene() {
  const scene = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: scene, offset: ['start center', 'end center'] });
  const stops = STEPS.map((s) => s.score);
  const raw = useTransform(
    scrollYProgress,
    [0, 0.125, 0.375, 0.625, 0.875, 1],
    [
      START,
      stops[0] ?? START,
      stops[1] ?? START,
      stops[2] ?? START,
      stops[3] ?? START,
      stops[3] ?? START,
    ],
  );
  const score = useSpring(raw, { stiffness: 120, damping: 24, mass: 0.6 });
  const color = useTransform(score, (v) => toneColor(Math.round(v)));
  const [shown, setShown] = useState(START);
  useMotionValueEvent(score, 'change', (v) => setShown(Math.round(v)));

  return (
    <section
      id="score"
      data-nav="dark"
      data-stage="dark"
      aria-labelledby="score-titulo"
      className={`${shared.stageDark} ${styles.section}`}
    >
      <div className={shared.container}>
        <p className={shared.eyebrow}>Score explicável</p>
        <h2 id="score-titulo" className={`display ${shared.title} ${styles.title}`}>
          Cada lacuna resolvida vale pontos.
        </h2>
        <p className={shared.lead}>
          Cada recomendação diz quantos pontos vale. Veja um perfil de exemplo subir de faixa
          conforme as lacunas são resolvidas.
        </p>
      </div>

      <div ref={scene} className={`${shared.container} ${styles.scene}`}>
        {/* O anel: preso enquanto o texto rola (no celular, preso no alto, sobre um fundo). */}
        <div className={styles.stickyWrap}>
          <div className={styles.visual}>
            <RingShape
              className={styles.ring}
              progress={score}
              stroke={7}
              color={color}
              label={<span className="tabular">{shown}</span>}
            />
            <div aria-live="off">
              <ToneLabel score={shown} />
            </div>
          </div>
        </div>
        <div className={styles.steps}>
          {STEPS.map((step, i) => (
            <Step key={step.title} index={i} active={active === i} onActive={setActive} />
          ))}
        </div>
      </div>

      <div className={shared.container}>
        <p className={`${shared.small} ${styles.note}`}>
          Exemplo com dados fictícios. O score mede a qualidade e a preparação do perfil e não
          indica chance de contratação.
        </p>
      </div>
    </section>
  );
}
