'use client';

import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Button, Notice } from '../../../../components/ui';
import { api, ApiError } from '../../../../lib/api';
import type { Resume } from '../../../../lib/types';
import styles from './generate-from-analysis.module.css';

/**
 * Gera um currículo novo, em português e geral, orientado pelas recomendações desta análise, e
 * leva para a página dele, onde a espera mostra a barra de progresso. Nada que o perfil não
 * comprove entra por causa da análise (ADR 0038).
 */
export function GenerateFromAnalysis({ analysisId }: { analysisId: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function generate() {
    setBusy(true);
    setError(null);
    try {
      const resume = await api<Resume>('/v1/resumes', {
        method: 'POST',
        body: { language: 'pt', jobId: null, analysisId },
      });
      router.push(`/curriculo/${resume.id}`);
    } catch (cause) {
      setError(cause instanceof ApiError ? cause.message : 'Algo deu errado. Tente de novo.');
      setBusy(false);
    }
  }

  return (
    <div className={styles.wrap}>
      <Button onClick={() => void generate()} disabled={busy}>
        {busy ? 'Pedindo…' : 'Gerar currículo com as correções'}
      </Button>
      <p className={styles.note}>
        Só entra o que está no seu perfil. O que precisar de um dado seu fica marcado para você
        decidir.
      </p>
      {error ? <Notice tone="danger">{error}</Notice> : null}
    </div>
  );
}
