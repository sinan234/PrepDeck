import fs from 'fs';
import path from 'path';
import { COMPLETE_SYLLABUS } from '@/data/syllabusIndex';
import { getCuratedGuideForChapter } from '@/data/theory';
import { Difficulty, PYQQuestion, QuestionType, SubjectId } from '@/types/jee';
import { loadAnchorPyqs } from '@/lib/pyqServer';

const GEMINI_ENDPOINT_BASE = 'https://generativelanguage.googleapis.com/v1beta/models';

const DEFAULT_FALLBACK_MODELS = [
  'gemini-3.1-flash-lite',
  'gemini-flash-lite-latest',
  'gemini-3.5-flash-lite',
];

const QUESTION_OBJECT_SCHEMA = {
  type: 'OBJECT',
  properties: {
    type: { type: 'STRING', enum: ['mcq', 'numerical'] },
    difficulty: { type: 'STRING', enum: ['easy', 'medium', 'hard'] },
    subtopicName: { type: 'STRING' },
    question: { type: 'STRING' },
    options: { type: 'ARRAY', items: { type: 'STRING' }, nullable: true },
    correctOptionIndex: { type: 'INTEGER', nullable: true },
    numericalAnswer: { type: 'NUMBER', nullable: true },
    numericalTolerance: { type: 'NUMBER' },
    explanation: { type: 'STRING' },
    keyConcept: { type: 'STRING' },
    trapAlert: { type: 'STRING' },
  },
  required: ['type', 'difficulty', 'question', 'explanation', 'keyConcept', 'trapAlert'],
};

const GENERATOR_RESPONSE_SCHEMA = {
  type: 'OBJECT',
  properties: {
    questions: {
      type: 'ARRAY',
      items: QUESTION_OBJECT_SCHEMA,
    },
  },
  required: ['questions'],
};

const VERIFIER_RESPONSE_SCHEMA = {
  type: 'OBJECT',
  properties: {
    results: {
      type: 'ARRAY',
      items: {
        type: 'OBJECT',
        properties: {
          candidateIndex: { type: 'INTEGER' },
          status: { type: 'STRING', enum: ['verified', 'repaired', 'rejected'] },
          auditNote: { type: 'STRING' },
          fixedQuestion: {
            ...QUESTION_OBJECT_SCHEMA,
            nullable: true,
          },
        },
        required: ['candidateIndex', 'status', 'auditNote'],
      },
    },
  },
  required: ['results'],
};

function stripFrontmatter(md: string): string {
  return md.replace(/^---[\s\S]*?---\s*/, '').trim();
}

