'use client';

import { Briefcase, FileMagnifyingGlass, FilePlus } from '@phosphor-icons/react/dist/ssr';
import Link from 'next/link';
import { IconTile } from '../../../components/app/icon-tile';
import { ButtonLink, Notice, ScoreRing, Skeleton } from '../../../components/ui';
import { api } from '../../../lib/api';
import { DailyJobsSection } from './daily-jobs';
import { CHECKLIST } from '../../../lib/linkedin-checklist';
import type { Dashboard, Profile, ProfileScore } from '../../../lib/types';
import { useResource } from '../../../lib/use-resource';
import { useMe } from '../app-shell';
import styles from './inicio.module.css';
import { ScoreTrend } from './score-trend';

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

/** Os três caminhos principais, sempre à mão no topo. */
const SHORTCUTS = [
  {
    href: '/analise-curriculo',
    title: 'Analisar currículo',
    text: 'Veja a nota de cada parte e como os sistemas de recrutamento leem o seu arquivo.',
    action: 'Analisar',
    icon: FileMagnifyingGlass,
  },
  {
    href: '/curriculo',
    title: 'Gerar currículo',
    text: 'Em português ou inglês, geral ou pensado para uma vaga salva.',
    action: 'Gerar',
    icon: FilePlus,
  },
  {
    href: '/vagas',
    title: 'Ver vagas',
    text: 'Compare o seu perfil com cada vaga, requisito por requisito.',
    action: 'Ver vagas',
    icon: Briefcase,
  },
];

export default function HomePage() {
  const me = useMe();
  const dashboard = useResource(() => api<Dashboard>('/v1/dashboard'));
  const score = useResource(() => api<ProfileScore>('/v1/profile/score'));
  const profile = useResource(() => api<Profile>('/v1/profile'));
  const checklistDone = profile.data?.linkedinChecklist.length ?? 0;
  const firstName = me.user.name?.split(' ')[0];
  const gaps = score.data?.factors.filter((f) => f.kind === 'gap').slice(0, 3) ?? [];
  const positives = score.data?.factors.filter((f) => f.kind === 'positive').slice(0, 2) ?? [];

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>{firstName ? `Olá, ${firstName}` : 'Início'}</h1>
        {dashboard.data ? (
          <p className={styles.summary}>
            {plural(dashboard.data.total, 'candidatura', 'candidaturas')} ·{' '}
            {plural(dashboard.data.sent, 'enviada', 'enviadas')} ·{' '}
            {plural(dashboard.data.interviews, 'entrevista', 'entrevistas')}
          </p>
        ) : null}
      </header>

      <nav className={styles.shortcuts} aria-label="Atalhos">
        {SHORTCUTS.map(({ icon: ShortcutIcon, ...item }) => (
          <Link key={item.href} href={item.href} className={styles.shortcut}>
            {/* Azul: os três atalhos são ações. */}
            <IconTile tone="action">
              <ShortcutIcon size={18} weight="fill" />
            </IconTile>
            <span className={styles.shortcutTitle}>{item.title}</span>
            <span className={styles.shortcutText}>{item.text}</span>
            <span className={styles.shortcutAction}>{item.action} →</span>
          </Link>
        ))}
      </nav>

      <div className={styles.columns}>
        <div className={styles.main}>
          <DailyJobsSection />
        </div>

        <aside aria-labelledby="perfil" className={styles.aside}>
          <h2 id="perfil" className={styles.sectionTitle}>
            Seu perfil
          </h2>
          <div className={styles.profile}>
            {score.error ? (
              <Notice tone="danger">{score.error.message}</Notice>
            ) : !score.data ? (
              <Skeleton height={200} />
            ) : (
              <>
                <div className={styles.ringBox}>
                  <ScoreRing value={score.data.score} />
                  <span className="visually-hidden">
                    Score do perfil: {score.data.score} de 100
                  </span>
                </div>
                {positives.length > 0 ? (
                  <div>
                    <h3 className={styles.factorTitle}>O que ajuda</h3>
                    <ul className={styles.factors}>
                      {positives.map((f) => (
                        <li key={f.criterion}>{f.label}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                {gaps.length > 0 ? (
                  <div>
                    <h3 className={styles.factorTitle}>O que melhorar</h3>
                    <ul className={styles.factors}>
                      {gaps.map((f) => (
                        <li key={f.criterion}>{f.recommendation ?? f.label}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                <ScoreTrend history={score.data.history} />
                <ButtonLink variant="secondary" full href="/perfil?tab=profissional">
                  Documentos e fatos
                </ButtonLink>
                <p className={styles.disclaimer}>{score.data.disclaimer}</p>
              </>
            )}
          </div>
          {profile.data && checklistDone < CHECKLIST.length ? (
            <Link href="/analise-linkedin#linkedin" className={styles.linkedinCard}>
              <span className={styles.linkedinTitle}>Ajustes no LinkedIn</span>
              <span className={styles.linkedinText}>
                {checklistDone === 0
                  ? `${CHECKLIST.length} mudanças rápidas que ajudam recrutadores a encontrar você.`
                  : `${checklistDone} de ${CHECKLIST.length} feitos. Faltam ${CHECKLIST.length - checklistDone}.`}
              </span>
              <span className={styles.shortcutAction}>Ver os ajustes →</span>
            </Link>
          ) : null}
        </aside>
      </div>
    </div>
  );
}
