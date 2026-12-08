import fs from 'fs';
import path from 'path';
import { COMPLETE_SYLLABUS } from '@/data/syllabusIndex';
import { Difficulty, PYQQuestion, QuestionType, SubjectId, SyllabusChapterItem } from '@/types/jee';

const BASE_PYQ_DIR = path.join(process.cwd(), 'public', 'data', 'pyqs');

const STOP_WORDS = new Set([
  'the',
  'and',
  'for',
  'with',
  'from',
  'into',
  'its',
  'their',
  'are',
  'was',
  'that',
  'this',
  'applications',
  'application',
  'laws',
  'law',
  'basic',
  'concepts',
  'concept',
  'introduction',
  'types',
  'method',
  'methods',
  'properties',
  'general',
]);

export function resolvePyqFileForSlug(subject: string, rawSlug: string): string | null {
  let cleanSlug = rawSlug.toLowerCase().trim();
  cleanSlug = cleanSlug
    .replace('physics-class11-', '')
    .replace('physics-class12-', '')
    .replace('chem-class11-', '')
    .replace('chem-class12-', '')
    .replace('math-class11-', '')
    .replace('math-class12-', '')
    .replace(/^ch\d+-/, '');

  const primaryPath = path.join(BASE_PYQ_DIR, subject, `${cleanSlug}.json`);
  if (fs.existsSync(primaryPath)) return primaryPath;

  for (const sub of ['physics', 'chemistry', 'mathematics']) {
    const altPath = path.join(BASE_PYQ_DIR, sub, `${cleanSlug}.json`);
    if (fs.existsSync(altPath)) return altPath;
  }

  for (const sub of ['physics', 'chemistry', 'mathematics']) {
    const dirPath = path.join(BASE_PYQ_DIR, sub);
    if (fs.existsSync(dirPath)) {
      const files = fs.readdirSync(dirPath);
      const match = files.find(
        (f) => f.replace('.json', '') === cleanSlug || f.includes(cleanSlug) || cleanSlug.includes(f.replace('.json', ''))
      );
      if (match) return path.join(dirPath, match);
    }
  }

  return null;
}

export function loadPyqsForChapterItem(chapter: SyllabusChapterItem): PYQQuestion[] {
  const seenIds = new Set<string>();
  const resolvedFiles = new Set<string>();
  const questions: PYQQuestion[] = [];

  for (const slug of chapter.pyqSlugs || []) {
    const filePath = resolvePyqFileForSlug(chapter.subject, slug);
    if (filePath && !resolvedFiles.has(filePath)) {
      resolvedFiles.add(filePath);
      try {
        const parsed = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
        if (Array.isArray(parsed)) {
          for (const q of parsed) {
            if (q && q.id && !seenIds.has(q.id)) {
              seenIds.add(q.id);
              questions.push({
                ...q,
                chapterId: q.chapterId || chapter.id,
              });
            }
          }
        }
      } catch {
        // Ignore malformed individual file rather than breaking request
      }
    }
  }

  return questions;
}

export function loadPyqsForSelection(subject: SubjectId, chapterId?: string): PYQQuestion[] {
  if (chapterId && chapterId !== 'all') {
    const chapter = COMPLETE_SYLLABUS.find((c) => c.id === chapterId);
    if (!chapter) return [];
    return loadPyqsForChapterItem(chapter);
  }

  const subjectChapters = COMPLETE_SYLLABUS.filter((c) => c.subject === subject);
  const seenIds = new Set<string>();
  const all: PYQQuestion[] = [];
  for (const ch of subjectChapters) {
    for (const q of loadPyqsForChapterItem(ch)) {
      if (!seenIds.has(q.id)) {
        seenIds.add(q.id);
        all.push(q);
      }
    }
  }
  return all;
}

function extractKeywords(text?: string): string[] {
  if (!text) return [];
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/\s+/)
    .map((w) => w.trim())
    .filter((w) => w.length >= 3 && !STOP_WORDS.has(w));
}

function scoreTopicSubtopicMatch(q: PYQQuestion, topicTitle?: string, subtopic?: string): number {
  const subKw = extractKeywords(subtopic);
  const topKw = extractKeywords(topicTitle);
  if (subKw.length === 0 && topKw.length === 0) return 1;

  const metaHaystack = `${q.topicId || ''} ${q.topicName || ''} ${q.subtopicName || ''} ${q.keyConcept || ''}`.toLowerCase();
  const bodyHaystack = `${metaHaystack} ${q.question || ''} ${q.explanation || ''}`.toLowerCase();

  let score = 0;
  for (const kw of subKw) {
    if (metaHaystack.includes(kw)) score += 4;
    else if (bodyHaystack.includes(kw)) score += 2;
  }
  for (const kw of topKw) {
    if (metaHaystack.includes(kw)) score += 3;
    else if (bodyHaystack.includes(kw)) score += 1;
  }
  return score;
}

