import type { ReactNode } from 'react';
import styles from './phone.module.css';

/**
 * Moldura de celular desenhada em CSS, genérica de propósito (sem marca de aparelho): o produto é a tela.
 * As medidas da câmera e do traço de início são em `cqw` (largura da tela), para crescer e encolher
 * junto com a moldura. A tela recebe conteúdo em HTML: hoje, as prévias em cartão com dados fictícios.
 * Para capturas reais do app, passe uma imagem de 390 × 844 como filho (só dados fictícios).
 */
export function Phone({
  title,
  children,
  className,
}: {
  /** Título grande da tela, como no topo das abas do app. */
  title?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <figure className={`${styles.phone} ${className ?? ''}`}>
      <span aria-hidden className={`${styles.button} ${styles.buttonLeftTop}`} />
      <span aria-hidden className={`${styles.button} ${styles.buttonLeftBottom}`} />
      <span aria-hidden className={`${styles.button} ${styles.buttonRight}`} />
      <div className={styles.frame}>
        <div className={styles.screen}>
          <span aria-hidden className={styles.camera} />
          <div className={styles.content}>
            {title ? <p className={styles.screenTitle}>{title}</p> : null}
            {children}
          </div>
          <span aria-hidden className={styles.home} />
          <span aria-hidden className={styles.glare} />
        </div>
      </div>
    </figure>
  );
}
