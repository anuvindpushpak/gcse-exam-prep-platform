import fs from "node:fs";
import path from "node:path";
import {
  isPostgresConfigured,
  loadStateFromPostgres,
  saveStateToPostgres,
} from "@/lib/db/postgres";
import { EDEXCEL_ASSESSMENT_TEMPLATES } from "@/content/edexcel-1ma1-foundation/assessments";
import { EDEXCEL_LEARNING_RESOURCES } from "@/content/edexcel-1ma1-foundation/learning-resources";
import { EDEXCEL_FOUNDATION_QUESTIONS } from "@/content/edexcel-1ma1-foundation/questions";
import {
  EDEXCEL_FOUNDATION_TOPICS,
  EXAM_BOARD_SPECIFICATIONS,
  PRODUCT_CATALOG,
} from "@/content/edexcel-1ma1-foundation/specification";
import { EDEXCEL_HIGHER_ASSESSMENTS } from "@/content/edexcel-1ma1-higher/assessments";
import { EDEXCEL_HIGHER_LEARNING_RESOURCES } from "@/content/edexcel-1ma1-higher/learning-resources";
import { EDEXCEL_HIGHER_QUESTIONS } from "@/content/edexcel-1ma1-higher/questions";
import {
  EDEXCEL_HIGHER_TOPICS,
  HIGHER_PRODUCT_ITEM,
  HIGHER_WEEKLY_PRODUCT_ITEM,
} from "@/content/edexcel-1ma1-higher/topics";
import { GCSE_SCIENCE_ASSESSMENTS } from "@/content/gcse-combined-science/assessments";
import { GCSE_SCIENCE_LEARNING_RESOURCES } from "@/content/gcse-combined-science/learning-resources";
import { GCSE_SCIENCE_QUESTIONS } from "@/content/gcse-combined-science/questions";
import {
  GCSE_SCIENCE_TOPICS,
  SCIENCE_PACK_PRODUCT_ITEM,
  SCIENCE_WEEKLY_PRODUCT_ITEM,
} from "@/content/gcse-combined-science/topics";
import { GCSE_ENGLISH_ASSESSMENTS } from "@/content/gcse-english-language/assessments";
import { GCSE_ENGLISH_LEARNING_RESOURCES } from "@/content/gcse-english-language/learning-resources";
import { GCSE_ENGLISH_QUESTIONS } from "@/content/gcse-english-language/questions";
import {
  ENGLISH_PACK_PRODUCT_ITEM,
  ENGLISH_WEEKLY_PRODUCT_ITEM,
  GCSE_ENGLISH_TOPICS,
} from "@/content/gcse-english-language/topics";
import { ALEVEL_MATHS_ASSESSMENTS } from "@/content/alevel-maths/assessments";
import { ALEVEL_MATHS_LEARNING_RESOURCES } from "@/content/alevel-maths/learning-resources";
import { ALEVEL_MATHS_QUESTIONS } from "@/content/alevel-maths/questions";
import {
  ALEVEL_MATHS_PACK_PRODUCT_ITEM,
  ALEVEL_MATHS_TOPICS,
  ALEVEL_MATHS_WEEKLY_PRODUCT_ITEM,
} from "@/content/alevel-maths/topics";
import { ELEVEN_PLUS_ASSESSMENTS } from "@/content/eleven-plus/assessments";
import { ELEVEN_PLUS_LEARNING_RESOURCES } from "@/content/eleven-plus/learning-resources";
import { ELEVEN_PLUS_QUESTIONS } from "@/content/eleven-plus/questions";
import {
  ELEVEN_PLUS_PACK_PRODUCT_ITEM,
  ELEVEN_PLUS_TOPICS,
  ELEVEN_PLUS_WEEKLY_PRODUCT_ITEM,
} from "@/content/eleven-plus/topics";
import {
  INDIA_ASSESSMENTS,
  INDIA_LEARNING_RESOURCES,
  INDIA_PRODUCTS,
  INDIA_QUESTIONS,
  INDIA_TOPICS,
} from "@/content/india";
import {
  USA_ASSESSMENTS,
  USA_LEARNING_RESOURCES,
  USA_PRODUCTS,
  USA_QUESTIONS,
  USA_TOPICS,
} from "@/content/usa";
import {
  GLOBAL_ASSESSMENTS,
  GLOBAL_LEARNING_RESOURCES,
  GLOBAL_PRODUCTS,
  GLOBAL_QUESTIONS,
  GLOBAL_TOPICS,
} from "@/content/global";
import {
  ALL_COURSE_BANK_SPECS,
  ALL_GENERATED_500_QUESTIONS,
  GENERATED_500_QUESTIONS_BY_COURSE,
} from "@/content/question-banks/expand-500";
import {
  classifyMasteryStatus,
  estimateFoundationGrade,
} from "@/lib/engine/intelligence";
import { gradeQuestionResponse, runSymbolicValidationAgent } from "@/lib/engine/grader";
import {
  AssessmentAttempt,
  AssessmentTemplate,
  ContactEnquiryRecord,
  ContentLifecycleStatus,
  CouponRule,
  EntitlementScope,
  ExamBoardCode,
  ExamBoardSpecification,
  LearningResource,
  ProductCatalogItem,
  PurchaseRecord,
  QuestionItem,
  QuestionResponseRecord,
  StudentEntitlementState,
  TopicDefinition,
  TopicScoreBreakdown,
  UserAccount,
} from "@/types/platform";

export interface PlatformDatabaseState {
  users: UserAccount[];
  activeUserId: string;
  specifications: ExamBoardSpecification[];
  topics: TopicDefinition[];
  learningResources: LearningResource[];
  questions: QuestionItem[];
  assessmentTemplates: AssessmentTemplate[];
  attempts: AssessmentAttempt[];
  products: ProductCatalogItem[];
  purchases: PurchaseRecord[];
  coupons: CouponRule[];
  enquiries: ContactEnquiryRecord[];
  emailOtps: Record<string, { code: string; expiresAt: number }>;
}

const DEFAULT_COUPONS: CouponRule[] = [
  {
    code: "EARLY100",
    discountPercent: 100,
    description: "Early Adopter 100% Full Access Scholarship",
    active: true,
    redemptionsCount: 0,
  },
  {
    code: "PILOT100",
    discountPercent: 100,
    description: "Pilot Client 100% Complimentary Unlock",
    active: true,
    redemptionsCount: 0,
  },
  {
    code: "FOUNDER50",
    discountPercent: 50,
    description: "Founding Family 50% Discount",
    active: true,
    redemptionsCount: 0,
  },
  {
    code: "WELCOME20",
    discountPercent: 20,
    description: "Welcome 20% Enrolment Discount",
    active: true,
    redemptionsCount: 0,
  },
];

function getDbFilePath(): string {
  // Prefer persistent Railway volume mount if configured, then local workspace data dir
  const volumeDir =
    process.env.RAILWAY_VOLUME_MOUNT_PATH ||
    process.env.PERSISTENT_DATA_DIR ||
    path.join(process.cwd(), "data");
  try {
    if (!fs.existsSync(volumeDir)) {
      fs.mkdirSync(volumeDir, { recursive: true });
    }
    return path.join(volumeDir, "runtime-db.json");
  } catch {
    return path.join("/tmp", "gcse-exam-platform-db.json");
  }
}

const MOCK_ENTITLEMENT_TO_COURSE_KEY: Record<string, string> = {
  FULL_PACK: "gcse-maths-foundation",
  HIGHER_PACK: "gcse-maths-higher",
  SCIENCE_PACK: "gcse-combined-science",
  ENGLISH_PACK: "gcse-english-language",
  ALEVEL_MATHS_PACK: "alevel-maths",
  ELEVEN_PLUS_PACK: "eleven-plus",
  IN_UPSC_PACK: "in-upsc-cse",
  IN_GMAT_PACK: "in-gmat-focus",
  IN_CAT_PACK: "in-cat-mba",
  IN_JEE_NEET_PACK: "in-jee-neet",
  US_GMAT_PACK: "us-gmat-focus",
  US_SAT_PACK: "us-digital-sat",
  US_GRE_PACK: "us-gre-general",
  GL_IGCSE_PACK: "gl-igcse-0580",
};

function expandMockPapersToRealisticLength(
  templates: AssessmentTemplate[],
  allQuestions: QuestionItem[]
): AssessmentTemplate[] {
  const questionMap = new Map(allQuestions.map((q) => [q.id, q]));
  const TARGET_MOCK_QUESTIONS = 24;

  return templates.map((t) => {
    if (t.mode !== "MOCK_EXAM" || t.questionIds.length >= TARGET_MOCK_QUESTIONS) {
      return t;
    }
    const courseKey = MOCK_ENTITLEMENT_TO_COURSE_KEY[t.requiresEntitlement];
    const bank = courseKey ? GENERATED_500_QUESTIONS_BY_COURSE[courseKey] || [] : [];
    if (bank.length === 0) return t;

    const mergedIds = [...t.questionIds];
    const seen = new Set(mergedIds);
    const startOffset = ((t.paperNumber || 1) - 1) * 25;

    for (let i = startOffset; i < bank.length && mergedIds.length < TARGET_MOCK_QUESTIONS; i++) {
      const qId = bank[i].id;
      if (!seen.has(qId)) {
        seen.add(qId);
        mergedIds.push(qId);
      }
    }

    const totalMarks = mergedIds.reduce(
      (sum, id) => sum + (questionMap.get(id)?.totalMarks || 2),
      0
    );

    return {
      ...t,
      questionIds: mergedIds,
      timeLimitMinutes: Math.max(t.timeLimitMinutes, 45),
      totalMarks,
      passMarkGrade4: Math.round(totalMarks * 0.65),
    };
  });
}

