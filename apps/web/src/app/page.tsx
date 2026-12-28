import type { Metadata } from 'next';
import { Closing } from '../components/landing/closing';
import { Faq } from '../components/landing/faq';
import { Features } from '../components/landing/features';
import { Footer } from '../components/landing/footer';
import { Header } from '../components/landing/header';
import { Hero } from '../components/landing/hero';
import { HowItWorks } from '../components/landing/how-it-works';
import { Plans } from '../components/landing/plans';
import { ScoreScene } from '../components/landing/score-scene';
import styles from './page.module.css';

export const metadata: Metadata = {
  title: 'LinkedIner · Currículo, vagas e candidaturas para quem é de tecnologia',
  description:
    'Envie seu currículo, veja o que tira pontos do seu perfil, gere uma versão pronta para os sistemas de recrutamento e encontre vagas que combinam com você.',
};

/**
 * Página pública de apresentação, em palcos alternados (escuros e claros), uma seção por componente
 * em components/landing. Quem já tem conta segue por "Entrar".
 */
export default async function Landing({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const deleted = (await searchParams).conta === 'excluida';
  return (
    <>
      <a className={styles.skip} href="#conteudo">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="conteudo">
        <Hero
          notice={
            deleted ? (
              <p className={styles.deleted} role="status">
                Sua conta foi excluída. Os seus dados estão sendo apagados, e isso termina em alguns
                minutos.
              </p>
            ) : null
          }
        />
        <Features />
        <ScoreScene />
        <HowItWorks />
        <Plans />
        <Faq />
        <Closing />
      </main>
      <Footer />
    </>
  );
}
