import { Plus } from '@phosphor-icons/react/dist/ssr';
import { faq } from './content';
import shared from './shared.module.css';
import styles from './faq.module.css';

export function Faq() {
  return (
    <section
      id="perguntas"
      data-nav="light"
      aria-labelledby="perguntas-titulo"
      className={`${shared.stageLight} ${styles.section}`}
    >
      <div className={`${shared.container} ${styles.inner}`}>
        <div>
          <p className={shared.eyebrow}>Perguntas</p>
          <h2 id="perguntas-titulo" className={`display ${shared.title} ${styles.title}`}>
            Perguntas frequentes
          </h2>
        </div>
        <div className={styles.list}>
          {faq.map((item) => (
            <details key={item.q} className={styles.item}>
              <summary>
                {item.q}
                <Plus size={18} weight="bold" aria-hidden className={styles.icon} />
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
