import { Badge } from '../ui';
import { ScoreRing } from './score-ring';
import styles from './previews.module.css';

/**
 * Prévias em cartão, iguais às telas do produto, com dados fictícios. Ficam dentro da moldura de
 * celular (`Phone`), que deixa o cartão mais compacto.
 */
export function ScorePreview({ trigger = 'mount' }: { trigger?: 'mount' | 'view' }) {
  return (
    <div className={styles.card}>
      <div className={styles.scoreTop}>
        <ScoreRing value={82} size={96} trigger={trigger} delay={0.35} />
        <div>
          <p className={styles.cardTitle}>Pronto para candidaturas</p>
          <p className={styles.cardNote}>Qualidade e preparação do perfil.</p>
        </div>
      </div>
      <hr className={styles.separator} />
      <p className={styles.label}>Pontos fortes</p>
      <ul className={styles.dots}>
        <li data-tone="success">6 experiências com descrição e data</li>
        <li data-tone="success">GitHub e portfólio no perfil</li>
      </ul>
      <p className={styles.label}>Lacunas</p>
      <ul className={styles.dots}>
        <li data-tone="warning">Sem resultados medidos nas 2 últimas experiências</li>
        <li data-tone="warning">Idiomas não informados</li>
      </ul>
    </div>
  );
}

/** As recomendações e os pontos vêm da rubrica do score (ADR 0013). */
export const RECOMMENDATIONS = [
  {
    gain: 15,
    title: 'Inclua resultados medidos',
    text: 'Como "reduzi o tempo de build em 40%". Use só números reais.',
  },
  {
    gain: 5,
    title: 'Informe seus idiomas',
    text: 'E o nível de cada um. Muitas vagas pedem inglês.',
  },
  {
    gain: 5,
    title: 'Mostre um projeto',
    text: 'Um projeto que você construiu ou de que participou.',
  },
];

export function RecommendationsPreview() {
  return (
    <div className={`${styles.card} ${styles.flush}`}>
      <p className={styles.cardHeader}>O que fazer agora</p>
      {RECOMMENDATIONS.map((item) => (
        <div key={item.title} className={styles.row}>
          <span className={`${styles.gain} tabular`}>+{item.gain}</span>
          <div>
            <p className={styles.rowTitle}>{item.title}</p>
            <p className={styles.muted}>{item.text}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function ResumePreview() {
  return (
    <div className={styles.card}>
      <p className={styles.label}>Experiência</p>
      <p className={styles.role}>
        <span>Desenvolvedora Frontend · Empresa Exemplo</span>
        <span className={styles.muted}>2021 — hoje</span>
      </p>
      <p className={styles.bullet}>
        • Liderei a migração do app web para React e TypeScript, com 40 componentes no design
        system.
      </p>
      <div className={styles.suggestion}>
        <Badge tone="warning">Sugestão para confirmar</Badge>
        <p className={styles.bullet}>• Reduzi o tempo de build em 40% com cache.</p>
        <p className={styles.cardNote}>
          Esse número não está no seu currículo. Só entra se você confirmar.
        </p>
      </div>
    </div>
  );
}

export function JobsPreview() {
  const jobs = [
    { initial: 'A', title: 'Senior Frontend Engineer', meta: 'Empresa A · Remoto', score: 86 },
    { initial: 'B', title: 'Full Stack Engineer', meta: 'Empresa B · São Paulo', score: 78 },
    { initial: 'C', title: 'Backend Engineer, Node.js', meta: 'Empresa C · Híbrido', score: 71 },
  ];
  return (
    <div className={`${styles.card} ${styles.flush}`}>
      {jobs.map((job) => (
        <div key={job.title} className={`${styles.row} ${styles.center}`}>
          <span className={styles.avatar} aria-hidden>
            {job.initial}
          </span>
          <span className={styles.rowText}>
            <span className={styles.rowTitle}>{job.title}</span>
            <span className={styles.muted}>{job.meta}</span>
          </span>
          <span className={`${styles.match} tabular`}>
            {job.score}%<span className={styles.muted}>compatível</span>
          </span>
        </div>
      ))}
    </div>
  );
}

export function ApplicationsPreview() {
  const rows = [
    { title: 'Senior Frontend Engineer', tone: 'warning', state: 'Aguardando aprovação' },
    { title: 'Product Engineer', tone: 'info', state: 'Enviada' },
    { title: 'Full Stack Engineer', tone: 'success', state: 'Entrevista' },
  ] as const;
  return (
    <div className={`${styles.card} ${styles.flush}`}>
      {rows.map((row) => (
        <div key={row.title} className={`${styles.row} ${styles.stack}`}>
          <span className={styles.rowText}>
            <span className={styles.rowTitle}>{row.title}</span>
            <span className={styles.muted}>Currículo adaptado e carta prontos</span>
          </span>
          <Badge tone={row.tone}>{row.state}</Badge>
        </div>
      ))}
    </div>
  );
}

export const PREVIEWS = {
  recommendations: RecommendationsPreview,
  resume: ResumePreview,
  jobs: JobsPreview,
  applications: ApplicationsPreview,
};
