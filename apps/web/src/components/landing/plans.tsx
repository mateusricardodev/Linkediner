import { CheckCircle } from '@phosphor-icons/react/dist/ssr';
import { Badge } from '../ui';
import { plans } from './content';
import shared from './shared.module.css';
import styles from './plans.module.css';

/** Planos, no palco escuro. */
export function Plans() {
  return (
    <section
      id="planos"
      data-nav="dark"
      data-stage="dark"
      aria-labelledby="planos-titulo"
      className={`${shared.stageDark} ${styles.section}`}
    >
      <div className={shared.container}>
        <p className={shared.eyebrow}>Planos</p>
        <h2 id="planos-titulo" className={`display ${shared.title}`}>
          Planos
        </h2>
        <p className={shared.lead}>Comece no gratuito e mude quando precisar. Preços em breve.</p>
        <div className={styles.plans}>
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`${styles.plan} ${plan.highlight ? styles.highlight : ''}`}
            >
              <div className={styles.head}>
                <h3 className={styles.name}>{plan.name}</h3>
                {plan.highlight ? <Badge tone="info">Recomendado</Badge> : null}
              </div>
              <p className={styles.note}>{plan.note}</p>
              <ul className={`${shared.checks} ${styles.items}`}>
                {plan.items.map((item) => (
                  <li key={item}>
                    <CheckCircle size={18} weight="fill" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