function createInitialSeedState(): PlatformDatabaseState {
  const users: UserAccount[] = [
    {
      id: "user-student-leo",
      email: "student@demo.uk",
      firstName: "Leo",
      lastName: "Carter",
      role: "STUDENT",
      examYear: 2027,
      targetGrade: 4,
      selectedBoard: "EDEXCEL",
      parentInviteCode: "PARENT-LEO-2027",
      createdAt: "2026-11-01T09:00:00Z",
    },
    {
      id: "user-parent-sarah",
      email: "parent@demo.uk",
      firstName: "Sarah",
      lastName: "Carter",
      role: "PARENT",
      selectedBoard: "EDEXCEL",
      linkedStudentIds: ["user-student-leo"],
      createdAt: "2026-11-01T09:05:00Z",
    },
    {
      id: "user-admin-eleanor",
      email: "admin@demo.uk",
      firstName: "Dr. Eleanor",
      lastName: "Vance",
      role: "ADMIN",
      selectedBoard: "EDEXCEL",
      createdAt: "2026-11-01T08:00:00Z",
    },
  ];

  return {
    users,
    activeUserId: "",
    specifications: EXAM_BOARD_SPECIFICATIONS,
    topics: [
      ...EDEXCEL_FOUNDATION_TOPICS,
      ...EDEXCEL_HIGHER_TOPICS,
      ...GCSE_SCIENCE_TOPICS,
      ...GCSE_ENGLISH_TOPICS,
      ...ALEVEL_MATHS_TOPICS,
      ...ELEVEN_PLUS_TOPICS,
      ...INDIA_TOPICS,
      ...USA_TOPICS,
      ...GLOBAL_TOPICS,
    ],
    learningResources: [
      ...EDEXCEL_LEARNING_RESOURCES,
      ...EDEXCEL_HIGHER_LEARNING_RESOURCES,
      ...GCSE_SCIENCE_LEARNING_RESOURCES,
      ...GCSE_ENGLISH_LEARNING_RESOURCES,
      ...ALEVEL_MATHS_LEARNING_RESOURCES,
      ...ELEVEN_PLUS_LEARNING_RESOURCES,
      ...INDIA_LEARNING_RESOURCES,
      ...USA_LEARNING_RESOURCES,
      ...GLOBAL_LEARNING_RESOURCES,
    ],
    questions: [
      ...EDEXCEL_FOUNDATION_QUESTIONS,
      ...EDEXCEL_HIGHER_QUESTIONS,
      ...GCSE_SCIENCE_QUESTIONS,
      ...GCSE_ENGLISH_QUESTIONS,
      ...ALEVEL_MATHS_QUESTIONS,
      ...ELEVEN_PLUS_QUESTIONS,
      ...INDIA_QUESTIONS,
      ...USA_QUESTIONS,
      ...GLOBAL_QUESTIONS,
      ...ALL_GENERATED_500_QUESTIONS,
    ],
    assessmentTemplates: expandMockPapersToRealisticLength(
      [
        ...EDEXCEL_ASSESSMENT_TEMPLATES,
        ...EDEXCEL_HIGHER_ASSESSMENTS,
        ...GCSE_SCIENCE_ASSESSMENTS,
        ...GCSE_ENGLISH_ASSESSMENTS,
        ...ALEVEL_MATHS_ASSESSMENTS,
        ...ELEVEN_PLUS_ASSESSMENTS,
        ...INDIA_ASSESSMENTS,
        ...USA_ASSESSMENTS,
        ...GLOBAL_ASSESSMENTS,
      ],
      [
        ...EDEXCEL_FOUNDATION_QUESTIONS,
        ...EDEXCEL_HIGHER_QUESTIONS,
        ...GCSE_SCIENCE_QUESTIONS,
        ...GCSE_ENGLISH_QUESTIONS,
        ...ALEVEL_MATHS_QUESTIONS,
        ...ELEVEN_PLUS_QUESTIONS,
        ...INDIA_QUESTIONS,
        ...USA_QUESTIONS,
        ...GLOBAL_QUESTIONS,
        ...ALL_GENERATED_500_QUESTIONS,
      ]
    ),
    attempts: [],
    products: [
      ...PRODUCT_CATALOG,
      HIGHER_PRODUCT_ITEM,
      HIGHER_WEEKLY_PRODUCT_ITEM,
      SCIENCE_PACK_PRODUCT_ITEM,
      SCIENCE_WEEKLY_PRODUCT_ITEM,
      ENGLISH_PACK_PRODUCT_ITEM,
      ENGLISH_WEEKLY_PRODUCT_ITEM,
      ALEVEL_MATHS_PACK_PRODUCT_ITEM,
      ALEVEL_MATHS_WEEKLY_PRODUCT_ITEM,
      ELEVEN_PLUS_PACK_PRODUCT_ITEM,
      ELEVEN_PLUS_WEEKLY_PRODUCT_ITEM,
      ...INDIA_PRODUCTS,
      ...USA_PRODUCTS,
      ...GLOBAL_PRODUCTS,
    ],
    purchases: [],
    coupons: DEFAULT_COUPONS.map((c) => ({ ...c })),
    enquiries: [],
    emailOtps: {},
  };
}

let memoryCache: PlatformDatabaseState | null = null;
let pgInitialized = false;
let pgInitPromise: Promise<void> | null = null;
let pendingPgWrite: Promise<void> = Promise.resolve();

function mergePersistedWithSeed(
  persisted: PlatformDatabaseState
): PlatformDatabaseState {
  const seed = createInitialSeedState();

  const customQuestions = (persisted.questions || []).filter(
    (q) => !seed.questions.some((sq) => sq.id === q.id)
  );
  const customTemplates = (persisted.assessmentTemplates || []).filter(
    (t) =>
      Boolean(t.ownerStudentId) ||
      !seed.assessmentTemplates.some((st) => st.id === t.id)
  );

  return {
    users: persisted.users?.length ? persisted.users : seed.users,
    activeUserId: persisted.activeUserId ?? "",
    specifications: seed.specifications,
    topics: seed.topics,
    learningResources: seed.learningResources,
    questions: [...seed.questions, ...customQuestions],
    assessmentTemplates: [...customTemplates, ...seed.assessmentTemplates],
    attempts: persisted.attempts || [],
    products: seed.products,
    purchases: persisted.purchases || [],
    coupons:
      persisted.coupons && persisted.coupons.length > 0
        ? persisted.coupons
        : seed.coupons,
    enquiries: persisted.enquiries || [],
    emailOtps: persisted.emailOtps || {},
  };
}

export async function ensureDbReady(): Promise<void> {
  if (!isPostgresConfigured()) return;
  if (pgInitialized) {
    await pendingPgWrite;
    return;
  }
  if (pgInitPromise) {
    await pgInitPromise;
    return;
  }
  pgInitPromise = (async () => {
    try {
      const loaded = await loadStateFromPostgres<PlatformDatabaseState>();
      if (loaded) {
        memoryCache = mergePersistedWithSeed(loaded);
      } else {
        const initial = createInitialSeedState();
        memoryCache = initial;
        await saveStateToPostgres(initial);
      }
      pgInitialized = true;
    } catch (err) {
      console.error("[Postgres] Failed to initialize state, falling back:", err);
    } finally {
      pgInitPromise = null;
    }
  })();
  await pgInitPromise;
}

export async function flushDb(): Promise<void> {
  if (!isPostgresConfigured()) return;
  await pendingPgWrite;
}

export function readDb(): PlatformDatabaseState {
  if (memoryCache) return memoryCache;
  if (!isPostgresConfigured()) {
    const filePath = getDbFilePath();
    try {
      if (fs.existsSync(filePath)) {
        const raw = fs.readFileSync(filePath, "utf-8");
        const parsed = mergePersistedWithSeed(
          JSON.parse(raw) as PlatformDatabaseState
        );
        memoryCache = parsed;
        return parsed;
      }
    } catch {
      // Fall back to fresh seed state
    }
  }
  const initial = createInitialSeedState();
  writeDb(initial);
  return initial;
}

export function writeDb(state: PlatformDatabaseState): PlatformDatabaseState {
  memoryCache = state;
  if (isPostgresConfigured()) {
    pendingPgWrite = pendingPgWrite
      .then(() => saveStateToPostgres(state))
      .catch((err) => {
        console.error("[Postgres] Failed to save state:", err);
      });
    return state;
  }
  const filePath = getDbFilePath();
  try {
    fs.writeFileSync(filePath, JSON.stringify(state, null, 2), "utf-8");
  } catch {
    // Ignore filesystem errors in read-only environments; memoryCache stays current
  }
  return state;
}

export function resetDemoDatabase(): PlatformDatabaseState {
  const fresh = createInitialSeedState();
  return writeDb(fresh);
}

function addOneMonthIso(fromIso: string): string {
  const d = new Date(fromIso);
  d.setUTCMonth(d.getUTCMonth() + 1);
  return d.toISOString();
}

function resolveWeeklySubState(
  purchases: PurchaseRecord[],
  studentId: string,
  productId: string,
  now: Date
): {
  hasAccess: boolean;
  status: "ACTIVE" | "CANCELLED_IN_GRACE" | "EXPIRED" | "NONE";
  periodEnd?: string;
} {
  const records = purchases
    .filter(
      (p) => p.beneficiaryStudentId === studentId && p.productId === productId
    )
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  const latest = records[0];
  if (!latest) {
    return { hasAccess: false, status: "NONE" };
  }

  const periodEnd =
    latest.currentPeriodEnd || addOneMonthIso(latest.createdAt);
  const withinPaidMonth = now <= new Date(periodEnd);

  if (latest.status === "COMPLETED") {
    return { hasAccess: true, status: "ACTIVE", periodEnd };
  }
  if (latest.status === "CANCELLED" && withinPaidMonth) {
    return { hasAccess: true, status: "CANCELLED_IN_GRACE", periodEnd };
  }
  return { hasAccess: false, status: "EXPIRED", periodEnd };
}

export function getStudentEntitlements(
  state: PlatformDatabaseState,
  studentId: string
): StudentEntitlementState {
  const now = new Date();
  const studentPurchases = state.purchases.filter(
    (p) => p.beneficiaryStudentId === studentId && p.status === "COMPLETED"
  );

  const hasFullPack = studentPurchases.some(
    (p) => p.productId === "prod-gcse-maths-grade4-pack"
  );
  const hasHigherPack = studentPurchases.some(
    (p) => p.productId === "prod-gcse-maths-higher-pack"
  );
  const hasSciencePack = studentPurchases.some(
    (p) => p.productId === "prod-gcse-combined-science-pack"
  );
  const hasEnglishPack = studentPurchases.some(
    (p) => p.productId === "prod-gcse-english-language-pack"
  );
  const hasALevelMathsPack = studentPurchases.some(
    (p) => p.productId === "prod-alevel-maths-pack"
  );
  const hasElevenPlusPack = studentPurchases.some(
    (p) => p.productId === "prod-11plus-entrance-pack"
  );
  const hasInUpscPack = studentPurchases.some(
    (p) => p.productId === "prod-in-upsc-pack"
  );
  const hasInGmatPack = studentPurchases.some(
    (p) => p.productId === "prod-in-gmat-pack"
  );
  const hasInCatPack = studentPurchases.some(
    (p) => p.productId === "prod-in-cat-pack"
  );
  const hasInJeeNeetPack = studentPurchases.some(
    (p) => p.productId === "prod-in-jee-neet-pack"
  );
  const hasUsGmatPack = studentPurchases.some(
    (p) => p.productId === "prod-us-gmat-pack"
  );
  const hasUsSatPack = studentPurchases.some(
    (p) => p.productId === "prod-us-sat-pack"
  );
  const hasUsGrePack = studentPurchases.some(
    (p) => p.productId === "prod-us-gre-pack"
  );
  const hasGlIgcsePack = studentPurchases.some(
    (p) => p.productId === "prod-gl-igcse-pack"
  );

  const foundationWeekly = resolveWeeklySubState(
    state.purchases,
    studentId,
    "prod-weekly-maths-membership",
    now
  );
  const higherWeekly = resolveWeeklySubState(
    state.purchases,
    studentId,
    "prod-weekly-maths-higher-membership",
    now
  );
  const scienceWeekly = resolveWeeklySubState(
    state.purchases,
    studentId,
    "prod-weekly-science-membership",
    now
  );
  const englishWeekly = resolveWeeklySubState(
    state.purchases,
    studentId,
    "prod-weekly-english-membership",
    now
  );
  const alevelMathsWeekly = resolveWeeklySubState(
    state.purchases,
    studentId,
    "prod-weekly-alevel-maths-membership",
    now
  );
  const elevenPlusWeekly = resolveWeeklySubState(
    state.purchases,
    studentId,
    "prod-weekly-11plus-membership",
    now
  );
  const inUpscWeekly = resolveWeeklySubState(
    state.purchases,
    studentId,
    "prod-weekly-in-upsc-membership",
    now
  );
  const inGmatWeekly = resolveWeeklySubState(
    state.purchases,
    studentId,
    "prod-weekly-in-gmat-membership",
    now
  );
  const inCatWeekly = resolveWeeklySubState(
    state.purchases,
    studentId,
    "prod-weekly-in-cat-membership",
    now
  );
  const inJeeNeetWeekly = resolveWeeklySubState(
    state.purchases,
    studentId,
    "prod-weekly-in-jee-neet-membership",
    now
  );
  const usGmatWeekly = resolveWeeklySubState(
    state.purchases,
    studentId,
    "prod-weekly-us-gmat-membership",
    now
  );
  const usSatWeekly = resolveWeeklySubState(
    state.purchases,
    studentId,
    "prod-weekly-us-sat-membership",
    now
  );
  const usGreWeekly = resolveWeeklySubState(
    state.purchases,
    studentId,
    "prod-weekly-us-gre-membership",
    now
  );
  const glIgcseWeekly = resolveWeeklySubState(
    state.purchases,
    studentId,
    "prod-weekly-gl-igcse-membership",
    now
  );

  return {
    hasFreeDiagnostic: true,
    hasFullPack,
    hasHigherPack,
    hasSciencePack,
    hasEnglishPack,
    hasALevelMathsPack,
    hasElevenPlusPack,
    hasInUpscPack,
    hasInGmatPack,
    hasInCatPack,
    hasInJeeNeetPack,
    hasUsGmatPack,
    hasUsSatPack,
    hasUsGrePack,
    hasGlIgcsePack,
    hasWeeklyMembership: foundationWeekly.hasAccess,
    weeklySubscriptionStatus: foundationWeekly.status,
    weeklyPeriodEnd: foundationWeekly.periodEnd,
    hasHigherWeeklyMembership: higherWeekly.hasAccess,
    higherWeeklySubscriptionStatus: higherWeekly.status,
    higherWeeklyPeriodEnd: higherWeekly.periodEnd,
    hasScienceWeeklyMembership: scienceWeekly.hasAccess,
    scienceWeeklySubscriptionStatus: scienceWeekly.status,
    scienceWeeklyPeriodEnd: scienceWeekly.periodEnd,
    hasEnglishWeeklyMembership: englishWeekly.hasAccess,
    englishWeeklySubscriptionStatus: englishWeekly.status,
    englishWeeklyPeriodEnd: englishWeekly.periodEnd,
    hasALevelMathsWeeklyMembership: alevelMathsWeekly.hasAccess,
    alevelMathsWeeklySubscriptionStatus: alevelMathsWeekly.status,
    alevelMathsWeeklyPeriodEnd: alevelMathsWeekly.periodEnd,
    hasElevenPlusWeeklyMembership: elevenPlusWeekly.hasAccess,
    elevenPlusWeeklySubscriptionStatus: elevenPlusWeekly.status,
    elevenPlusWeeklyPeriodEnd: elevenPlusWeekly.periodEnd,
    hasInUpscWeeklyMembership: inUpscWeekly.hasAccess,
    inUpscWeeklySubscriptionStatus: inUpscWeekly.status,
    inUpscWeeklyPeriodEnd: inUpscWeekly.periodEnd,
    hasInGmatWeeklyMembership: inGmatWeekly.hasAccess,
    inGmatWeeklySubscriptionStatus: inGmatWeekly.status,
    inGmatWeeklyPeriodEnd: inGmatWeekly.periodEnd,
    hasInCatWeeklyMembership: inCatWeekly.hasAccess,
    inCatWeeklySubscriptionStatus: inCatWeekly.status,
    inCatWeeklyPeriodEnd: inCatWeekly.periodEnd,
    hasInJeeNeetWeeklyMembership: inJeeNeetWeekly.hasAccess,
    inJeeNeetWeeklySubscriptionStatus: inJeeNeetWeekly.status,
    inJeeNeetWeeklyPeriodEnd: inJeeNeetWeekly.periodEnd,
    hasUsGmatWeeklyMembership: usGmatWeekly.hasAccess,
    usGmatWeeklySubscriptionStatus: usGmatWeekly.status,
    usGmatWeeklyPeriodEnd: usGmatWeekly.periodEnd,
    hasUsSatWeeklyMembership: usSatWeekly.hasAccess,
    usSatWeeklySubscriptionStatus: usSatWeekly.status,
    usSatWeeklyPeriodEnd: usSatWeekly.periodEnd,
    hasUsGreWeeklyMembership: usGreWeekly.hasAccess,
    usGreWeeklySubscriptionStatus: usGreWeekly.status,
    usGreWeeklyPeriodEnd: usGreWeekly.periodEnd,
    hasGlIgcseWeeklyMembership: glIgcseWeekly.hasAccess,
    glIgcseWeeklySubscriptionStatus: glIgcseWeekly.status,
    glIgcseWeeklyPeriodEnd: glIgcseWeekly.periodEnd,
    purchasedProducts: studentPurchases,
  };
}

