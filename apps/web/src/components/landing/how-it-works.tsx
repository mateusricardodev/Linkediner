'use client';

import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import Link from 'next/link';
import { useRef } from 'react';
import { SIGN_UP, steps } from './content';
import shared from './shared.module.css';
import styles from './how-it-works.module.css';

/**
 * Os quatro passos, ligados por uma linha que se preenche com a rolagem (na vertical no celular, na
 * horizontal no computador).
 */
export function HowItWorks() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] });
  const progress = useSpring(useTransform(scrollYProgress, [0, 1], [0, 1]), {
    stiffness: 140,
    damping: 26,
  });

  return (
    <section
      id="como-funciona"
      data-nav="light"
      aria-labelledby="como-funciona-titulo"
      className={`${shared.stageLight} ${styles.section}`}
    >
      <div className={shared.container}>
        <p className={shared.eyebrow}>Como funciona</p>
        <h2 id="como-funciona-titulo" className={`display ${shared.title} ${styles.title}`}>
          Do currículo à candidatura em quatro passos
        </h2>

        <ol ref={ref} className={styles.steps}>
          <span aria-hidden className={styles.track} />
          <motion.span aria-hidden className={styles.fillY} style={{ scaleY: progress }} />
          <motion.span aria-hidden className={styles.fillX} style={{ scaleX: progress }} />
          {steps.map((step, index) => (
            <li key={step.title} className={styles.step}>
              <span className={`${styles.number} tabular`}>{index + 1}</span>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.stepText}>{step.text}</p>
            </li>
          ))}
        </ol>

        <Link href={SIGN_UP} className={`${shared.btn} ${shared.btnPrimary} ${styles.cta}`}>
          Começar grátis
        </Link>
      </div>
    </section>
  );
}