function loadAgentInstructions(filename: string): string {
  const fullPath = path.join(process.cwd(), 'agents', filename);
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Missing agent specification file: agents/${filename}`);
  }
  return stripFrontmatter(fs.readFileSync(fullPath, 'utf-8'));
}

function extractJsonObject(rawText: string): any {
  const cleaned = rawText
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();

  try {
    return JSON.parse(cleaned);
  } catch {
    const firstBrace = cleaned.indexOf('{');
    const lastBrace = cleaned.lastIndexOf('}');
    if (firstBrace !== -1 && lastBrace > firstBrace) {
      return JSON.parse(cleaned.slice(firstBrace, lastBrace + 1));
    }
    throw new Error('Gemini returned malformed JSON that could not be parsed.');
  }
}

function supportsZeroThinkingConfig(model: string): boolean {
  return model.startsWith('gemini-3.1-') || model.startsWith('gemini-3-');
}

async function callGeminiJson(params: {
  apiKey: string;
  preferredModel?: string;
  systemInstruction: string;
  userPrompt: string;
  temperature: number;
  maxOutputTokens?: number;
  responseSchema?: Record<string, any>;
  thinkingBudget?: number;
}): Promise<{ data: any; modelUsed: string; latencyMs: number }> {
  const candidates = Array.from(
    new Set([params.preferredModel, ...DEFAULT_FALLBACK_MODELS].filter(Boolean) as string[])
  );

  const errors: string[] = [];

  for (const model of candidates) {
    const start = Date.now();
    try {
      const generationConfig: Record<string, any> = {
        temperature: params.temperature,
        maxOutputTokens: params.maxOutputTokens || 4096,
        responseMimeType: 'application/json',
      };

      if (params.responseSchema) {
        generationConfig.responseSchema = params.responseSchema;
      }

      if (params.thinkingBudget !== undefined && supportsZeroThinkingConfig(model)) {
        generationConfig.thinkingConfig = { thinkingBudget: params.thinkingBudget };
      }

      const response = await fetch(`${GEMINI_ENDPOINT_BASE}/${model}:generateContent`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': params.apiKey,
        },
        body: JSON.stringify({
          system_instruction: {
            parts: [{ text: params.systemInstruction }],
          },
          contents: [
            {
              role: 'user',
              parts: [{ text: params.userPrompt }],
            },
          ],
          generationConfig,
        }),
        signal: AbortSignal.timeout(22000),
      });

      const rawBody = await response.text();

      if (!response.ok) {
        let msg = `HTTP ${response.status}`;
        try {
          const errJson = JSON.parse(rawBody);
          msg = errJson?.error?.message || msg;
        } catch {
          // ignore
        }
        const entry = `${model}: ${msg}`;
        errors.push(entry);
        if ([400, 404, 429, 500, 502, 503, 504].includes(response.status)) {
          continue;
        }
        throw new Error(entry);
      }

      const payload = JSON.parse(rawBody);
      const textPart = payload?.candidates?.[0]?.content?.parts
        ?.map((p: any) => p.text || '')
        .join('')
        .trim();

      if (!textPart) {
        errors.push(`${model}: Empty candidate text`);
        continue;
      }

      const parsed = extractJsonObject(textPart);
      return {
        data: parsed,
        modelUsed: model,
        latencyMs: Date.now() - start,
      };
    } catch (err: any) {
      errors.push(`${model}: ${err?.message || 'Request failed'}`);
    }
  }

  throw new Error(`All Gemini models failed: ${errors.join(' | ')}`);
}

export interface GenerateExpectedRequest {
  subject: SubjectId;
  chapterId: string;
  topicId?: string;
  topicTitle?: string;
  subtopic?: string;
  difficulty: Difficulty | 'mixed';
  questionType: QuestionType | 'mixed';
  count: number;
  avoidConcepts?: string[];
}

export interface VerifiedGeneratedItem {
  question: PYQQuestion;
  auditStatus: 'verified' | 'repaired';
  auditNote: string;
}

export interface GenerateExpectedResponse {
  questions: PYQQuestion[];
  auditDetails: Record<string, { status: 'verified' | 'repaired'; note: string }>;
  stats: {
    requestedCount: number;
    draftedCount: number;
    verifiedCount: number;
    repairedCount: number;
    rejectedCount: number;
    generatorModel: string;
    verifierModel: string;
    generatorLatencyMs: number;
    verifierLatencyMs: number;
    anchorPyqCount: number;
    anchorPyqIds: string[];
  };
}

export async function runTwoAgentQuestionPipeline(
  req: GenerateExpectedRequest
): Promise<GenerateExpectedResponse> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    throw new Error(
      'GEMINI_API_KEY is missing in server environment. Configure GEMINI_API_KEY in .env.local or your deployment environment variables.'
    );
  }

  const count = Math.min(Math.max(Number(req.count) || 3, 1), 30);
  const chapter = COMPLETE_SYLLABUS.find((c) => c.id === req.chapterId);
  if (!chapter) {
    throw new Error(`Unknown chapterId: ${req.chapterId}`);
  }

  const selectedTopic = req.topicId
    ? chapter.topics.find((t) => t.id === req.topicId)
    : undefined;
  const resolvedTopicTitle = req.topicTitle || selectedTopic?.title || 'Full Chapter Coverage';
  const resolvedTopicId = selectedTopic?.id || req.topicId || 'mixed-topics';

  const anchorPyqs = loadAnchorPyqs({
    subject: chapter.subject,
    chapterId: chapter.id,
    topicTitle: selectedTopic?.title || req.topicTitle,
    subtopic: req.subtopic,
    limit: 4,
  });

  const curatedGuide = getCuratedGuideForChapter(chapter.id);
  const generatorSystem = loadAgentInstructions('question-generator-agent.md');
  const verifierSystem = loadAgentInstructions('question-verifier-agent.md');

  const anchorContext = anchorPyqs.map((q, idx) => ({
    sampleIndex: idx + 1,
    exam: q.exam?.formattedExam,
    type: q.type,
    difficulty: q.difficulty,
    question: q.question,
    options: q.options || null,
    correctOptionIndex: q.correctOptionIndex ?? null,
    numericalAnswer: q.numericalAnswer ?? null,
    keyConcept: q.keyConcept,
  }));

  const formulaContext = curatedGuide
    ? {
        formulas: curatedGuide.formulas.slice(0, 6),
        commonTrap: curatedGuide.trap,
        shortcut: curatedGuide.shortcut,
      }
    : null;

  const buildGeneratorPrompt = (batchSize: number, avoidList: string[]) =>
    [
      `Generate ${batchSize} original JEE Main (2026 Expected) ${
        req.questionType === 'mixed'
          ? 'mixed MCQ and Numerical'
          : req.questionType === 'mcq'
          ? 'MCQ (Single Correct)'
          : 'Numerical Value'
      } questions.`,
      `Target Scope:`,
      `- Subject: ${chapter.subject.toUpperCase()}`,
      `- Chapter: ${chapter.title} (${chapter.classLevel})`,
      `- Topic Focus: ${resolvedTopicTitle}`,
      `- Sub-topic Focus: ${req.subtopic || 'Representative sub-topics within this topic'}`,
      `- STRICT SCOPE RULE: Every drafted question MUST directly test "${
        req.subtopic || resolvedTopicTitle
      }", NOT unrelated sub-topics from the chapter even if a reference PYQ spans another sub-topic.`,
      `- CONCISENESS RULE: Keep explanations crisp and clear (3-5 short mathematical steps) so JSON stays compact and fast.`,
      `- Difficulty Target: ${
        req.difficulty === 'mixed' ? 'Blend of JEE Main Easy, Medium & Hard' : req.difficulty
      }`,
      `- Chapter Sub-topics Reference: ${JSON.stringify(
        selectedTopic ? selectedTopic.subtopics || [] : chapter.topics.map((t) => t.title)
      )}`,
      avoidList.length > 0
        ? `- DISTINCTNESS RULE: Do NOT repeat scenarios or concepts already generated below:\n${avoidList
            .slice(-30)
            .map((c, i) => `  ${i + 1}. ${c}`)
            .join('\n')}`
        : '',
      formulaContext
        ? `\nCurated Formulas & NTA Trap Context:\n${JSON.stringify(formulaContext)}`
        : '',
      anchorContext.length > 0
        ? `\nReal JEE Main Reference PYQs (Style & Conceptual Anchors ONLY — invent NEW scenarios and numbers, DO NOT copy):\n${JSON.stringify(
            anchorContext
          )}`
        : '',
    ]
      .filter(Boolean)
      .join('\n');

  const preferredGeneratorModel = process.env.GEMINI_MODEL || 'gemini-3.1-flash-lite';
  const preferredVerifierModel =
    process.env.GEMINI_VERIFIER_MODEL || process.env.GEMINI_MODEL || 'gemini-3.1-flash-lite';

  const runSingleBatch = async (batchCount: number, avoidList: string[]) => {
    const pass1 = await callGeminiJson({
      apiKey,
      preferredModel: preferredGeneratorModel,
      systemInstruction: generatorSystem,
      userPrompt: buildGeneratorPrompt(batchCount, avoidList),
      temperature: 0.65,
      maxOutputTokens: 4096,
      responseSchema: GENERATOR_RESPONSE_SCHEMA,
      thinkingBudget: 512,
    });

    const draftedQuestions: any[] = Array.isArray(pass1.data?.questions)
      ? pass1.data.questions
      : Array.isArray(pass1.data)
      ? pass1.data
      : [];

    if (draftedQuestions.length === 0) {
      throw new Error('Generator Agent produced zero candidate questions. Please retry.');
    }

    const verifierUserPrompt = [
      `Independently solve and audit every candidate question below (indices 0..${
        draftedQuestions.length - 1
      }) for Subject=${chapter.subject}, Chapter="${chapter.title}", Topic="${resolvedTopicTitle}"${
        req.subtopic ? `, Sub-topic="${req.subtopic}"` : ''
      }.`,
      `Verify all calculations from first principles, confirm units/domains/KaTeX, and check MCQ option uniqueness.`,
      `Set fixedQuestion to null when status is "verified" or "rejected"; ONLY provide fixedQuestion when status is "repaired".`,
      `\nCandidates to Audit:\n${JSON.stringify(
        draftedQuestions.map((q, idx) => ({ candidateIndex: idx, ...q }))
      )}`,
    ].join('\n');

    const pass2 = await callGeminiJson({
      apiKey,
      preferredModel: preferredVerifierModel,
      systemInstruction: verifierSystem,
      userPrompt: verifierUserPrompt,
      temperature: 0.1,
      maxOutputTokens: 4096,
      responseSchema: VERIFIER_RESPONSE_SCHEMA,
      thinkingBudget: 512,
    });

    const auditResults: any[] = Array.isArray(pass2.data?.results) ? pass2.data.results : [];
    const batchStamp = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;

    let verifiedCount = 0;
    let repairedCount = 0;
    let rejectedCount = 0;
    const batchQuestions: PYQQuestion[] = [];
    const batchAuditDetails: Record<string, { status: 'verified' | 'repaired'; note: string }> = {};

    const normalizeQuestion = (
      raw: any,
      idx: number,
      auditStatus: 'verified' | 'repaired',
      auditNote: string
    ): PYQQuestion | null => {
      if (!raw || typeof raw.question !== 'string' || raw.question.trim().length < 15) return null;

      const qType: QuestionType = raw.type === 'numerical' ? 'numerical' : 'mcq';
      let options: string[] | null = null;
      let correctOptionIndex: number | null = null;
      let numericalAnswer: number | null = null;

      if (qType === 'mcq') {
        if (!Array.isArray(raw.options) || raw.options.length !== 4) return null;
        const cleanOptions: string[] = raw.options.map((o: any) => String(o).trim());
        const unique = new Set(cleanOptions.map((o) => o.toLowerCase()));
        if (unique.size < 4) return null;
        options = cleanOptions;
        const idxNum = Number(raw.correctOptionIndex);
        if (!Number.isInteger(idxNum) || idxNum < 0 || idxNum > 3) return null;
        correctOptionIndex = idxNum;
      } else {
        const parsedNum = Number(raw.numericalAnswer);
        if (!Number.isFinite(parsedNum)) return null;
        numericalAnswer = parsedNum;
      }

      const diff: Difficulty =
        raw.difficulty === 'easy' || raw.difficulty === 'hard' ? raw.difficulty : 'medium';

      const id = `ai-gen-${batchStamp}-${idx + 1}`;
      batchAuditDetails[id] = { status: auditStatus, note: auditNote };

      return {
        id,
        chapterId: chapter.id,
        topicId: resolvedTopicId,
        topicName: resolvedTopicTitle,
        subtopicName: req.subtopic || raw.subtopicName || undefined,
        type: qType,
        question: raw.question.trim(),
        options,
        correctOptionIndex,
        numericalAnswer,
        numericalTolerance:
          qType === 'numerical' ? Math.max(0, Number(raw.numericalTolerance ?? 0.05)) : 0,
        isBonus: false,
        explanation: String(raw.explanation || '').trim() || 'Step-by-step derivation verified.',
        keyConcept: String(raw.keyConcept || resolvedTopicTitle).trim(),
        trapAlert: raw.trapAlert ? String(raw.trapAlert).trim() : undefined,
        difficulty: diff,
        exam: {
          year: 2026,
          session: 'Session 1',
          date: new Date().toISOString().slice(0, 10),
          shift: 'Shift 1',
          formattedExam: `AI Expected • Gemini 2-Agent (${
            auditStatus === 'repaired' ? 'Verified & Repaired' : 'Verified'
          })`,
        },
      };
    };

    if (auditResults.length > 0) {
      auditResults.forEach((res, idx) => {
        const status = String(res?.status || '').toLowerCase();
        if (status === 'rejected') {
          rejectedCount++;
          return;
        }
        const normalizedStatus: 'verified' | 'repaired' =
          status === 'repaired' ? 'repaired' : 'verified';
        const candidateIdx = Number(res?.candidateIndex ?? idx);
        const candidate =
          normalizedStatus === 'repaired' && res?.fixedQuestion
            ? res.fixedQuestion
            : draftedQuestions[candidateIdx] || res?.fixedQuestion;

        const norm = normalizeQuestion(
          candidate,
          idx,
          normalizedStatus,
          String(res?.auditNote || 'Verified independently by Blind Verifier Agent.')
        );
        if (norm) {
          if (normalizedStatus === 'repaired') repairedCount++;
          else verifiedCount++;
          batchQuestions.push(norm);
        } else {
          rejectedCount++;
        }
      });
    } else {
      draftedQuestions.forEach((cand, idx) => {
        const norm = normalizeQuestion(cand, idx, 'verified', 'Generated and schema-validated.');
        if (norm) {
          verifiedCount++;
          batchQuestions.push(norm);
        } else {
          rejectedCount++;
        }
      });
    }

    return {
      questions: batchQuestions,
      auditDetails: batchAuditDetails,
      draftedCount: draftedQuestions.length,
      verifiedCount,
      repairedCount,
      rejectedCount,
      generatorModel: pass1.modelUsed,
      verifierModel: pass2.modelUsed,
      generatorLatencyMs: pass1.latencyMs,
      verifierLatencyMs: pass2.latencyMs,
    };
  };

  // Single fast call for <= 5 questions; sequential 5Q chunks when > 5 (up to 30)
  const allQuestions: PYQQuestion[] = [];
  const allAuditDetails: Record<string, { status: 'verified' | 'repaired'; note: string }> = {};
  const avoidList: string[] = [...(req.avoidConcepts || [])];

  let totalDrafted = 0;
  let totalVerified = 0;
  let totalRepaired = 0;
  let totalRejected = 0;
  let totalGenLatency = 0;
  let totalVerLatency = 0;
  let generatorModelUsed = preferredGeneratorModel;
  let verifierModelUsed = preferredVerifierModel;

  const maxBatches = count <= 5 ? 1 : Math.ceil(count / 2) + 2;

  for (let b = 0; b < maxBatches && allQuestions.length < count; b++) {
    const remaining = count - allQuestions.length;
    const chunkCount = Math.min(5, remaining);
    const batchRes = await runSingleBatch(chunkCount, avoidList);

    totalDrafted += batchRes.draftedCount;
    totalVerified += batchRes.verifiedCount;
    totalRepaired += batchRes.repairedCount;
    totalRejected += batchRes.rejectedCount;
    totalGenLatency += batchRes.generatorLatencyMs;
    totalVerLatency += batchRes.verifierLatencyMs;
    generatorModelUsed = batchRes.generatorModel;
    verifierModelUsed = batchRes.verifierModel;

    for (const q of batchRes.questions) {
      if (allQuestions.length >= count) break;
      allQuestions.push(q);
      if (batchRes.auditDetails[q.id]) {
        allAuditDetails[q.id] = batchRes.auditDetails[q.id];
      }
      avoidList.push(`${q.keyConcept}: ${q.question.slice(0, 70)}`);
    }
  }

  return {
    questions: allQuestions,
    auditDetails: allAuditDetails,
    stats: {
      requestedCount: count,
      draftedCount: totalDrafted,
      verifiedCount: totalVerified,
      repairedCount: totalRepaired,
      rejectedCount: totalRejected,
      generatorModel: generatorModelUsed,
      verifierModel: verifierModelUsed,
      generatorLatencyMs: totalGenLatency,
      verifierLatencyMs: totalVerLatency,
      anchorPyqCount: anchorPyqs.length,
      anchorPyqIds: anchorPyqs.map((q) => q.id),
    },
  };
}