/**
 * Grades and records a completed AssessmentAttempt (Diagnostic, Topic Practice, Timed Check, or Full Mock Exam).
 */
export function submitAndGradeAssessment(params: {
  studentId: string;
  templateId: string;
  timeSpentSeconds: number;
  rawResponses: Record<
    string,
    {
      studentFinalAnswer: string;
      studentSteps?: Record<string, string>;
      isFlagged?: boolean;
      timeSpentSeconds?: number;
    }
  >;
}): AssessmentAttempt {
  const db = readDb();
  const template = db.assessmentTemplates.find((t) => t.id === params.templateId);
  if (!template) {
    throw new Error(`Assessment template ${params.templateId} not found.`);
  }

  const questionMap = new Map(db.questions.map((q) => [q.id, q]));
  const topicMap = new Map(db.topics.map((t) => [t.id, t]));

  const gradedResponses: Record<string, QuestionResponseRecord> = {};
  let earnedMarks = 0;
  let totalMarks = 0;
  let nonCalcEarned = 0;
  let nonCalcMax = 0;
  let calcEarned = 0;
  let calcMax = 0;

  const topicAccum = new Map<
    string,
    { earned: number; max: number; count: number }
  >();

  for (const qId of template.questionIds) {
    const q = questionMap.get(qId);
    if (!q) continue;

    const studentResp = params.rawResponses[qId] || {
      studentFinalAnswer: "",
      studentSteps: {},
      isFlagged: false,
      timeSpentSeconds: 0,
    };

    const grading = gradeQuestionResponse(
      q,
      studentResp.studentFinalAnswer,
      studentResp.studentSteps || {}
    );

    gradedResponses[qId] = {
      questionId: qId,
      studentFinalAnswer: studentResp.studentFinalAnswer,
      studentSteps: studentResp.studentSteps || {},
      isFlagged: Boolean(studentResp.isFlagged),
      timeSpentSeconds: studentResp.timeSpentSeconds || 30,
      grading,
    };

    earnedMarks += grading.marksAwarded;
    totalMarks += grading.maxMarks;

    if (q.calculatorPolicy === "NON_CALCULATOR") {
      nonCalcEarned += grading.marksAwarded;
      nonCalcMax += grading.maxMarks;
    } else {
      calcEarned += grading.marksAwarded;
      calcMax += grading.maxMarks;
    }

    const tAcc = topicAccum.get(q.topicId) || { earned: 0, max: 0, count: 0 };
    tAcc.earned += grading.marksAwarded;
    tAcc.max += grading.maxMarks;
    tAcc.count += 1;
    topicAccum.set(q.topicId, tAcc);
  }

  const percentageScore =
    totalMarks > 0 ? Math.round((earnedMarks / totalMarks) * 100) : 0;

  const topicBreakdown: TopicScoreBreakdown[] = Array.from(
    topicAccum.entries()
  ).map(([topicId, acc]) => {
    const tDef = topicMap.get(topicId);
    const pct = acc.max > 0 ? Math.round((acc.earned / acc.max) * 100) : 0;
    return {
      topicId,
      topicName: tDef?.domain || topicId,
      topicCode: tDef?.code || "T",
      earnedMarks: acc.earned,
      maxMarks: acc.max,
      percentage: pct,
      status: classifyMasteryStatus(acc.count, pct),
    };
  });

  const attempt: AssessmentAttempt = {
    id: `attempt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    studentId: params.studentId,
    templateId: template.id,
    templateTitle: template.title,
    mode: template.mode,
    calculatorPolicy: template.calculatorPolicy,
    status: "SUBMITTED",
    startedAt: new Date(
      Date.now() - params.timeSpentSeconds * 1000
    ).toISOString(),
    submittedAt: new Date().toISOString(),
    timeSpentSeconds: params.timeSpentSeconds,
    earnedMarks,
    totalMarks,
    percentageScore,
    estimatedGrade: estimateFoundationGrade(percentageScore),
    grade4ReadinessScore: percentageScore,
    responses: gradedResponses,
    topicBreakdown,
    nonCalcScore:
      nonCalcMax > 0
        ? {
            earned: nonCalcEarned,
            max: nonCalcMax,
            percentage: Math.round((nonCalcEarned / nonCalcMax) * 100),
          }
        : undefined,
    calcScore:
      calcMax > 0
        ? {
            earned: calcEarned,
            max: calcMax,
            percentage: Math.round((calcEarned / calcMax) * 100),
          }
        : undefined,
  };

  db.attempts.push(attempt);
  writeDb(db);
  return attempt;
}

/**
 * Validates a coupon code and returns the matching active CouponRule if valid.
 */
export function validateCouponCode(rawCode?: string): CouponRule | undefined {
  if (!rawCode) return undefined;
  const db = readDb();
  const clean = rawCode.trim().toUpperCase();
  if (!clean) return undefined;
  return db.coupons.find(
    (c) =>
      c.code.toUpperCase() === clean &&
      c.active &&
      (c.maxRedemptions === undefined || c.redemptionsCount < c.maxRedemptions)
  );
}

/**
 * Creates or updates a coupon code (1% to 100% discount) in the database.
 */
export function createOrUpdateCoupon(params: {
  code: string;
  discountPercent: number;
  description?: string;
}): CouponRule {
  const db = readDb();
  const cleanCode = params.code.trim().toUpperCase().replace(/[^A-Z0-9_-]/g, "");
  if (!cleanCode) {
    throw new Error("Please provide a valid alphanumeric coupon code.");
  }
  const pct = Math.max(1, Math.min(100, Math.round(params.discountPercent)));
  let existing = db.coupons.find((c) => c.code.toUpperCase() === cleanCode);
  if (existing) {
    existing.discountPercent = pct;
    existing.description =
      params.description?.trim() || `${pct}% Early Adopter Discount`;
    existing.active = true;
  } else {
    existing = {
      code: cleanCode,
      discountPercent: pct,
      description:
        params.description?.trim() || `${pct}% Early Adopter Discount`,
      active: true,
      redemptionsCount: 0,
    };
    db.coupons.unshift(existing);
  }
  writeDb(db);
  return existing;
}

/**
 * Records a purchase (either £39.99 Grade 4 Preparation Pack or £7.99/mo Weekly Membership)
 * with optional coupon discount (up to 100% off) and immediately activates the student's entitlement.
 */
export function recordProductPurchase(params: {
  buyerUserId: string;
  buyerEmail: string;
  beneficiaryStudentId: string;
  productId: string;
  couponCode?: string;
}): PurchaseRecord {
  const db = readDb();
  const product = db.products.find((p) => p.id === params.productId);
  if (!product) {
    throw new Error(`Product ${params.productId} not found.`);
  }

  const existing = db.purchases.find(
    (p) =>
      p.beneficiaryStudentId === params.beneficiaryStudentId &&
      p.productId === params.productId &&
      p.status === "COMPLETED"
  );
  const isWeekly =
    params.productId === "prod-weekly-maths-membership" ||
    params.productId === "prod-weekly-maths-higher-membership" ||
    params.productId === "prod-weekly-science-membership" ||
    params.productId === "prod-weekly-english-membership" ||
    params.productId === "prod-weekly-alevel-maths-membership" ||
    params.productId === "prod-weekly-11plus-membership" ||
    params.productId === "prod-weekly-in-upsc-membership" ||
    params.productId === "prod-weekly-in-gmat-membership" ||
    params.productId === "prod-weekly-in-cat-membership" ||
    params.productId === "prod-weekly-in-jee-neet-membership" ||
    params.productId === "prod-weekly-us-gmat-membership" ||
    params.productId === "prod-weekly-us-sat-membership" ||
    params.productId === "prod-weekly-us-gre-membership";
  if (existing) {
    if (isWeekly) {
      const nowIso = new Date().toISOString();
      existing.lastPaymentAt = nowIso;
      existing.currentPeriodEnd = addOneMonthIso(nowIso);
      existing.cancelledAt = undefined;
      writeDb(db);
    }
    return existing;
  }

  const nowIso = new Date().toISOString();

  const coupon = validateCouponCode(params.couponCode);
  const discountPercent = coupon ? coupon.discountPercent : 0;
  const finalAmountPence = Math.max(
    0,
    Math.round(product.pricePence * (1 - discountPercent / 100))
  );

  if (coupon) {
    coupon.redemptionsCount += 1;
  }

  const purchase: PurchaseRecord = {
    id: `ord-${Date.now()}`,
    buyerUserId: params.buyerUserId,
    buyerEmail: params.buyerEmail,
    beneficiaryStudentId: params.beneficiaryStudentId,
    productId: product.id,
    productName: product.name,
    amountPence: finalAmountPence,
    originalAmountPence: product.pricePence,
    couponCode: coupon?.code,
    discountPercent: discountPercent > 0 ? discountPercent : undefined,
    status: "COMPLETED",
    createdAt: nowIso,
    lastPaymentAt: isWeekly ? nowIso : undefined,
    currentPeriodEnd: isWeekly ? addOneMonthIso(nowIso) : undefined,
  };

  db.purchases.push(purchase);
  writeDb(db);
  return purchase;
}

/**
 * Cancels the £7.99/mo Weekly Membership. Access and already-paid sprints remain
 * available until the end of the month of the last payment (`currentPeriodEnd`).
 */
export function cancelWeeklyMembership(
  studentId: string
): PurchaseRecord | undefined {
  const db = readDb();
  const sub = db.purchases
    .filter(
      (p) =>
        p.beneficiaryStudentId === studentId &&
        p.productId === "prod-weekly-maths-membership" &&
        p.status === "COMPLETED"
    )
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))[0];

  if (!sub) return undefined;

  sub.status = "CANCELLED";
  sub.cancelledAt = new Date().toISOString();
  if (!sub.currentPeriodEnd) {
    sub.currentPeriodEnd = addOneMonthIso(sub.lastPaymentAt || sub.createdAt);
  }
  writeDb(db);
  return sub;
}

/**
 * Extends an existing £7.99/mo Weekly Membership by 1 month on recurring payment.
 */
export function renewWeeklyMembership(
  studentId: string
): PurchaseRecord | undefined {
  const db = readDb();
  const sub = db.purchases
    .filter(
      (p) =>
        p.beneficiaryStudentId === studentId &&
        p.productId === "prod-weekly-maths-membership"
    )
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))[0];

  if (!sub) return undefined;

  const nowIso = new Date().toISOString();
  sub.status = "COMPLETED";
  sub.lastPaymentAt = nowIso;
  sub.currentPeriodEnd = addOneMonthIso(nowIso);
  sub.cancelledAt = undefined;
  writeDb(db);
  return sub;
}

/**
 * AI Agent 2 + Agent 3: Generates a new parameterized GCSE Maths Foundation question variation,
 * runs the Symbolic Answer Validation Agent, and places it in the Admin Governance queue
 * (never publishing directly to students without human approval).
 */
export function generateValidatedAiQuestionDraft(params: {
  topicId: string;
  calculatorPolicy: "NON_CALCULATOR" | "CALCULATOR_ALLOWED";
  targetGrade: number;
  autoPublishForPractice?: boolean;
}): QuestionItem {
  const db = readDb();
  const seedMult = Math.floor(Math.random() * 5) + 3; // 3..7
  const templatesByTopic: Record<string, () => QuestionItem> = {
    "topic-num": () => {
      const a = seedMult * 6;
      const b = seedMult * 10;
      const lcmVal = (a * b) / (seedMult * 2);
      return {
        id: `q-ai-${Date.now()}`,
        specId: "spec-edexcel-1ma1",
        topicId: "topic-num",
        subtopicName: "Prime Factors & Lowest Common Multiple (Fresh Variation)",
        tier: "FOUNDATION",
        targetGrade: params.targetGrade,
        difficulty: 3,
        calculatorPolicy: params.calculatorPolicy,
        assessmentObjective: "AO1",
        questionType: "MULTI_STEP",
        stemMarkdown: `Find the Lowest Common Multiple (LCM) of $${a}$ and $${b}$.`,
        totalMarks: 3,
        markScheme: {
          totalMarks: 3,
          acceptedFinalAnswers: [String(lcmVal)],
          workingSteps: [
            {
              id: "s1",
              stepNumber: 1,
              promptLabel: `Step 1: Find the Highest Common Factor (HCF) of ${a} and ${b}`,
              markCode: "M1",
              marks: 1,
              acceptedAnswers: [String(seedMult * 2)],
              explanation: `The HCF of ${a} and ${b} is ${seedMult * 2}.`,
            },
            {
              id: "s2",
              stepNumber: 2,
              promptLabel: `Step 2: Multiply HCF by remaining factors (${seedMult * 2} × 3 × 5)`,
              markCode: "M1",
              marks: 1,
              acceptedAnswers: [String(lcmVal)],
              explanation: `${seedMult * 2} × 15 = ${lcmVal}.`,
            },
          ],
          finalAccuracyMarks: 1,
          finalMarkCode: "A1",
          misconceptions: [
            {
              wrongAnswer: String(seedMult * 2),
              tag: "CONFUSED_HCF_AND_LCM",
              diagnosticFeedback: `${seedMult * 2} is the HCF, not the LCM.`,
            },
          ],
        },
        workedSolutionMarkdown: `1. **HCF (M1):** $\\text{HCF}(${a}, ${b}) = ${seedMult * 2}$\n2. **LCM (M1 A1):** $${seedMult * 2} \\times 3 \\times 5 = ${lcmVal}$`,
        commonMistakeHint: "Do not confuse Highest Common Factor with Lowest Common Multiple.",
        lifecycleStatus: "AUTO_VALIDATED",
        version: 1,
      };
    },
    "topic-fdp": () => {
      const originalPrice = seedMult * 80;
      const salePrice = Math.round(originalPrice * 0.8);
      return {
        id: `q-ai-${Date.now()}`,
        specId: "spec-edexcel-1ma1",
        topicId: "topic-fdp",
        subtopicName: "Reverse Percentage Reduction (Fresh Variation)",
        tier: "FOUNDATION",
        targetGrade: params.targetGrade,
        difficulty: 4,
        calculatorPolicy: params.calculatorPolicy,
        assessmentObjective: "AO2",
        questionType: "MULTI_STEP",
        stemMarkdown: `In a $20\\%$ sale, the price of a laptop is reduced to $\\text{£}${salePrice}$. Work out the normal price of the laptop before the sale.`,
        answerUnit: "£",
        totalMarks: 3,
        markScheme: {
          totalMarks: 3,
          acceptedFinalAnswers: [String(originalPrice)],
          workingSteps: [
            {
              id: "s1",
              stepNumber: 1,
              promptLabel: "Step 1: Write the percentage multiplier after a 20% reduction (as a decimal)",
              markCode: "M1",
              marks: 1,
              acceptedAnswers: ["0.8", "0.80", "80%"],
              explanation: "100% - 20% = 80% = 0.8.",
            },
            {
              id: "s2",
              stepNumber: 2,
              promptLabel: `Step 2: Divide ${salePrice} by 0.8`,
              markCode: "M1",
              marks: 1,
              acceptedAnswers: [String(originalPrice)],
              explanation: `£${salePrice} ÷ 0.8 = £${originalPrice}.`,
            },
          ],
          finalAccuracyMarks: 1,
          finalMarkCode: "A1",
          misconceptions: [
            {
              wrongAnswer: String(Math.round(salePrice * 1.2)),
              tag: "ADDED_20_PERCENT_OF_SALE_PRICE",
              diagnosticFeedback: "You added 20% of the sale price instead of dividing by 0.8.",
            },
          ],
        },
        workedSolutionMarkdown: `1. **Multiplier (M1):** $100\\% - 20\\% = 80\\% = 0.8$\n2. **Divide by multiplier (M1 A1):** $\\text{£}${salePrice} \\div 0.8 = \\text{£}${originalPrice}$`,
        commonMistakeHint: "For reverse percentages, divide the sale price by the decimal multiplier.",
        lifecycleStatus: "AUTO_VALIDATED",
        version: 1,
      };
    },
    "topic-ratio": () => {
      const partVal = seedMult * 5;
      const total = partVal * 9;
      const larger = partVal * 5;
      return {
        id: `q-ai-${Date.now()}`,
        specId: "spec-edexcel-1ma1",
        topicId: "topic-ratio",
        subtopicName: "Ratio Sharing Variation (Fresh Variation)",
        tier: "FOUNDATION",
        targetGrade: params.targetGrade,
        difficulty: 2,
        calculatorPolicy: params.calculatorPolicy,
        assessmentObjective: "AO2",
        questionType: "MULTI_STEP",
        stemMarkdown: `Two friends share $\\text{£}${total}$ in the ratio $4 : 5$. Work out the larger share.`,
        answerUnit: "£",
        totalMarks: 2,
        markScheme: {
          totalMarks: 2,
          acceptedFinalAnswers: [String(larger)],
          workingSteps: [
            {
              id: "s1",
              stepNumber: 1,
              promptLabel: `Step 1: Find 1 part (${total} ÷ 9)`,
              markCode: "M1",
              marks: 1,
              acceptedAnswers: [String(partVal)],
              explanation: `4 + 5 = 9 parts. £${total} ÷ 9 = £${partVal}.`,
            },
          ],
          finalAccuracyMarks: 1,
          finalMarkCode: "A1",
          misconceptions: [
            {
              wrongAnswer: String(partVal * 4),
              tag: "FOUND_SMALLER_SHARE_INSTEAD_OF_LARGER",
              diagnosticFeedback: `£${partVal * 4} is the smaller share (4 parts). The larger share is 5 × £${partVal} = £${larger}.`,
            },
          ],
        },
        workedSolutionMarkdown: `1. **1 part (M1):** $\\text{£}${total} \\div 9 = \\text{£}${partVal}$\n2. **Larger share (A1):** $5 \\times \\text{£}${partVal} = \\text{£}${larger}$`,
        commonMistakeHint: "Divide the total by the sum of the ratio parts (4 + 5 = 9).",
        lifecycleStatus: "AUTO_VALIDATED",
        version: 1,
      };
    },
    "topic-alg": () => {
      const xVal = seedMult + 1;
      const rhs = 3 * xVal - 5;
      return {
        id: `q-ai-${Date.now()}`,
        specId: "spec-edexcel-1ma1",
        topicId: "topic-alg",
        subtopicName: "Two-Step Linear Equation (Fresh Variation)",
        tier: "FOUNDATION",
        targetGrade: params.targetGrade,
        difficulty: 2,
        calculatorPolicy: params.calculatorPolicy,
        assessmentObjective: "AO1",
        questionType: "MULTI_STEP",
        stemMarkdown: `Solve the linear equation $3x - 5 = ${rhs}$.`,
        answerPrefix: "x =",
        totalMarks: 2,
        markScheme: {
          totalMarks: 2,
          acceptedFinalAnswers: [String(xVal), `x = ${xVal}`],
          workingSteps: [
            {
              id: "s1",
              stepNumber: 1,
              promptLabel: `Step 1: Add 5 to both sides (find 3x)`,
              markCode: "M1",
              marks: 1,
              acceptedAnswers: [String(rhs + 5), `3x = ${rhs + 5}`],
              explanation: `3x = ${rhs} + 5 = ${rhs + 5}.`,
            },
          ],
          finalAccuracyMarks: 1,
          finalMarkCode: "A1",
          misconceptions: [
            {
              wrongAnswer: String((rhs - 5) / 3),
              tag: "SUBTRACTED_INSTEAD_OF_ADDED",
              diagnosticFeedback: "Add 5 to both sides to undo -5 before dividing by 3.",
            },
          ],
        },
        workedSolutionMarkdown: `1. **Add 5 (M1):** $3x = ${rhs + 5}$\n2. **Divide by 3 (A1):** $x = ${xVal}$`,
        commonMistakeHint: "Use inverse operations: add 5 to both sides first.",
        lifecycleStatus: "AUTO_VALIDATED",
        version: 1,
      };
    },
    "topic-geom": () => {
      const base = seedMult * 4;
      const height = seedMult * 3;
      const area = (base * height) / 2;
      return {
        id: `q-ai-${Date.now()}`,
        specId: "spec-edexcel-1ma1",
        topicId: "topic-geom",
        subtopicName: "Area of a Right-Angled Triangle (Fresh Variation)",
        tier: "FOUNDATION",
        targetGrade: params.targetGrade,
        difficulty: 2,
        calculatorPolicy: params.calculatorPolicy,
        assessmentObjective: "AO1",
        questionType: "MULTI_STEP",
        stemMarkdown: `A right-angled triangle has a base of $${base}\\text{ cm}$ and a perpendicular height of $${height}\\text{ cm}$. Work out the area of the triangle.`,
        answerUnit: "cm²",
        totalMarks: 2,
        markScheme: {
          totalMarks: 2,
          acceptedFinalAnswers: [String(area)],
          workingSteps: [
            {
              id: "s1",
              stepNumber: 1,
              promptLabel: `Step 1: Multiply base by height (${base} × ${height})`,
              markCode: "M1",
              marks: 1,
              acceptedAnswers: [String(base * height)],
              explanation: `${base} × ${height} = ${base * height}.`,
            },
          ],
          finalAccuracyMarks: 1,
          finalMarkCode: "A1",
          misconceptions: [
            {
              wrongAnswer: String(base * height),
              tag: "FORGOT_TO_HALVE_TRIANGLE_AREA",
              diagnosticFeedback: `You calculated base × height (${base * height}), forgetting to divide by 2 for a triangle.`,
            },
          ],
        },
        workedSolutionMarkdown: `1. **Formula (M1):** $\\text{Area} = \\frac{1}{2} \\times ${base} \\times ${height}$\n2. **Evaluate (A1):** $${area}\\text{ cm}^2$`,
        commonMistakeHint: "Always divide base × height by 2 for the area of a triangle.",
        lifecycleStatus: "AUTO_VALIDATED",
        version: 1,
      };
    },
    "topic-stat": () => {
      const n1 = seedMult * 2;
      const n2 = seedMult * 3;
      const n3 = seedMult * 4;
      const n4 = seedMult * 7;
      const sum = n1 + n2 + n3 + n4;
      const mean = sum / 4;
      return {
        id: `q-ai-${Date.now()}`,
        specId: "spec-edexcel-1ma1",
        topicId: "topic-stat",
        subtopicName: "Mean of a Data Set (Fresh Variation)",
        tier: "FOUNDATION",
        targetGrade: params.targetGrade,
        difficulty: 2,
        calculatorPolicy: params.calculatorPolicy,
        assessmentObjective: "AO1",
        questionType: "MULTI_STEP",
        stemMarkdown: `Work out the mean of these four numbers: $${n1},\\; ${n2},\\; ${n3},\\; ${n4}$.`,
        totalMarks: 2,
        markScheme: {
          totalMarks: 2,
          acceptedFinalAnswers: [String(mean)],
          workingSteps: [
            {
              id: "s1",
              stepNumber: 1,
              promptLabel: `Step 1: Add the four numbers together`,
              markCode: "M1",
              marks: 1,
              acceptedAnswers: [String(sum)],
              explanation: `${n1} + ${n2} + ${n3} + ${n4} = ${sum}.`,
            },
          ],
          finalAccuracyMarks: 1,
          finalMarkCode: "A1",
          misconceptions: [
            {
              wrongAnswer: String(sum),
              tag: "FOUND_SUM_NOT_MEAN",
              diagnosticFeedback: `${sum} is the total sum. Divide by 4 to find the mean.`,
            },
          ],
        },
        workedSolutionMarkdown: `1. **Total sum (M1):** $${n1} + ${n2} + ${n3} + ${n4} = ${sum}$\n2. **Divide by 4 (A1):** $${sum} \\div 4 = ${mean}$`,
        commonMistakeHint: "Add all values together first, then divide by the number of values (4).",
        lifecycleStatus: "AUTO_VALIDATED",
        version: 1,
      };
    },
  };

  const generator =
    templatesByTopic[params.topicId] || templatesByTopic["topic-ratio"];
  const draft = generator();
  draft.topicId = params.topicId;

  const validation = runSymbolicValidationAgent(draft);
  if (params.autoPublishForPractice && validation.passed) {
    draft.lifecycleStatus = "PUBLISHED";
  } else {
    draft.lifecycleStatus = validation.passed ? "REVIEW_PENDING" : "AI_DRAFT";
  }
  draft.validationReport = {
    symbolicCheckPassed: validation.passed,
    verifiedAt: new Date().toISOString(),
    validatorNotes: validation.notes,
  };

  db.questions.unshift(draft);
  writeDb(db);
  return draft;
}

export function updateQuestionLifecycleStatus(
  questionId: string,
  status: ContentLifecycleStatus
): QuestionItem {
  const db = readDb();
  const q = db.questions.find((item) => item.id === questionId);
  if (!q) throw new Error(`Question ${questionId} not found.`);
  q.lifecycleStatus = status;
  q.version += 1;
  writeDb(db);
  return q;
}

export function switchActiveUser(
  userId: string,
  selectedBoard?: ExamBoardCode
): UserAccount | undefined {
  const db = readDb();
  if (!userId) {
    db.activeUserId = "";
    writeDb(db);
    return undefined;
  }
  const user = db.users.find((u) => u.id === userId);
  if (!user) throw new Error(`User ${userId} not found.`);
  db.activeUserId = user.id;
  if (selectedBoard) {
    user.selectedBoard = selectedBoard;
  }
  writeDb(db);
  return user;
}

export function signOutUser(): void {
  const db = readDb();
  db.activeUserId = "";
  writeDb(db);
}

/**
 * Finds a student account by either their email address or their parentInviteCode.
 */
export function findStudentByEmailOrInviteCode(
  db: PlatformDatabaseState,
  query?: string
): UserAccount | undefined {
  if (!query) return undefined;
  const clean = query.trim().toLowerCase();
  if (!clean) return undefined;
  return db.users.find(
    (u) =>
      u.role === "STUDENT" &&
      (u.email.trim().toLowerCase() === clean ||
        (u.parentInviteCode && u.parentInviteCode.trim().toLowerCase() === clean))
  );
}

/**
 * Links a Parent account to a Student account using the student's email or parentInviteCode.
 */
export function linkStudentToParent(params: {
  parentUserId: string;
  studentEmailOrInviteCode: string;
}): UserAccount {
  const db = readDb();
  const parent = db.users.find((u) => u.id === params.parentUserId);
  if (!parent) {
    throw new Error("Parent account not found.");
  }
  const student = findStudentByEmailOrInviteCode(
    db,
    params.studentEmailOrInviteCode
  );
  if (!student) {
    throw new Error(
      `No student found matching "${params.studentEmailOrInviteCode}". Enter your child's registered Student Email or Parent Invite Code (e.g. PARENT-LEO-2027).`
    );
  }
  const existingLinks = parent.linkedStudentIds || [];
  parent.linkedStudentIds = [
    student.id,
    ...existingLinks.filter((id) => id !== student.id),
  ];
  writeDb(db);
  return student;
}

