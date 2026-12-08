import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

interface CachedPaperStats {
  formattedExam: string;
  year: number;
  session: string;
  shift: string;
  date: string;
  totalCount: number;
  subjects: { physics: number; chemistry: number; mathematics: number };
  difficultyCounts: { easy: number; medium: number; hard: number };
  typeCounts: { mcq: number; numerical: number };
  chapterCounts: Record<string, { title: string; subject: string; slug: string; count: number }>;
  subtopicCounts: Record<string, number>;
}

interface CachedChapterStats {
  slug: string;
  subject: string;
  title: string;
  totalCount: number;
  recentCount: number; // 2022-2025
  yearlyCounts: Record<number, number>;
  difficultyCounts: { easy: number; medium: number; hard: number };
  typeCounts: { mcq: number; numerical: number };
  topSubtopics: { name: string; count: number; recentCount: number }[];
}

interface CachedAnalyserPayload {
  summary: {
    totalQuestions: number;
    totalPapers: number;
    years: number[];
    difficultyCounts: { easy: number; medium: number; hard: number };
    typeCounts: { mcq: number; numerical: number };
    subjectCounts: { physics: number; chemistry: number; mathematics: number };
    yearlyTrend: { year: number; total: number; easy: number; medium: number; hard: number; mcq: number; numerical: number }[];
  };
  chapters: CachedChapterStats[];
  papers: (Omit<CachedPaperStats, 'chapterCounts' | 'subtopicCounts'> & {
    topChapters: { title: string; subject: string; slug: string; count: number }[];
    topSubtopics: { name: string; count: number }[];
  })[];
}

let cachedOverview: CachedAnalyserPayload | null = null;
let cachedAllQuestions: any[] | null = null;

