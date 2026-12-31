import { PgBoss } from 'pg-boss';
import { loadConfig, requiresSyntheticData } from '@linkediner/config';
import { createDb, pingDb } from '@linkediner/db';
import {
  ApplicationService,
  DrizzleApplicationRepository,
  DrizzleMaterialRepository,
  MATERIALS_GENERATE_QUEUE,
  MaterialService,
  type GenerateMaterialJob,
} from '@linkediner/core/applications';
import { DrizzleProductEvents, ProductEvents, TrackingAuditLog } from '@linkediner/core/analytics';
import { DrizzleAuditLog } from '@linkediner/core/audit';
import {
  createPaymentProvider,
  DrizzleSubscriptionRepository,
  DrizzleUsageRepository,
  EntitlementService,
  SubscriptionService,
} from '@linkediner/core/billing';
import { createFieldCipher } from '@linkediner/core/crypto';
import {
  DailySelectionService,
  DiscoveryService,
  DrizzleCatalogReader,
  DrizzleDailyPicksRepository,
} from '@linkediner/core/discovery';
import { createAuth, DrizzleUserReader } from '@linkediner/core/identity';
import { ConsentService, DrizzleConsentRepository } from '@linkediner/core/privacy';
import {
  AccountDeletionService,
  DataExportService,
  DrizzleAccountDeletionRepository,
  DrizzleDataExportRepository,
  EXPORT_USER_QUEUE,
  PURGE_USER_QUEUE,
  type ExportUserJob,
  type PurgeUserJob,
} from '@linkediner/core/privacy/account';
import {
  DOCUMENTS_EXTRACT_QUEUE,
  ExtractionRequests,
  type ExtractJobPayload,
} from '@linkediner/core/extraction';
import {
  DocxResumeRenderer,
  PdfResumeRenderer,
  ResumeExportService,
} from '@linkediner/core/resumes/export';
import {
  DrizzleResumeRepository,
  RESUMES_GENERATE_QUEUE,
  ResumeAtsService,
  ResumeService,
  type GenerateResumeJob,
} from '@linkediner/core/resumes';
import {
  DrizzleFactRepository,
  DrizzleProfileRepository,
  DrizzleScoreRepository,
  FactService,
  ProfileScoreService,
  ProfileService,
} from '@linkediner/core/profile';
import {
  DocumentService,
  FileSignalsReader,
  DrizzleDocumentRepository,
  S3ObjectStorage,
} from '@linkediner/core/documents';
import { createLogger, createPseudonymizer } from '@linkediner/observability';
import {
  DrizzleJobRepository,
  JOBS_STRUCTURE_QUEUE,
  JobService,
  type StructureJobPayload,
} from '@linkediner/core/jobs';
import {
  DrizzleFeedbackRepository,
  DrizzleMatchRepository,
  FeedbackService,
  MatchingService,
} from '@linkediner/core/matching';
import {
  DrizzleLinkedinAnalysisRepository,
  LINKEDIN_ANALYZE_QUEUE,
  LinkedinAnalysisService,
  type AnalyzeLinkedinJob,
} from '@linkediner/core/linkedin';
import {
  DrizzleResumeAnalysisRepository,
  RESUME_ANALYZE_QUEUE,
  ResumeAnalysisService,
  type AnalyzeResumeJob,
} from '@linkediner/core/resume-analysis';
import { createQueue } from './pg-boss-queues';
import { buildServer } from './server';

const config = loadConfig();
const logger = createLogger({
  service: 'api',
  level: config.LOG_LEVEL,
  pretty: config.NODE_ENV === 'development',
});
const database = createDb(config.DATABASE_URL);
const pseudonymize = createPseudonymizer(config.LOG_PSEUDONYM_SECRET);
// Métricas não derrubam um fluxo: a falha só vai para o log, sem o conteúdo do evento.
const events = new ProductEvents(new DrizzleProductEvents(database.db, pseudonymize), (err) =>
  logger.warn({ err }, 'falha ao registrar evento de produto'),
);
const audit = new TrackingAuditLog(new DrizzleAuditLog(database.db, pseudonymize), events);
const storage = new S3ObjectStorage({
  bucket: config.STORAGE_BUCKET,
  region: config.STORAGE_REGION,
  endpoint: config.STORAGE_ENDPOINT,
  accessKeyId: config.STORAGE_ACCESS_KEY_ID,
  secretAccessKey: config.STORAGE_SECRET_ACCESS_KEY,
});
const keyStorage = new S3ObjectStorage({
  bucket: config.STORAGE_KEYS_BUCKET,
  region: config.STORAGE_REGION,
  endpoint: config.STORAGE_ENDPOINT,
  accessKeyId: config.STORAGE_ACCESS_KEY_ID,
  secretAccessKey: config.STORAGE_SECRET_ACCESS_KEY,
});
// Em produção os buckets são criados pela infraestrutura. O de documentos expira objetos em 30 dias
// e precisa da mesma regra de CORS (docs/arquitetura/08-operacao.md).
if (config.NODE_ENV === 'development') {
  await storage.ensureBucket({ uploadOrigin: config.WEB_ORIGIN });
  await keyStorage.ensureBucket();
}
const cipher = createFieldCipher({
  db: database.db,
  keyStorage,
  masterKeyBase64: config.DATA_MASTER_KEY,
});

// A API só envia jobs: a manutenção e os agendamentos da fila ficam com o worker.
const boss = new PgBoss({
  connectionString: config.DATABASE_URL,
  schema: 'pgboss',
  supervise: false,
  schedule: false,
});
boss.on('error', (err) => logger.error({ err }, 'erro no pg-boss'));
await boss.start();