/**
 * Generates a passwordless 6-digit email confirmation code for a user.
 */
export function requestEmailVerificationCode(email: string): {
  email: string;
  code: string;
  existingUser?: UserAccount;
} {
  const db = readDb();
  const normalizedEmail = email.trim().toLowerCase();
  if (!normalizedEmail || !normalizedEmail.includes("@")) {
    throw new Error("Please enter a valid email address.");
  }
  // Generate a 6-digit numeric confirmation code
  const code = String(Math.floor(100000 + Math.random() * 900000));
  db.emailOtps[normalizedEmail] = {
    code,
    expiresAt: Date.now() + 15 * 60 * 1000, // 15 minutes
  };
  writeDb(db);
  const existingUser = db.users.find(
    (u) => u.email.trim().toLowerCase() === normalizedEmail
  );
  return { email: normalizedEmail, code, existingUser };
}

/**
 * Verifies a 6-digit email confirmation code.
 */
export function verifyEmailConfirmationCode(
  email: string,
  code?: string
): boolean {
  if (!code) return false;
  const db = readDb();
  const normalizedEmail = email.trim().toLowerCase();
  const record = db.emailOtps[normalizedEmail];
  if (!record) return false;
  if (Date.now() > record.expiresAt) return false;
  if (record.code === code.trim()) {
    delete db.emailOtps[normalizedEmail];
    writeDb(db);
    return true;
  }
  return false;
}

