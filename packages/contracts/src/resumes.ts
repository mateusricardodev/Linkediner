import { z } from 'zod';

export const ResumeStatus = z
  .enum(['generating', 'draft', 'approved', 'failed'])
  .meta({ id: 'ResumeStatus' });

export const ResumeLanguage = z.enum(['pt', 'en']).meta({ id: 'ResumeLanguage' });

export const ResumeItemDto = z
  .object({
    id: z.string(),
    text: z.string(),
    factIds: z.array(z.string()),
    /** suggested: precisa da confirmação do usuário. */
    status: z.enum(['grounded', 'suggested', 'user_confirmed', 'removed']),
    reason: z.enum(['no_source', 'unsupported_value']).nullable(),
  })
  .meta({ id: 'ResumeItem' });

const factData = z.record(z.string(), z.string().nullable());

export const ResumeContentDto = z
  .object({
    summary: z.array(ResumeItemDto),
    experiences: z.array(
      z.object({
        factId: z.string(),
        company: z.string().nullable(),
        title: z.string().nullable(),
        startDate: z.string().nullable(),
        endDate: z.string().nullable(),
        location: z.string().nullable(),
        bullets: z.array(ResumeItemDto),
      }),
    ),
    skills: z.array(z.string()),
    education: z.array(factData),
    certifications: z.array(factData),
    projects: z.array(factData),
    languages: z.array(factData),
  })
  .meta({ id: 'ResumeContent' });

export const ResumeDto = z
  .object({
    id: z.uuid(),
    status: ResumeStatus,
    /** Idioma em que o currículo foi escrito. */
    language: ResumeLanguage,
    /** Vaga que orientou o que destacar. Nula no currículo geral, ou se a vaga foi apagada. */
    jobId: z.uuid().nullable(),
    /** Análise de currículo que orientou a redação. Nula se não partiu de uma, ou se foi apagada. */
    analysisId: z.uuid().nullable(),
    content: ResumeContentDto.nullable(),
    /** Motivo da falha: no_facts, consent_revoked ou processing_error. */
    failureCode: z.string().nullable(),
    approvedAt: z.iso.datetime().nullable(),
    createdAt: z.iso.datetime(),
  })
  .meta({ id: 'Resume' });

export const CreateResumeBody = z
  .object({
    language: ResumeLanguage.default('pt'),
    /** Uma vaga salva e já analisada, para orientar o que destacar. Sem ela, o currículo é geral. */
    jobId: z.uuid().nullable().default(null),
    /**
     * Uma análise de currículo pronta: as recomendações dela orientam a redação. Nada que os fatos
     * não comprovem entra por causa dela.
     */
    analysisId: z.uuid().nullable().default(null),
  })
  .strict()
  .meta({ id: 'CreateResumeBody' });

export const DecideResumeItemBody = z
  .discriminatedUnion('action', [
    z
      .object({ action: z.literal('confirm'), text: z.string().trim().min(1).max(600).optional() })
      .strict(),
    z.object({ action: z.literal('remove') }).strict(),
  ])
  .meta({ id: 'DecideResumeItemBody' });

export const ExportResumeQuery = z
  .object({ format: z.enum(['pdf', 'docx']) })
  .meta({ id: 'ExportResumeQuery' });

export const AtsReportDto = z
  .object({
    rulesVersion: z.string(),
    passed: z.number().int(),
    total: z.number().int(),
    checks: z.array(
      z.object({
        id: z.string(),
        ok: z.boolean(),
        label: z.string(),
        /** O que fazer, quando a conferência falha. */
        recommendation: z.string().nullable(),
      }),
    ),
    /** Melhorias pontuais, cada uma ligada a uma frase do currículo. */
    tips: z.array(z.object({ itemId: z.string(), code: z.string(), message: z.string() })),
  })
  .meta({ id: 'AtsReport' });
