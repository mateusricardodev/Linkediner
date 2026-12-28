import Link from 'next/link';
import { SIGN_UP } from './content';
import { ScoreRing } from './score-ring';
import shared from './shared.module.css';
import styles from './closing.module.css';

/** Fecho, no palco escuro: o anel se desenha de novo quando entra na tela, e o número conta. */
export function Closing() {
  return (
    <section
      data-nav="dark"
      data-stage="dark"
      aria-labelledby="fecho-titulo"
      className={`${shared.stageDark} ${styles.section}`}
    >
      <div className={`${shared.container} ${styles.inner}`}>
        <ScoreRing value={82} size={136} stroke={10} trigger="view" count />
        <h2 id="fecho-titulo" className={`display ${shared.title} ${styles.title}`}>
          Veja o que está tirando pontos do seu currículo
        </h2>
        <p className={`${shared.lead} ${styles.lead}`}>
          Leva poucos minutos e não precisa de cartão de crédito.
        </p>
        <Link href={SIGN_UP} className={`${shared.btn} ${shared.btnPrimary} ${styles.cta}`}>
          Analisar meu currículo grátis
        </Link>
        <p className={shared.small}>Exemplo com dados fictícios.</p>
      </div>
    </section>
  );
}