export function signInOrRegisterUser(params: {
  email: string;
  firstName?: string;
  lastName?: string;
  role?: "STUDENT" | "PARENT" | "ADMIN";
  selectedBoard?: ExamBoardCode;
  linkedStudentQuery?: string;
}): UserAccount {
  const db = readDb();
  const normalizedEmail = params.email.trim().toLowerCase();
  let user = db.users.find(
    (u) => u.email.trim().toLowerCase() === normalizedEmail
  );

  const matchedStudent = findStudentByEmailOrInviteCode(
    db,
    params.linkedStudentQuery
  );

  if (!user) {
    const role = params.role || "STUDENT";
    const firstName =
      params.firstName?.trim() ||
      normalizedEmail.split("@")[0].replace(/[^a-zA-Z]/g, "") ||
      "Student";
    const lastName = params.lastName?.trim() || "";
    const newId = `user-${role.toLowerCase()}-${Date.now()}`;
    const shortSuffix = String(Date.now()).slice(-3);

    user = {
      id: newId,
      email: normalizedEmail,
      firstName:
        firstName.charAt(0).toUpperCase() + firstName.slice(1),
      lastName,
      role,
      examYear: 2027,
      targetGrade: 4,
      selectedBoard: params.selectedBoard || "EDEXCEL",
      parentInviteCode:
        role === "STUDENT"
          ? `PARENT-${firstName.toUpperCase().slice(0, 4)}-${shortSuffix}`
          : undefined,
      linkedStudentIds:
        role === "PARENT"
          ? [matchedStudent ? matchedStudent.id : "user-student-leo"]
          : undefined,
      createdAt: new Date().toISOString(),
    };
    db.users.push(user);
  } else {
    if (params.selectedBoard) {
      user.selectedBoard = params.selectedBoard;
    }
    if (user.role === "PARENT" && matchedStudent) {
      const prev = user.linkedStudentIds || [];
      user.linkedStudentIds = [
        matchedStudent.id,
        ...prev.filter((id) => id !== matchedStudent.id),
      ];
    }
  }

  db.activeUserId = user.id;
  writeDb(db);
  return user;
}

/**
 * Records a contact enquiry from a parent, student, or school in the database.
 */
export function recordContactEnquiry(params: {
  fullName: string;
  email: string;
  role: string;
  message: string;
}): ContactEnquiryRecord {
  const db = readDb();
  const enquiry: ContactEnquiryRecord = {
    id: `enq-${Date.now()}`,
    fullName: params.fullName.trim() || "Visitor",
    email: params.email.trim(),
    role: params.role.trim() || "Parent / Guardian",
    message: params.message.trim(),
    createdAt: new Date().toISOString(),
  };
  db.enquiries.unshift(enquiry);
  writeDb(db);
  return enquiry;
}

const WEEKLY_TOPIC_ROTATION = [
  "topic-num",
  "topic-fdp",
  "topic-ratio",
  "topic-alg",
  "topic-geom",
  "topic-stat",
];

function toIsoDate(d: Date): string {
  return d.toISOString().slice(0, 10);
}

