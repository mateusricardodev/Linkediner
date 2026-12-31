import Link from 'next/link';
import { Suspense, type ReactNode } from 'react';
import { AppHomePreview } from '../../../components/landing/app-home-preview';
import { Phone } from '../../../components/landing/phone';
import { AuthIntro } from './auth-intro';
import styles from './entrada.module.css';

/**
 * Entrar e Criar conta dividem este layout, para as abas ficarem montadas na troca e o marcador
 * deslizar de uma para a outra. Na esquerda, o palco escuro da landing: o texto e, ao lado, o celular
 * inteiro com a tela inicial do app (dados fictícios); na direita, o formulário. No celular, só o formulário.
 */
export default function EntradaLayout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.page}>
      <header className={styles.top}>
        <Link href="/" className={styles.brand} aria-label="LinkedIner, página inicial">
          <span className={styles.mark} aria-hidden>
            L
          </span>
          LinkedIner
        </Link>
      </header>

      <main id="conteudo" className={styles.grid}>
        <section data-stage="dark" className={styles.showcase} aria-label="Prévia do app">
          <span aria-hidden className={styles.glow} />
          <div className={styles.showcaseText}>
            <p className={styles.eyebrow}>Para profissionais de tecnologia</p>
            <p className={`display ${styles.showcaseTitle}`}>
              Seu currículo pronto para os filtros de recrutamento.
            </p>
            <p className={styles.caption}>Exemplo com dados fictícios.</p>
          </div>
          <div className={styles.phone}>
            <Phone title="Início">
              <AppHomePreview />
            </Phone>
          </div>
        </section>

        <div className={styles.formSide}>
          <div className={styles.formColumn}>
            <Suspense>
              <AuthIntro />
            </Suspense>
            <Suspense>{children}</Suspense>
          </div>
        </div>
      </main>
    </div>
  );
}