const consents = new ConsentService(new DrizzleConsentRepository(database.db), audit);
const documentRepository = new DrizzleDocumentRepository(database.db);
const factRepository = new DrizzleFactRepository(database.db, cipher);
const profileRepository = new DrizzleProfileRepository(database.db);
const jobRepository = new DrizzleJobRepository(database.db);
const resumeRepository = new DrizzleResumeRepository(database.db, cipher);
const userReader = new DrizzleUserReader(database.db);
const applicationRepository = new DrizzleApplicationRepository(database.db, cipher);
const materialRepository = new DrizzleMaterialRepository(database.db, cipher);
const quota = new EntitlementService(new DrizzleUsageRepository(database.db));
const discovery = new DiscoveryService(
  new DrizzleCatalogReader(database.db),
  jobRepository,
  factRepository,
  profileRepository,
  new DrizzleFeedbackRepository(database.db),
  audit,
  { allowed: (userId) => quota.enabled(userId, 'monitoring.frequency_hours') },
);

const app = await buildServer({
  config,
  logger,
  health: { checks: { database: () => pingDb(database.db) } },
  account: {
    auth: createAuth({ db: database.db, config, audit, pseudonymize }),
    users: userReader,
    consents,
    syntheticDataOnly: requiresSyntheticData(config),
    profile: new ProfileService(profileRepository),
    scores: new ProfileScoreService(
      profileRepository,
      factRepository,
      new DrizzleScoreRepository(database.db),
    ),
    facts: new FactService(factRepository, audit),
    documents: new DocumentService(
      documentRepository,
      storage,
      audit,
      {
        deleteForDocument: (userId, documentId) =>
          factRepository.deleteUnconfirmedForDocument(userId, documentId),
      },
      new FileSignalsReader(),
    ),
    applications: new ApplicationService(
      applicationRepository,
      jobRepository,
      resumeRepository,
      materialRepository,
      audit,
      quota,
    ),
    materials: new MaterialService(
      materialRepository,
      applicationRepository,
      jobRepository,
      factRepository,
      consents,
      await createQueue<GenerateMaterialJob>(boss, MATERIALS_GENERATE_QUEUE),
      audit,
      quota,
    ),
    discovery,
    daily: new DailySelectionService(
      discovery,
      new DrizzleDailyPicksRepository(database.db, cipher),
    ),
    feedback: new FeedbackService(
      new DrizzleFeedbackRepository(database.db),
      jobRepository,
      factRepository,
      profileRepository,
      applicationRepository,
      audit,
    ),
    matching: new MatchingService(
      jobRepository,
      factRepository,
      profileRepository,
      new DrizzleMatchRepository(database.db),
    ),
    jobs: new JobService(
      jobRepository,
      consents,
      await createQueue<StructureJobPayload>(boss, JOBS_STRUCTURE_QUEUE),
      audit,
      quota,
    ),
    resumeAts: new ResumeAtsService({
      resumes: resumeRepository,
      profiles: profileRepository,
      jobs: jobRepository,
    }),
    resumeExport: new ResumeExportService({
      resumes: resumeRepository,
      users: userReader,
      profiles: profileRepository,
      renderers: { pdf: new PdfResumeRenderer(), docx: new DocxResumeRenderer() },
      policy: { watermark: (userId) => quota.enabled(userId, 'export.watermark') },
      audit,
    }),
    resumes: new ResumeService(
      resumeRepository,
      factRepository,
      consents,
      await createQueue<GenerateResumeJob>(boss, RESUMES_GENERATE_QUEUE),
      audit,
      quota,
      jobRepository,
      new DrizzleResumeAnalysisRepository(database.db, cipher),
    ),
    accountDeletion: new AccountDeletionService(
      new DrizzleAccountDeletionRepository(database.db),
      await createQueue<PurgeUserJob>(boss, PURGE_USER_QUEUE),
      audit,
      pseudonymize,
    ),
    dataExports: new DataExportService(
      new DrizzleDataExportRepository(database.db),
      storage,
      await createQueue<ExportUserJob>(boss, EXPORT_USER_QUEUE),
      audit,
    ),
    extraction: new ExtractionRequests(
      documentRepository,
      consents,
      await createQueue<ExtractJobPayload>(boss, DOCUMENTS_EXTRACT_QUEUE),
      quota,
    ),
    linkedin: new LinkedinAnalysisService({
      repo: new DrizzleLinkedinAnalysisRepository(database.db, cipher),
      documents: documentRepository,
      goals: profileRepository,
      consents,
      queue: await createQueue<AnalyzeLinkedinJob>(boss, LINKEDIN_ANALYZE_QUEUE),
      quota,
      features: quota,
      audit,
    }),
    resumeAnalysis: new ResumeAnalysisService({
      repo: new DrizzleResumeAnalysisRepository(database.db, cipher),
      documents: documentRepository,
      goals: profileRepository,
      consents,
      queue: await createQueue<AnalyzeResumeJob>(boss, RESUME_ANALYZE_QUEUE),
      quota,
      audit,
    }),
    entitlements: quota,
    events,
    subscriptions: new SubscriptionService(
      new DrizzleSubscriptionRepository(database.db),
      createPaymentProvider(config),
      audit,
      { web: config.WEB_ORIGIN },
    ),
  },
});

const shutdown = async (signal: string) => {
  logger.info({ signal }, 'encerrando');
  await app.close();
  await boss.stop({ graceful: true, timeout: 10_000 });
  await database.close();
  process.exit(0);
};
process.on('SIGTERM', () => void shutdown('SIGTERM'));
process.on('SIGINT', () => void shutdown('SIGINT'));

await app.listen({ host: config.API_HOST, port: config.API_PORT });