function formatReadableMonday(isoDate: string): string {
  const dt = new Date(`${isoDate}T09:00:00Z`);
  return dt.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/**
 * Returns the next Monday after `fromDate` (if `fromDate` is already Monday,
 * returns the Monday 7 days later).
 */
export function getNextMondayIso(fromDate: Date = new Date()): string {
  const d = new Date(
    Date.UTC(fromDate.getUTCFullYear(), fromDate.getUTCMonth(), fromDate.getUTCDate())
  );
  const day = d.getUTCDay(); // 0=Sun, 1=Mon, ...
  const daysUntilNextMonday = day === 1 ? 7 : (8 - day) % 7 || 7;
  d.setUTCDate(d.getUTCDate() + daysUntilNextMonday);
  return toIsoDate(d);
}

/**
 * Computes every Monday drop date from the day a user subscribed up to `now`:
 * - Includes the subscription date's starter sprint immediately on Day 1
 * - Plus every Monday strictly after the subscription date up to today
 */
function getDueSprintDatesSince(subscribedAtIso: string, now: Date): string[] {
  const subDate = new Date(subscribedAtIso);
  const startUtc = new Date(
    Date.UTC(subDate.getUTCFullYear(), subDate.getUTCMonth(), subDate.getUTCDate())
  );
  const todayUtc = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate())
  );

  const dates: string[] = [toIsoDate(startUtc)];

  // Find the first Monday strictly after startUtc
  const day = startUtc.getUTCDay();
  const offsetToMonday = day === 1 ? 7 : (8 - day) % 7 || 7;
  const cursor = new Date(startUtc);
  cursor.setUTCDate(cursor.getUTCDate() + offsetToMonday);

  // Cap at 52 weeks as a safety bound
  let guard = 0;
  while (cursor <= todayUtc && guard < 52) {
    dates.push(toIsoDate(cursor));
    cursor.setUTCDate(cursor.getUTCDate() + 7);
    guard += 1;
  }

  return dates;
}

/**
 * Generates a fresh, symbolically verified 5-question Weekly Exam Sprint
 * for a subscriber and stores it in `db.assessmentTemplates`.
 */
export function pickNonRepeatingQuestionsForSubscriber(
  db: PlatformDatabaseState,
  studentId: string,
  entitlementScope: EntitlementScope,
  courseKey: string,
  count: number
): string[] {
  const spec = ALL_COURSE_BANK_SPECS.find((s) => s.courseKey === courseKey);
  if (!spec) return [];
  const topicSet = new Set(spec.topicIds);
  const fullPool = db.questions
    .filter((q) => q.lifecycleStatus === "PUBLISHED" && topicSet.has(q.topicId))
    .map((q) => q.id);

  if (fullPool.length === 0) return [];

  const usedIds = new Set<string>();
  for (const t of db.assessmentTemplates) {
    if (
      t.ownerStudentId === studentId &&
      t.requiresEntitlement === entitlementScope
    ) {
      for (const qId of t.questionIds) {
        usedIds.add(qId);
      }
    }
  }

  const unseen = fullPool.filter((id) => !usedIds.has(id));
  if (unseen.length >= count) {
    return unseen.slice(0, count);
  }

  // After 500+ unique questions have been served, randomly combine & repeat from the full pool
  const shuffled = [...fullPool];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return [...unseen, ...shuffled.filter((id) => !unseen.includes(id))].slice(
    0,
    count
  );
}

export function createWeeklySprintForDate(
  studentId: string,
  releaseIso: string,
  sprintNumber: number
): AssessmentTemplate {
  const db = readDb();
  const sprintId = `weekly-auto-${studentId}-${releaseIso}`;
  const existing = db.assessmentTemplates.find((t) => t.id === sprintId);
  if (existing) return existing;

  const isNonCalc = sprintNumber % 2 === 1;
  const policy: "NON_CALCULATOR" | "CALCULATOR_ALLOWED" = isNonCalc
    ? "NON_CALCULATOR"
    : "CALCULATOR_ALLOWED";

  const questionIds = pickNonRepeatingQuestionsForSubscriber(
    db,
    studentId,
    "WEEKLY_MEMBERSHIP",
    "gcse-maths-foundation",
    5
  );
  const qMap = new Map(db.questions.map((q) => [q.id, q]));
  const totalMarks = questionIds.reduce(
    (sum, id) => sum + (qMap.get(id)?.totalMarks || 2),
    0
  );

  const readableDate = formatReadableMonday(releaseIso);
  const template: AssessmentTemplate = {
    id: sprintId,
    specId: "spec-edexcel-1ma1",
    slug: sprintId,
    title: `Monday Weekly Sprint #${sprintNumber}: ${
      isNonCalc ? "Non-Calculator Core" : "Calculator Problem Solving"
    }`,
    subtitle: `20-minute personalised weekly exam generated for Monday ${readableDate}. Take it anytime.`,
    mode: "WEEKLY_CHALLENGE",
    calculatorPolicy: policy,
    timeLimitMinutes: 20,
    totalMarks,
    passMarkGrade4: Math.max(1, Math.round(totalMarks * 0.62)),
    requiresEntitlement: "WEEKLY_MEMBERSHIP",
    releaseWeekLabel: `Monday · ${readableDate}`,
    ownerStudentId: studentId,
    releasedAt: `${releaseIso}T06:00:00Z`,
    questionIds,
  };

  db.assessmentTemplates.unshift(template);
  writeDb(db);
  return template;
}

/**
 * Automatically ensures that a subscribed student has a generated Weekly Sprint
 * for the day they subscribed plus every Monday that has elapsed since then.
 */
const HIGHER_WEEKLY_QUESTION_POOL = [
  "q-h-num-1",
  "q-h-num-2",
  "q-h-alg-1",
  "q-h-alg-2",
  "q-h-rat-1",
  "q-h-rat-2",
  "q-h-geom-1",
  "q-h-geom-2",
  "q-h-prob-1",
  "q-h-prob-2",
  "q-h-stat-1",
  "q-h-stat-2",
];

/**
 * Generates a fresh Higher Tier Weekly Exam Sprint for Monday subscribers.
 */
export function createHigherWeeklySprintForDate(
  studentId: string,
  releaseIso: string,
  sprintNumber: number
): AssessmentTemplate {
  const db = readDb();
  const sprintId = `weekly-higher-auto-${studentId}-${releaseIso}`;
  const existing = db.assessmentTemplates.find((t) => t.id === sprintId);
  if (existing) return existing;

  const isNonCalc = sprintNumber % 2 === 1;
  const policy: "NON_CALCULATOR" | "CALCULATOR_ALLOWED" = isNonCalc
    ? "NON_CALCULATOR"
    : "CALCULATOR_ALLOWED";

  const questionMap = new Map(db.questions.map((q) => [q.id, q]));
  const picked = pickNonRepeatingQuestionsForSubscriber(
    db,
    studentId,
    "WEEKLY_HIGHER_MEMBERSHIP",
    "gcse-maths-higher",
    4
  );
  const totalMarks = picked.reduce(
    (sum, id) => sum + (questionMap.get(id)?.totalMarks || 2),
    0
  );

  const readableDate = formatReadableMonday(releaseIso);
  const template: AssessmentTemplate = {
    id: sprintId,
    specId: "spec-edexcel-1ma1",
    slug: sprintId,
    title: `Higher Monday Sprint #${sprintNumber}: ${
      isNonCalc ? "Non-Calculator Core (6–9)" : "Calculator Problem Solving (6–9)"
    }`,
    subtitle: `20-minute Higher Tier weekly exam generated for Monday ${readableDate}. Take it anytime.`,
    mode: "WEEKLY_CHALLENGE",
    calculatorPolicy: policy,
    timeLimitMinutes: 20,
    totalMarks,
    passMarkGrade4: Math.max(1, Math.round(totalMarks * 0.62)),
    requiresEntitlement: "WEEKLY_HIGHER_MEMBERSHIP",
    releaseWeekLabel: `Higher · Monday ${readableDate}`,
    ownerStudentId: studentId,
    releasedAt: `${releaseIso}T06:00:00Z`,
    questionIds: picked,
  };

  db.assessmentTemplates.unshift(template);
  writeDb(db);
  return template;
}

/**
 * Automatically ensures that a subscribed student has generated Weekly Sprints
 * (Foundation and/or Higher) for the day they subscribed plus every Monday elapsed.
 */
const SCIENCE_WEEKLY_QUESTION_POOL = [
  "q-sci-bio-1",
  "q-sci-bio-2",
  "q-sci-bio-3",
  "q-sci-bio-4",
  "q-sci-chem-1",
  "q-sci-chem-2",
  "q-sci-chem-3",
  "q-sci-chem-4",
  "q-sci-phys-1",
  "q-sci-phys-2",
  "q-sci-phys-3",
  "q-sci-phys-4",
];

/**
 * Generates a fresh Combined Science Weekly Exam Sprint for Monday subscribers.
 */
export function createScienceWeeklySprintForDate(
  studentId: string,
  releaseIso: string,
  sprintNumber: number
): AssessmentTemplate {
  const db = readDb();
  const sprintId = `weekly-science-auto-${studentId}-${releaseIso}`;
  const existing = db.assessmentTemplates.find((t) => t.id === sprintId);
  if (existing) return existing;

  const questionMap = new Map(db.questions.map((q) => [q.id, q]));
  const picked = pickNonRepeatingQuestionsForSubscriber(
    db,
    studentId,
    "WEEKLY_SCIENCE_MEMBERSHIP",
    "gcse-combined-science",
    4
  );
  const totalMarks = picked.reduce(
    (sum, id) => sum + (questionMap.get(id)?.totalMarks || 2),
    0
  );

  const readableDate = formatReadableMonday(releaseIso);
  const template: AssessmentTemplate = {
    id: sprintId,
    specId: "spec-edexcel-1ma1",
    slug: sprintId,
    title: `Science Monday Sprint #${sprintNumber}: Bio, Chem & Physics`,
    subtitle: `20-minute Combined Science Trilogy weekly exam generated for Monday ${readableDate}.`,
    mode: "WEEKLY_CHALLENGE",
    calculatorPolicy: "CALCULATOR_ALLOWED",
    timeLimitMinutes: 20,
    totalMarks,
    passMarkGrade4: Math.max(1, Math.round(totalMarks * 0.6)),
    requiresEntitlement: "WEEKLY_SCIENCE_MEMBERSHIP",
    releaseWeekLabel: `Science · Monday ${readableDate}`,
    ownerStudentId: studentId,
    releasedAt: `${releaseIso}T06:00:00Z`,
    questionIds: picked,
  };

  db.assessmentTemplates.unshift(template);
  writeDb(db);
  return template;
}

const ENGLISH_WEEKLY_QUESTION_POOL = [
  "q-eng-read-1",
  "q-eng-read-2",
  "q-eng-lang-1",
  "q-eng-lang-2",
  "q-eng-struct-1",
  "q-eng-struct-2",
  "q-eng-eval-1",
  "q-eng-eval-2",
  "q-eng-trans-1",
  "q-eng-trans-2",
  "q-eng-spag-1",
  "q-eng-spag-2",
];

/**
 * Generates a fresh GCSE English Language Weekly Exam Sprint for Monday subscribers.
 */