function ensureLoaded() {
  if (cachedOverview && cachedAllQuestions) {
    return { overview: cachedOverview, allQuestions: cachedAllQuestions };
  }

  const baseDir = path.join(process.cwd(), 'public', 'data', 'pyqs');
  const indexPath = path.join(baseDir, 'index.json');
  const idx = JSON.parse(fs.readFileSync(indexPath, 'utf-8'));

  const allQuestions: any[] = [];
  const papersMap: Record<string, CachedPaperStats> = {};
  const chaptersList: CachedChapterStats[] = [];
  const globalYears = new Set<number>();
  const globalDiff = { easy: 0, medium: 0, hard: 0 };
  const globalType = { mcq: 0, numerical: 0 };
  const globalSubject = { physics: 0, chemistry: 0, mathematics: 0 };
  const yearlyTrendMap: Record<
    number,
    { year: number; total: number; easy: number; medium: number; hard: number; mcq: number; numerical: number }
  > = {};

  for (const slug of Object.keys(idx)) {
    const entry = idx[slug];
    const filePath = path.join(process.cwd(), 'public', entry.jsonPath);
    if (!fs.existsSync(filePath)) continue;

    const qs = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    const chYearly: Record<number, number> = {};
    const chDiff = { easy: 0, medium: 0, hard: 0 };
    const chType = { mcq: 0, numerical: 0 };
    const chSubtopics: Record<string, { count: number; recentCount: number }> = {};
    let chRecent = 0;

    for (const q of qs) {
      allQuestions.push(q);

      const yr = Number(q.exam?.year || 0);
      const sub = (q.subject || entry.subject || 'physics') as 'physics' | 'chemistry' | 'mathematics';
      const diff = (q.difficulty || 'medium').toLowerCase() as 'easy' | 'medium' | 'hard';
      const qType = q.type === 'numerical' ? 'numerical' : 'mcq';

      if (yr) {
        globalYears.add(yr);
        chYearly[yr] = (chYearly[yr] || 0) + 1;
        if (!yearlyTrendMap[yr]) {
          yearlyTrendMap[yr] = { year: yr, total: 0, easy: 0, medium: 0, hard: 0, mcq: 0, numerical: 0 };
        }
        yearlyTrendMap[yr].total++;
        if (diff in yearlyTrendMap[yr]) yearlyTrendMap[yr][diff]++;
        yearlyTrendMap[yr][qType]++;
      }

      if (yr >= 2022) chRecent++;

      if (diff in globalDiff) globalDiff[diff]++;
      if (diff in chDiff) chDiff[diff]++;
      globalType[qType]++;
      chType[qType]++;
      if (sub in globalSubject) globalSubject[sub]++;

      const stName = q.topicName || 'General';
      if (!chSubtopics[stName]) chSubtopics[stName] = { count: 0, recentCount: 0 };
      chSubtopics[stName].count++;
      if (yr >= 2022) chSubtopics[stName].recentCount++;

      // Aggregate per exam shift paper
      const pKey = q.exam?.formattedExam || `JEE Main ${yr}`;
      if (!papersMap[pKey]) {
        papersMap[pKey] = {
          formattedExam: pKey,
          year: yr,
          session: q.exam?.session || 'Session 1',
          shift: q.exam?.shift || 'Shift 1',
          date: q.exam?.date || '',
          totalCount: 0,
          subjects: { physics: 0, chemistry: 0, mathematics: 0 },
          difficultyCounts: { easy: 0, medium: 0, hard: 0 },
          typeCounts: { mcq: 0, numerical: 0 },
          chapterCounts: {},
          subtopicCounts: {},
        };
      }
      const p = papersMap[pKey];
      p.totalCount++;
      if (sub in p.subjects) p.subjects[sub]++;
      if (diff in p.difficultyCounts) p.difficultyCounts[diff]++;
      p.typeCounts[qType]++;

      if (!p.chapterCounts[slug]) {
        p.chapterCounts[slug] = { title: entry.title, subject: sub, slug, count: 0 };
      }
      p.chapterCounts[slug].count++;
      p.subtopicCounts[stName] = (p.subtopicCounts[stName] || 0) + 1;
    }

    chaptersList.push({
      slug,
      subject: entry.subject,
      title: entry.title,
      totalCount: qs.length,
      recentCount: chRecent,
      yearlyCounts: chYearly,
      difficultyCounts: chDiff,
      typeCounts: chType,
      topSubtopics: Object.entries(chSubtopics)
        .map(([name, c]) => ({ name, count: c.count, recentCount: c.recentCount }))
        .sort((a, b) => b.count - a.count),
    });
  }

  chaptersList.sort((a, b) => b.recentCount - a.recentCount || b.totalCount - a.totalCount);

  const papersList = Object.values(papersMap)
    .map((p) => ({
      formattedExam: p.formattedExam,
      year: p.year,
      session: p.session,
      shift: p.shift,
      date: p.date,
      totalCount: p.totalCount,
      subjects: p.subjects,
      difficultyCounts: p.difficultyCounts,
      typeCounts: p.typeCounts,
      topChapters: Object.values(p.chapterCounts)
        .sort((a, b) => b.count - a.count)
        .slice(0, 12),
      topSubtopics: Object.entries(p.subtopicCounts)
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 12),
    }))
    .sort((a, b) => {
      if (b.year !== a.year) return b.year - a.year;
      if (b.session !== a.session) return b.session.localeCompare(a.session);
      return b.formattedExam.localeCompare(a.formattedExam);
    });

  cachedOverview = {
    summary: {
      totalQuestions: allQuestions.length,
      totalPapers: papersList.length,
      years: Array.from(globalYears).sort((a, b) => b - a),
      difficultyCounts: globalDiff,
      typeCounts: globalType,
      subjectCounts: globalSubject,
      yearlyTrend: Object.values(yearlyTrendMap).sort((a, b) => a.year - b.year),
    },
    chapters: chaptersList,
    papers: papersList,
  };
  cachedAllQuestions = allQuestions;

  return { overview: cachedOverview, allQuestions: cachedAllQuestions };
}

export async function GET(request: NextRequest) {
  try {
    const paperParam = request.nextUrl.searchParams.get('paper');
    const { overview, allQuestions } = ensureLoaded();

    if (paperParam) {
      const subjectOrder: Record<string, number> = {
        physics: 0,
        chemistry: 1,
        mathematics: 2,
      };
      const paperQuestions = allQuestions
        .filter((q) => q.exam?.formattedExam === paperParam)
        .sort((a, b) => {
          const sa = subjectOrder[a.subject] ?? 9;
          const sb = subjectOrder[b.subject] ?? 9;
          if (sa !== sb) return sa - sb;
          return a.type === b.type ? 0 : a.type === 'mcq' ? -1 : 1;
        });

      const paperMeta = overview.papers.find((p) => p.formattedExam === paperParam) || null;
      return NextResponse.json({
        paper: paperMeta,
        totalCount: paperQuestions.length,
        questions: paperQuestions,
      });
    }

    return NextResponse.json(overview);
  } catch (err: any) {
    return NextResponse.json(
      { error: 'Failed to analyze JEE exams', details: err?.message },
      { status: 500 }
    );
  }
}
