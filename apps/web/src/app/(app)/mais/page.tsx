'use client';

import { CaretRight, FilePlus, LinkedinLogo, UserCircle } from '@phosphor-icons/react/dist/ssr';
import type { Icon } from '@phosphor-icons/react';
import Link from 'next/link';
import { IconTile, type TileTone } from '../../../components/app/icon-tile';
import { Button } from '../../../components/ui';
import { useMe, useSignOut } from '../app-shell';
import { PlanUsage } from '../plan-usage';
import styles from './mais.module.css';

const ITEMS: Array<{ href: string; label: string; text: string; icon: Icon; tone: TileTone }> = [
  {
    href: '/analise-linkedin',
    label: 'Análise de LinkedIn',
    text: 'Envie o PDF do seu perfil e veja o que ajustar.',
    icon: LinkedinLogo,
    tone: 'action',
  },
  {
    href: '/curriculo',
    label: 'Gerar currículo',
    text: 'Em português ou inglês, geral ou para uma vaga salva.',
    icon: FilePlus,
    tone: 'action',
  },
  {
    href: '/perfil',
    label: 'Perfil',
    text: 'Sua conta, plano, tema e perfil profissional.',
    icon: UserCircle,
    tone: 'neutral',
  },
];

/** Aba Mais, no celular: o que não cabe na barra de baixo, a conta e o plano. */
export default function MorePage() {
  const me = useMe();
  const { signOut, leaving } = useSignOut();
  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Mais</h1>

      <ul className={styles.group}>
        {ITEMS.map(({ href, label, text, icon: ItemIcon, tone }) => (
          <li key={href}>
            <Link href={href} className={`hoverable ${styles.row}`}>
              <IconTile tone={tone}>
                <ItemIcon size={18} weight="fill" />
              </IconTile>
              <span className={styles.rowText}>
                <span className={styles.rowTitle}>{label}</span>
                <span className={styles.rowMeta}>{text}</span>
              </span>
              <CaretRight size={16} weight="bold" aria-hidden className={styles.chevron} />
            </Link>
          </li>
        ))}
      </ul>

      <section aria-labelledby="mais-plano" className={styles.section}>
        <h2 id="mais-plano" className={styles.sectionTitle}>
          Plano
        </h2>
        <PlanUsage />
      </section>

      <section aria-labelledby="mais-conta" className={styles.section}>
        <h2 id="mais-conta" className={styles.sectionTitle}>
          Conta
        </h2>
        <div className={styles.account}>
          <span className={styles.accountName}>{me.user.name ?? me.user.email}</span>
          <Button variant="plain" disabled={leaving} onClick={signOut}>
            Sair
          </Button>
        </div>
      </section>
    </div>
  );
}