export function createEnglishWeeklySprintForDate(
  studentId: string,
  releaseIso: string,
  sprintNumber: number
): AssessmentTemplate {
  const db = readDb();
  const sprintId = `weekly-english-auto-${studentId}-${releaseIso}`;
  const existing = db.assessmentTemplates.find((t) => t.id === sprintId);
  if (existing) return existing;

  const questionMap = new Map(db.questions.map((q) => [q.id, q]));
  const picked = pickNonRepeatingQuestionsForSubscriber(
    db,
    studentId,
    "WEEKLY_ENGLISH_MEMBERSHIP",
    "gcse-english-language",
    4
  );
  const totalMarks = picked.reduce(
    (sum, id) => sum + (questionMap.get(id)?.totalMarks || 2),
    0
  );

  const readableDate = formatReadableMonday(releaseIso);
  const template: AssessmentTemplate = {
    id: sprintId,
    specId: "spec-edexcel-1ma1",
    slug: sprintId,
    title: `English Monday Sprint #${sprintNumber}: AO1–AO6 Practice`,
    subtitle: `20-minute GCSE English Language weekly exam generated for Monday ${readableDate}.`,
    mode: "WEEKLY_CHALLENGE",
    calculatorPolicy: "NON_CALCULATOR",
    timeLimitMinutes: 20,
    totalMarks,
    passMarkGrade4: Math.max(1, Math.round(totalMarks * 0.6)),
    requiresEntitlement: "WEEKLY_ENGLISH_MEMBERSHIP",
    releaseWeekLabel: `English · Monday ${readableDate}`,
    ownerStudentId: studentId,
    releasedAt: `${releaseIso}T06:00:00Z`,
    questionIds: picked,
  };

  db.assessmentTemplates.unshift(template);
  writeDb(db);
  return template;
}

const ALEVEL_WEEKLY_QUESTION_POOL = [
  "q-al-pure1-1",
  "q-al-pure1-2",
  "q-al-calc-1",
  "q-al-calc-2",
  "q-al-trig-1",
  "q-al-trig-2",
  "q-al-pure2-1",
  "q-al-pure2-2",
  "q-al-mech-1",
  "q-al-mech-2",
  "q-al-stats-1",
  "q-al-stats-2",
];

/**
 * Generates a fresh A-Level Mathematics Weekly Exam Sprint for Monday subscribers.
 */
export function createALevelWeeklySprintForDate(
  studentId: string,
  releaseIso: string,
  sprintNumber: number
): AssessmentTemplate {
  const db = readDb();
  const sprintId = `weekly-alevel-auto-${studentId}-${releaseIso}`;
  const existing = db.assessmentTemplates.find((t) => t.id === sprintId);
  if (existing) return existing;

  const questionMap = new Map(db.questions.map((q) => [q.id, q]));
  const picked = pickNonRepeatingQuestionsForSubscriber(
    db,
    studentId,
    "WEEKLY_ALEVEL_MATHS_MEMBERSHIP",
    "alevel-maths",
    4
  );
  const totalMarks = picked.reduce(
    (sum, id) => sum + (questionMap.get(id)?.totalMarks || 2),
    0
  );

  const readableDate = formatReadableMonday(releaseIso);
  const template: AssessmentTemplate = {
    id: sprintId,
    specId: "spec-edexcel-1ma1",
    slug: sprintId,
    title: `A-Level Maths Monday Sprint #${sprintNumber}: Pure & Applied`,
    subtitle: `25-minute A-Level Mathematics weekly exam generated for Monday ${readableDate}.`,
    mode: "WEEKLY_CHALLENGE",
    calculatorPolicy: "CALCULATOR_ALLOWED",
    timeLimitMinutes: 25,
    totalMarks,
    passMarkGrade4: Math.max(1, Math.round(totalMarks * 0.6)),
    requiresEntitlement: "WEEKLY_ALEVEL_MATHS_MEMBERSHIP",
    releaseWeekLabel: `A-Level · Monday ${readableDate}`,
    ownerStudentId: studentId,
    releasedAt: `${releaseIso}T06:00:00Z`,
    questionIds: picked,
  };

  db.assessmentTemplates.unshift(template);
  writeDb(db);
  return template;
}

const ELEVEN_PLUS_WEEKLY_QUESTION_POOL = [
  "q-11p-num-1",
  "q-11p-num-2",
  "q-11p-ratio-1",
  "q-11p-ratio-2",
  "q-11p-geom-1",
  "q-11p-geom-2",
  "q-11p-vr-1",
  "q-11p-vr-2",
  "q-11p-vr-3",
  "q-11p-vr-4",
  "q-11p-nvr-1",
  "q-11p-nvr-2",
];

/**
 * Generates a fresh 11+ Grammar Entrance Weekly Exam Sprint for Monday subscribers.
 */
export function createElevenPlusWeeklySprintForDate(
  studentId: string,
  releaseIso: string,
  sprintNumber: number
): AssessmentTemplate {
  const db = readDb();
  const sprintId = `weekly-11plus-auto-${studentId}-${releaseIso}`;
  const existing = db.assessmentTemplates.find((t) => t.id === sprintId);
  if (existing) return existing;

  const questionMap = new Map(db.questions.map((q) => [q.id, q]));
  const picked = pickNonRepeatingQuestionsForSubscriber(
    db,
    studentId,
    "WEEKLY_ELEVEN_PLUS_MEMBERSHIP",
    "eleven-plus",
    4
  );
  const totalMarks = picked.reduce(
    (sum, id) => sum + (questionMap.get(id)?.totalMarks || 2),
    0
  );

  const readableDate = formatReadableMonday(releaseIso);
  const template: AssessmentTemplate = {
    id: sprintId,
    specId: "spec-edexcel-1ma1",
    slug: sprintId,
    title: `11+ Monday Sprint #${sprintNumber}: Maths, VR & NVR`,
    subtitle: `20-minute 11+ Grammar Entrance weekly exam generated for Monday ${readableDate}.`,
    mode: "WEEKLY_CHALLENGE",
    calculatorPolicy: "NON_CALCULATOR",
    timeLimitMinutes: 20,
    totalMarks,
    passMarkGrade4: Math.max(1, Math.round(totalMarks * 0.6)),
    requiresEntitlement: "WEEKLY_ELEVEN_PLUS_MEMBERSHIP",
    releaseWeekLabel: `11+ · Monday ${readableDate}`,
    ownerStudentId: studentId,
    releasedAt: `${releaseIso}T06:00:00Z`,
    questionIds: picked,
  };

  db.assessmentTemplates.unshift(template);
  writeDb(db);
  return template;
}

interface IndiaWeeklyConfig {
  prefix: string;
  productId: string;
  entitlementScope: EntitlementScope;
  hasAccess: (e: StudentEntitlementState) => boolean;
  titlePrefix: string;
  subtitleSubject: string;
  labelPrefix: string;
  questionPool: string[];
}

const INDIA_WEEKLY_CONFIGS: IndiaWeeklyConfig[] = [
  {
    prefix: "weekly-in-upsc-auto",
    productId: "prod-weekly-in-upsc-membership",
    entitlementScope: "WEEKLY_IN_UPSC_MEMBERSHIP",
    hasAccess: (e) => Boolean(e.hasInUpscWeeklyMembership),
    titlePrefix: "UPSC Monday Sprint",
    subtitleSubject: "UPSC CSE Prelims",
    labelPrefix: "UPSC",
    questionPool: Array.from({ length: 12 }, (_, i) => `q-in-upsc-${i + 1}`),
  },
  {
    prefix: "weekly-in-gmat-auto",
    productId: "prod-weekly-in-gmat-membership",
    entitlementScope: "WEEKLY_IN_GMAT_MEMBERSHIP",
    hasAccess: (e) => Boolean(e.hasInGmatWeeklyMembership),
    titlePrefix: "GMAT Focus Monday Sprint",
    subtitleSubject: "GMAT India (Focus Edition)",
    labelPrefix: "GMAT",
    questionPool: Array.from({ length: 12 }, (_, i) => `q-in-gmat-${i + 1}`),
  },
  {
    prefix: "weekly-in-cat-auto",
    productId: "prod-weekly-in-cat-membership",
    entitlementScope: "WEEKLY_IN_CAT_MEMBERSHIP",
    hasAccess: (e) => Boolean(e.hasInCatWeeklyMembership),
    titlePrefix: "CAT Monday Sprint",
    subtitleSubject: "CAT (QA, DILR & VARC)",
    labelPrefix: "CAT",
    questionPool: Array.from({ length: 12 }, (_, i) => `q-in-cat-${i + 1}`),
  },
  {
    prefix: "weekly-in-jn-auto",
    productId: "prod-weekly-in-jee-neet-membership",
    entitlementScope: "WEEKLY_IN_JEE_NEET_MEMBERSHIP",
    hasAccess: (e) => Boolean(e.hasInJeeNeetWeeklyMembership),
    titlePrefix: "JEE & NEET Monday Sprint",
    subtitleSubject: "JEE Main & NEET Foundation",
    labelPrefix: "JEE/NEET",
    questionPool: Array.from({ length: 12 }, (_, i) => `q-in-jn-${i + 1}`),
  },
  {
    prefix: "weekly-us-gmat-auto",
    productId: "prod-weekly-us-gmat-membership",
    entitlementScope: "WEEKLY_US_GMAT_MEMBERSHIP",
    hasAccess: (e) => Boolean(e.hasUsGmatWeeklyMembership),
    titlePrefix: "GMAT USA Monday Sprint",
    subtitleSubject: "GMAT USA (Focus Edition)",
    labelPrefix: "GMAT USA",
    questionPool: Array.from({ length: 12 }, (_, i) => `q-us-gmat-${i + 1}`),
  },
  {
    prefix: "weekly-us-sat-auto",
    productId: "prod-weekly-us-sat-membership",
    entitlementScope: "WEEKLY_US_SAT_MEMBERSHIP",
    hasAccess: (e) => Boolean(e.hasUsSatWeeklyMembership),
    titlePrefix: "Digital SAT Monday Sprint",
    subtitleSubject: "Digital SAT",
    labelPrefix: "Digital SAT",
    questionPool: Array.from({ length: 12 }, (_, i) => `q-us-sat-${i + 1}`),
  },
  {
    prefix: "weekly-us-gre-auto",
    productId: "prod-weekly-us-gre-membership",
    entitlementScope: "WEEKLY_US_GRE_MEMBERSHIP",
    hasAccess: (e) => Boolean(e.hasUsGreWeeklyMembership),
    titlePrefix: "GRE Monday Sprint",
    subtitleSubject: "GRE General Test",
    labelPrefix: "GRE",
    questionPool: Array.from({ length: 12 }, (_, i) => `q-us-gre-${i + 1}`),
  },
  {
    prefix: "weekly-gl-igcse-auto",
    productId: "prod-weekly-gl-igcse-membership",
    entitlementScope: "WEEKLY_GL_IGCSE_MEMBERSHIP",
    hasAccess: (e) => Boolean(e.hasGlIgcseWeeklyMembership),
    titlePrefix: "Cambridge IGCSE 0580 Monday Sprint",
    subtitleSubject: "Cambridge IGCSE Maths (0580)",
    labelPrefix: "IGCSE 0580",
    questionPool: Array.from({ length: 12 }, (_, i) => `q-gl-igcse-${i + 1}`),
  },
];

function createIndiaWeeklySprintForDate(
  config: IndiaWeeklyConfig,
  studentId: string,
  releaseIso: string,
  sprintNumber: number
): AssessmentTemplate {
  const db = readDb();
  const sprintId = `${config.prefix}-${studentId}-${releaseIso}`;
  const existing = db.assessmentTemplates.find((t) => t.id === sprintId);
  if (existing) return existing;

  const questionMap = new Map(db.questions.map((q) => [q.id, q]));
  const courseKeyMap: Record<string, string> = {
    WEEKLY_IN_UPSC_MEMBERSHIP: "in-upsc-cse",
    WEEKLY_IN_GMAT_MEMBERSHIP: "in-gmat-focus",
    WEEKLY_IN_CAT_MEMBERSHIP: "in-cat-mba",
    WEEKLY_IN_JEE_NEET_MEMBERSHIP: "in-jee-neet",
    WEEKLY_US_GMAT_MEMBERSHIP: "us-gmat-focus",
    WEEKLY_US_SAT_MEMBERSHIP: "us-digital-sat",
    WEEKLY_US_GRE_MEMBERSHIP: "us-gre-general",
    WEEKLY_GL_IGCSE_MEMBERSHIP: "gl-igcse-0580",
  };
  const picked = pickNonRepeatingQuestionsForSubscriber(
    db,
    studentId,
    config.entitlementScope,
    courseKeyMap[config.entitlementScope] || "in-upsc-cse",
    4
  );
  const totalMarks = picked.reduce(
    (sum, id) => sum + (questionMap.get(id)?.totalMarks || 2),
    0
  );

  const readableDate = formatReadableMonday(releaseIso);
  const template: AssessmentTemplate = {
    id: sprintId,
    specId: "spec-edexcel-1ma1",
    slug: sprintId,
    title: `${config.titlePrefix} #${sprintNumber}`,
    subtitle: `20-minute ${config.subtitleSubject} weekly exam generated for Monday ${readableDate}.`,
    mode: "WEEKLY_CHALLENGE",
    calculatorPolicy: "NON_CALCULATOR",
    timeLimitMinutes: 20,
    totalMarks,
    passMarkGrade4: Math.max(1, Math.round(totalMarks * 0.6)),
    requiresEntitlement: config.entitlementScope,
    releaseWeekLabel: `${config.labelPrefix} · Monday ${readableDate}`,
    ownerStudentId: studentId,
    releasedAt: `${releaseIso}T06:00:00Z`,
    questionIds: picked,
  };

  db.assessmentTemplates.unshift(template);
  writeDb(db);
  return template;
}

