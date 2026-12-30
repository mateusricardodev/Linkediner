import {
  Briefcase,
  CaretRight,
  FileMagnifyingGlass,
  FilePlus,
} from '@phosphor-icons/react/dist/ssr';
import { IconTile } from '../app/icon-tile';
import { ScoreRing } from './score-ring';
import styles from './app-home-preview.module.css';

/** Os mesmos três atalhos do topo do Início do app. */
const SHORTCUTS = [
  { label: 'Analisar currículo', icon: FileMagnifyingGlass },
  { label: 'Gerar currículo', icon: FilePlus },
  { label: 'Ver vagas', icon: Briefcase },
];

/**
 * A tela inicial do app dentro da moldura de celular: os atalhos do Início e o cartão do perfil, com
 * dados fictícios. É uma imagem: não tem nada que se clique.
 */
export function AppHomePreview() {
  return (
    <>
      <p className={styles.greeting}>Olá, Ana</p>
      <ul className={styles.group}>
        {SHORTCUTS.map(({ label, icon: ShortcutIcon }) => (
          <li key={label} className={styles.row}>
            <IconTile tone="action">
              <ShortcutIcon size={16} weight="fill" />
            </IconTile>
            <span className={styles.rowLabel}>{label}</span>
            <CaretRight size={14} weight="bold" aria-hidden className={styles.chevron} />
          </li>
        ))}
      </ul>
      <p className={styles.section}>Seu perfil</p>
      <div className={styles.score}>
        <ScoreRing value={82} size={64} stroke={6} delay={0.3} />
        <span className={styles.scoreText}>
          <span className={styles.scoreTitle}>Pronto para candidaturas</span>
          <span className={styles.scoreNote}>6 experiências com descrição e data</span>
        </span>
      </div>
      <div className={styles.gap}>
        <span className={styles.gain}>+15</span>
        <span className={styles.scoreText}>
          <span className={styles.scoreTitle}>Inclua resultados medidos</span>
          <span className={styles.scoreNote}>Use só números reais.</span>
        </span>
      </div>
    </>
  );
}
