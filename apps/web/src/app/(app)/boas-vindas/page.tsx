'use client';

import {
  Confetti,
  FileArrowUp,
  FileMagnifyingGlass,
  FilePlus,
} from '@phosphor-icons/react/dist/ssr';
import { SheetShell } from '../../../components/app/sheet-shell';
import { ButtonLink } from '../../../components/ui';
import { api } from '../../../lib/api';
import type { Me } from '../../../lib/types';
import { useResource } from '../../../lib/use-resource';
import styles from './boas-vindas.module.css';

const STEPS = [
  { icon: FileArrowUp, text: 'Envie o seu currículo em PDF ou DOCX.' },
  {
    icon: FileMagnifyingGlass,
    text: 'Veja a sua nota de 0 a 100 e o que os sistemas de recrutamento (ATS) leem.',
  },
  { icon: FilePlus, text: 'Receba as correções e gere uma nova versão com um clique.' },
] as const;

/**
 * Primeira tela depois do cadastro: agradece e leva à primeira análise de currículo. O X e o
 * "Agora não" voltam para o Início. Só aparece logo depois de criar a conta (auth-form).
 */
export default function WelcomePage() {
  const me = useResource(() => api<Me>('/v1/me'));
  const firstName = me.data?.user.name?.trim().split(/\s+/)[0];

  return (
    <SheetShell title="Boas-vindas" closeHref="/inicio" closeLabel="Ir para o Início">
      <div className={styles.page}>
        <span className={styles.badge} aria-hidden>
          <Confetti size={40} weight="duotone" />
        </span>
        <p className={styles.eyebrow}>Conta criada</p>
        <h1 className={`display ${styles.title}`}>
          Obrigado por se cadastrar{firstName ? `, ${firstName}` : ''}!
        </h1>
        <p className={styles.lead}>
          O LinkedIner prepara o seu currículo para os filtros de recrutamento, sem inventar nada.
        </p>

        <section className={styles.card} aria-labelledby="primeira-analise">
          <h2 id="primeira-analise" className={styles.cardTitle}>
            Faça a sua primeira análise de currículo
          </h2>
          <p className={styles.footnote}>Leva cerca de um minuto.</p>
          <ol className={styles.steps}>
            {STEPS.map(({ icon: Icon, text }) => (
              <li key={text}>
                <span className={styles.stepIcon} aria-hidden>
                  <Icon size={20} weight="duotone" />
                </span>
                {text}
              </li>
            ))}
          </ol>
          <div className={styles.actions}>
            <ButtonLink href="/analise-curriculo" className={styles.primary}>
              Fazer minha primeira análise
            </ButtonLink>
            <ButtonLink href="/inicio" variant="plain">
              Agora não
            </ButtonLink>
          </div>
        </section>
      </div>
    </SheetShell>
  );
}