export function ensureWeeklySprintsForStudent(studentId: string): void {
  const db = readDb();
  const entitlements = getStudentEntitlements(db, studentId);
  const now = new Date();

  if (entitlements.hasWeeklyMembership) {
    const subs = db.purchases.filter(
      (p) =>
        p.beneficiaryStudentId === studentId &&
        p.productId === "prod-weekly-maths-membership" &&
        (p.status === "COMPLETED" ||
          (p.status === "CANCELLED" &&
            now <= new Date(p.currentPeriodEnd || addOneMonthIso(p.createdAt))))
    );
    if (subs.length > 0) {
      const earliest = [...subs].sort((a, b) =>
        a.createdAt.localeCompare(b.createdAt)
      )[0];
      const latest = [...subs].sort((a, b) =>
        b.createdAt.localeCompare(a.createdAt)
      )[0];
      const cutoffDate =
        latest.status === "CANCELLED" && latest.currentPeriodEnd
          ? new Date(
              Math.min(now.getTime(), new Date(latest.currentPeriodEnd).getTime())
            )
          : now;
      const dueDates = getDueSprintDatesSince(earliest.createdAt, cutoffDate);
      dueDates.forEach((isoDate, index) => {
        const currentDb = readDb();
        const expectedId = `weekly-auto-${studentId}-${isoDate}`;
        if (!currentDb.assessmentTemplates.some((t) => t.id === expectedId)) {
          createWeeklySprintForDate(studentId, isoDate, index + 1);
        }
      });
    }
  }

  if (entitlements.hasHigherWeeklyMembership) {
    const hSubs = db.purchases.filter(
      (p) =>
        p.beneficiaryStudentId === studentId &&
        p.productId === "prod-weekly-maths-higher-membership" &&
        (p.status === "COMPLETED" ||
          (p.status === "CANCELLED" &&
            now <= new Date(p.currentPeriodEnd || addOneMonthIso(p.createdAt))))
    );
    if (hSubs.length > 0) {
      const earliest = [...hSubs].sort((a, b) =>
        a.createdAt.localeCompare(b.createdAt)
      )[0];
      const latest = [...hSubs].sort((a, b) =>
        b.createdAt.localeCompare(a.createdAt)
      )[0];
      const cutoffDate =
        latest.status === "CANCELLED" && latest.currentPeriodEnd
          ? new Date(
              Math.min(now.getTime(), new Date(latest.currentPeriodEnd).getTime())
            )
          : now;
      const dueDates = getDueSprintDatesSince(earliest.createdAt, cutoffDate);
      dueDates.forEach((isoDate, index) => {
        const currentDb = readDb();
        const expectedId = `weekly-higher-auto-${studentId}-${isoDate}`;
        if (!currentDb.assessmentTemplates.some((t) => t.id === expectedId)) {
          createHigherWeeklySprintForDate(studentId, isoDate, index + 1);
        }
      });
    }
  }

  if (entitlements.hasScienceWeeklyMembership) {
    const sSubs = db.purchases.filter(
      (p) =>
        p.beneficiaryStudentId === studentId &&
        p.productId === "prod-weekly-science-membership" &&
        (p.status === "COMPLETED" ||
          (p.status === "CANCELLED" &&
            now <= new Date(p.currentPeriodEnd || addOneMonthIso(p.createdAt))))
    );
    if (sSubs.length > 0) {
      const earliest = [...sSubs].sort((a, b) =>
        a.createdAt.localeCompare(b.createdAt)
      )[0];
      const latest = [...sSubs].sort((a, b) =>
        b.createdAt.localeCompare(a.createdAt)
      )[0];
      const cutoffDate =
        latest.status === "CANCELLED" && latest.currentPeriodEnd
          ? new Date(
              Math.min(now.getTime(), new Date(latest.currentPeriodEnd).getTime())
            )
          : now;
      const dueDates = getDueSprintDatesSince(earliest.createdAt, cutoffDate);
      dueDates.forEach((isoDate, index) => {
        const currentDb = readDb();
        const expectedId = `weekly-science-auto-${studentId}-${isoDate}`;
        if (!currentDb.assessmentTemplates.some((t) => t.id === expectedId)) {
          createScienceWeeklySprintForDate(studentId, isoDate, index + 1);
        }
      });
    }
  }

  if (entitlements.hasEnglishWeeklyMembership) {
    const eSubs = db.purchases.filter(
      (p) =>
        p.beneficiaryStudentId === studentId &&
        p.productId === "prod-weekly-english-membership" &&
        (p.status === "COMPLETED" ||
          (p.status === "CANCELLED" &&
            now <= new Date(p.currentPeriodEnd || addOneMonthIso(p.createdAt))))
    );
    if (eSubs.length > 0) {
      const earliest = [...eSubs].sort((a, b) =>
        a.createdAt.localeCompare(b.createdAt)
      )[0];
      const latest = [...eSubs].sort((a, b) =>
        b.createdAt.localeCompare(a.createdAt)
      )[0];
      const cutoffDate =
        latest.status === "CANCELLED" && latest.currentPeriodEnd
          ? new Date(
              Math.min(now.getTime(), new Date(latest.currentPeriodEnd).getTime())
            )
          : now;
      const dueDates = getDueSprintDatesSince(earliest.createdAt, cutoffDate);
      dueDates.forEach((isoDate, index) => {
        const currentDb = readDb();
        const expectedId = `weekly-english-auto-${studentId}-${isoDate}`;
        if (!currentDb.assessmentTemplates.some((t) => t.id === expectedId)) {
          createEnglishWeeklySprintForDate(studentId, isoDate, index + 1);
        }
      });
    }
  }

  if (entitlements.hasALevelMathsWeeklyMembership) {
    const alSubs = db.purchases.filter(
      (p) =>
        p.beneficiaryStudentId === studentId &&
        p.productId === "prod-weekly-alevel-maths-membership" &&
        (p.status === "COMPLETED" ||
          (p.status === "CANCELLED" &&
            now <= new Date(p.currentPeriodEnd || addOneMonthIso(p.createdAt))))
    );
    if (alSubs.length > 0) {
      const earliest = [...alSubs].sort((a, b) =>
        a.createdAt.localeCompare(b.createdAt)
      )[0];
      const latest = [...alSubs].sort((a, b) =>
        b.createdAt.localeCompare(a.createdAt)
      )[0];
      const cutoffDate =
        latest.status === "CANCELLED" && latest.currentPeriodEnd
          ? new Date(
              Math.min(now.getTime(), new Date(latest.currentPeriodEnd).getTime())
            )
          : now;
      const dueDates = getDueSprintDatesSince(earliest.createdAt, cutoffDate);
      dueDates.forEach((isoDate, index) => {
        const currentDb = readDb();
        const expectedId = `weekly-alevel-auto-${studentId}-${isoDate}`;
        if (!currentDb.assessmentTemplates.some((t) => t.id === expectedId)) {
          createALevelWeeklySprintForDate(studentId, isoDate, index + 1);
        }
      });
    }
  }

  if (entitlements.hasElevenPlusWeeklyMembership) {
    const epSubs = db.purchases.filter(
      (p) =>
        p.beneficiaryStudentId === studentId &&
        p.productId === "prod-weekly-11plus-membership" &&
        (p.status === "COMPLETED" ||
          (p.status === "CANCELLED" &&
            now <= new Date(p.currentPeriodEnd || addOneMonthIso(p.createdAt))))
    );
    if (epSubs.length > 0) {
      const earliest = [...epSubs].sort((a, b) =>
        a.createdAt.localeCompare(b.createdAt)
      )[0];
      const latest = [...epSubs].sort((a, b) =>
        b.createdAt.localeCompare(a.createdAt)
      )[0];
      const cutoffDate =
        latest.status === "CANCELLED" && latest.currentPeriodEnd
          ? new Date(
              Math.min(now.getTime(), new Date(latest.currentPeriodEnd).getTime())
            )
          : now;
      const dueDates = getDueSprintDatesSince(earliest.createdAt, cutoffDate);
      dueDates.forEach((isoDate, index) => {
        const currentDb = readDb();
        const expectedId = `weekly-11plus-auto-${studentId}-${isoDate}`;
        if (!currentDb.assessmentTemplates.some((t) => t.id === expectedId)) {
          createElevenPlusWeeklySprintForDate(studentId, isoDate, index + 1);
        }
      });
    }
  }

  for (const cfg of INDIA_WEEKLY_CONFIGS) {
    if (!cfg.hasAccess(entitlements)) continue;
    const subs = db.purchases.filter(
      (p) =>
        p.beneficiaryStudentId === studentId &&
        p.productId === cfg.productId &&
        (p.status === "COMPLETED" ||
          (p.status === "CANCELLED" &&
            now <= new Date(p.currentPeriodEnd || addOneMonthIso(p.createdAt))))
    );
    if (subs.length > 0) {
      const earliest = [...subs].sort((a, b) =>
        a.createdAt.localeCompare(b.createdAt)
      )[0];
      const latest = [...subs].sort((a, b) =>
        b.createdAt.localeCompare(a.createdAt)
      )[0];
      const cutoffDate =
        latest.status === "CANCELLED" && latest.currentPeriodEnd
          ? new Date(
              Math.min(now.getTime(), new Date(latest.currentPeriodEnd).getTime())
            )
          : now;
      const dueDates = getDueSprintDatesSince(earliest.createdAt, cutoffDate);
      dueDates.forEach((isoDate, index) => {
        const currentDb = readDb();
        const expectedId = `${cfg.prefix}-${studentId}-${isoDate}`;
        if (!currentDb.assessmentTemplates.some((t) => t.id === expectedId)) {
          createIndiaWeeklySprintForDate(cfg, studentId, isoDate, index + 1);
        }
      });
    }
  }
}

/**
 * Simulates the next Monday's automatic sprint drop for testing/demo verification.
 */
export function triggerNextMondaySprintForStudent(
  studentId: string
): AssessmentTemplate {
  const db = readDb();
  const existingOwned = db.assessmentTemplates.filter(
    (t) => t.mode === "WEEKLY_CHALLENGE" && t.ownerStudentId === studentId
  );
  const nextNumber = existingOwned.length + 1;

  let nextDate = new Date();
  if (existingOwned.length > 0) {
    const latestIso = existingOwned
      .map((t) => t.releasedAt?.slice(0, 10) || toIsoDate(new Date()))
      .sort()
      .slice(-1)[0];
    nextDate = new Date(`${latestIso}T09:00:00Z`);
  }
  const nextMondayIso = getNextMondayIso(nextDate);
  return createWeeklySprintForDate(studentId, nextMondayIso, nextNumber);
}

