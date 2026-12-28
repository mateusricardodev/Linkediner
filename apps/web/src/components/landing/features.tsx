'use client';

import { CheckCircle } from '@phosphor-icons/react/dist/ssr';
import { AnimatePresence, motion, useInView } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { EASE } from '../../lib/motion';
import { features, trust } from './content';
import { Phone } from './phone';
import { PREVIEWS } from './previews';
import shared from './shared.module.css';
import styles from './features.module.css';

type Feature = (typeof features)[number];

function ChapterPreview({ feature }: { feature: Feature }) {
  const Preview = PREVIEWS[feature.preview];
  return (
    <Phone title={feature.eyebrow}>
      <Preview />
    </Phone>
  );
}

/** Um capítulo: avisa quando está no meio da tela, para a prévia presa trocar. */
function Chapter({
  feature,
  index,
  onActive,
}: {
  feature: Feature;
  index: number;
  onActive: (i: number) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: '-48% 0px -48% 0px' });
  useEffect(() => {
    if (inView) onActive(index);
  }, [inView, index, onActive]);

  return (
    <div ref={ref} id={feature.id} className={styles.chapter}>
      <p className={shared.eyebrow}>{feature.eyebrow}</p>
      <h2 className={`display ${styles.chapterTitle}`}>{feature.title}</h2>
      <p className={shared.lead}>{feature.text}</p>
      <ul className={`${shared.checks} ${styles.checks}`}>
        {feature.bullets.map((bullet) => (
          <li key={bullet}>
            <CheckCircle size={20} weight="fill" aria-hidden />
            {bullet}
          </li>
        ))}
      </ul>
      {/* No celular, cada capítulo traz a sua prévia logo abaixo do texto. */}
      <div className={styles.inlinePreview}>
        <ChapterPreview feature={feature} />
      </div>
    </div>
  );
}

/**
 * Recursos, no palco claro. No computador, a prévia fica presa enquanto os quatro capítulos rolam, e
 * troca com um fundido curto quando outro capítulo chega ao meio da tela.
 */
export function Features() {
  const [active, setActive] = useState(0);
  const feature = features[active] ?? features[0];

  return (
    <section
      id="recursos"
      data-nav="light"
      aria-label="Recursos"
      className={`${shared.stageLight} ${styles.section}`}
    >
      <div className={shared.container}>
        <ul className={styles.trust}>
          {trust.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <div className={styles.grid}>
          <div>
            {features.map((f, i) => (
              <Chapter key={f.id} feature={f} index={i} onActive={setActive} />
            ))}
          </div>

          <div className={styles.aside} aria-hidden>
            <div className={styles.sticky}>
              <div className={styles.stickyPhone}>
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.div
                    key={feature.id}
                    initial={{ opacity: 0, y: 28, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -20, scale: 0.98 }}
                    transition={{ duration: 0.6, ease: EASE }}
                  >
                    <ChapterPreview feature={feature} />
                  </motion.div>
                </AnimatePresence>
                {/* Onde estamos: um ponto por capítulo. */}
                <ol className={styles.dots}>
                  {features.map((f, i) => (
                    <li key={f.id}>
                      <span className={i === active ? styles.dotActive : styles.dot} />
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
