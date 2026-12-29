'use client';

import { ArrowDown } from '@phosphor-icons/react/dist/ssr';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import Link from 'next/link';
import { useRef, type ReactNode } from 'react';
import { SIGN_UP } from './content';
import { Phone } from './phone';
import { RecommendationsPreview, ScorePreview } from './previews';
import shared from './shared.module.css';
import styles from './hero.module.css';

/**
 * Abertura, no palco escuro. Ao rolar, o texto some e sobe, a prévia sobe mais devagar (parallax) e a
 * luz ambiente se apaga até 40%. O parágrafo principal (o LCP) não tem entrada animada: aparece já na
 * primeira pintura, sem esperar o JavaScript.
 */
export function Hero({ notice }: { notice?: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const copyOpacity = useTransform(scrollYProgress, [0.06, 0.38], [1, 0]);
  // Com "reduzir movimento", nada se desloca: só o fundido fica. O style é sempre o mesmo, para o HTML
  // do servidor e o do navegador baterem.
  const copyY = useTransform(scrollYProgress, [0.06, 0.38], [0, reduce ? 0 : -48]);
  const stageY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -90]);
  const glow = useTransform(scrollYProgress, [0, 0.6], [1, 0.4]);

  return (
    <section
      ref={ref}
      id="topo"
      data-nav="dark"
      data-stage="dark"
      aria-labelledby="hero-titulo"
      className={`${shared.stageDark} ${styles.hero}`}
    >
      <motion.div aria-hidden className={styles.glow} style={{ opacity: glow }} />

      <div className={`${shared.container} ${styles.grid}`}>
        <motion.div className={styles.copy} style={{ opacity: copyOpacity, y: copyY }}>
          {notice}
          <p className={shared.eyebrow}>Para profissionais de tecnologia</p>
          <h1 id="hero-titulo" className={`display ${styles.title}`}>
            Seu currículo pronto para os filtros de recrutamento,{' '}
            <span className={styles.muted}>sem inventar nada.</span>
          </h1>
          <p className={`${shared.lead} ${styles.lead}`}>
            Envie seu currículo e veja o que está tirando pontos do seu perfil. Gere uma versão para
            ATS a partir do que você já fez, compare com as vagas e acompanhe cada candidatura.
          </p>
          <div className={styles.ctas}>
            <Link href={SIGN_UP} className={`${shared.btn} ${shared.btnPrimary}`}>
              Analisar meu currículo grátis
            </Link>
            <a href="#como-funciona" className={shared.linkArrow}>
              Ver como funciona
              <ArrowDown size={16} weight="bold" aria-hidden />
            </a>
          </div>
          <p className={shared.small}>Plano gratuito, sem cartão de crédito.</p>
        </motion.div>

        <motion.div className={styles.stage} style={{ y: stageY }}>
          <Phone title="Seu perfil" className={styles.phone}>
            <ScorePreview />
            <RecommendationsPreview />
          </Phone>
          <p className={`${shared.small} ${styles.caption}`}>Exemplo com dados fictícios.</p>
        </motion.div>
      </div>
    </section>
  );
}