function shuffleInPlace<T>(arr: T[]): T[] {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export interface RandomPyqParams {
  subject: SubjectId;
  chapterId?: string;
  topicTitle?: string;
  subtopic?: string;
  difficulty?: Difficulty | 'all';
  questionType?: QuestionType | 'all';
  yearPool?: 'latest' | 'recent' | 'all';
  count?: number;
  excludeIds?: string[];
  onlyIds?: string[];
}

export interface RandomPyqResult {
  questions: PYQQuestion[];
  totalMatchedPool: number;
  usedFallbackToChapterPool: boolean;
}

export function sampleRandomPyqs(params: RandomPyqParams): RandomPyqResult {
  const count = Math.min(Math.max(params.count || 5, 1), 30);
  let pool = loadPyqsForSelection(params.subject, params.chapterId);

  // Exclude bonus questions without valid keys
  pool = pool.filter((q) => {
    if (q.isBonus) return false;
    if (q.type === 'mcq') return q.correctOptionIndex !== null && q.correctOptionIndex !== undefined;
    return true;
  });

  if (params.yearPool === 'latest') {
    pool = pool.filter((q) => (q.exam?.year || 0) >= 2024);
  } else if (params.yearPool === 'recent') {
    pool = pool.filter((q) => (q.exam?.year || 0) >= 2022);
  }

  if (params.difficulty && params.difficulty !== 'all') {
    pool = pool.filter((q) => q.difficulty === params.difficulty);
  }

  if (params.questionType && params.questionType !== 'all') {
    pool = pool.filter((q) => q.type === params.questionType);
  }

  if (params.onlyIds && params.onlyIds.length > 0) {
    const allow = new Set(params.onlyIds);
    pool = pool.filter((q) => allow.has(q.id));
  }

  if (params.excludeIds && params.excludeIds.length > 0) {
    const block = new Set(params.excludeIds);
    pool = pool.filter((q) => !block.has(q.id));
  }

  if (!params.topicTitle && !params.subtopic) {
    const shuffled = shuffleInPlace([...pool]);
    return {
      questions: shuffled.slice(0, count),
      totalMatchedPool: pool.length,
      usedFallbackToChapterPool: false,
    };
  }

  const scored = pool
    .map((q) => ({ q, score: scoreTopicSubtopicMatch(q, params.topicTitle, params.subtopic) }))
    .filter((item) => item.score > 0);

  if (scored.length >= count) {
    // Sort by high score tier with randomness inside tiers
    scored.sort((a, b) => b.score - a.score || Math.random() - 0.5);
    const topTier = shuffleInPlace(scored.slice(0, Math.max(count * 3, scored.length)));
    return {
      questions: topTier.slice(0, count).map((item) => item.q),
      totalMatchedPool: scored.length,
      usedFallbackToChapterPool: false,
    };
  }

  // Fallback: take all scored matches + random remainder from chapter pool
  const pickedIds = new Set(scored.map((s) => s.q.id));
  const picked = shuffleInPlace(scored.map((s) => s.q));
  const remainder = shuffleInPlace(pool.filter((q) => !pickedIds.has(q.id)));
  const combined = [...picked, ...remainder].slice(0, count);

  return {
    questions: combined,
    totalMatchedPool: scored.length > 0 ? scored.length : pool.length,
    usedFallbackToChapterPool: scored.length < count && pool.length > scored.length,
  };
}

export function loadAnchorPyqs(params: {
  subject: SubjectId;
  chapterId?: string;
  topicTitle?: string;
  subtopic?: string;
  limit?: number;
}): PYQQuestion[] {
  const { questions } = sampleRandomPyqs({
    subject: params.subject,
    chapterId: params.chapterId,
    topicTitle: params.topicTitle,
    subtopic: params.subtopic,
    yearPool: 'recent',
    count: params.limit || 4,
  });

  if (questions.length > 0) return questions;

  // Fallback across all years if recent 2022+ had no matches for this filter
  return sampleRandomPyqs({
    subject: params.subject,
    chapterId: params.chapterId,
    topicTitle: params.topicTitle,
    subtopic: params.subtopic,
    yearPool: 'all',
    count: params.limit || 4,
  }).questions;
}
