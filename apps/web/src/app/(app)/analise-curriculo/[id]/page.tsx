'use client';

import { useParams } from 'next/navigation';
import { SheetShell } from '../../../../components/app/sheet-shell';
import { AnalysisReport } from '../../../../components/analysis/analysis-report';
import {
  RESUME_SECTION_HINTS,
  RESUME_SECTION_LABELS,
  resumeFailureMessage,
} from '../../../../lib/resume-analysis';
import type { ResumeAnalysis, ResumeAnalysisSection } from '../../../../lib/types';
import { GenerateFromAnalysis } from './generate-from-analysis';

export default function ResumeAnalysisPage() {
  const { id } = useParams<{ id: string }>();
  return (
    <SheetShell
      title="Análise"
      closeHref="/analise-curriculo"
      closeLabel="Voltar para as análises de currículo"
      wide
    >
      <AnalysisReport<ResumeAnalysisSection, ResumeAnalysis>
        id={id}
        endpoint="/v1/resume-analyses"
        listHref="/analise-curriculo"
        subject="currículo"
        labels={RESUME_SECTION_LABELS}
        hints={RESUME_SECTION_HINTS}
        failureMessage={resumeFailureMessage}
        anotherLabel="Analisar outro currículo"
        defaultOpen="ats"
        headerAction={(analysis) => <GenerateFromAnalysis analysisId={analysis.id} />}
      />
    </SheetShell>
  );
}
