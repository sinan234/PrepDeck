import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

function resolveFileForSlug(baseDir: string, subject: string, rawSlug: string): string | null {
  let cleanSlug = rawSlug.toLowerCase().trim();
  cleanSlug = cleanSlug
    .replace('physics-class11-', '')
    .replace('physics-class12-', '')
    .replace('chem-class11-', '')
    .replace('chem-class12-', '')
    .replace('math-class11-', '')
    .replace('math-class12-', '')
    .replace(/^ch\d+-/, '');

  const primaryPath = path.join(baseDir, subject, `${cleanSlug}.json`);
  if (fs.existsSync(primaryPath)) return primaryPath;

  for (const sub of ['physics', 'chemistry', 'mathematics']) {
    const altPath = path.join(baseDir, sub, `${cleanSlug}.json`);
    if (fs.existsSync(altPath)) return altPath;
  }

  for (const sub of ['physics', 'chemistry', 'mathematics']) {
    const dirPath = path.join(baseDir, sub);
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

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const isIndex = searchParams.get('index') === 'true';
  const isFullMock = searchParams.get('fullMock') === 'true';
  const yearPool = searchParams.get('yearPool') || 'recent';
  const slugsParam = searchParams.get('slugs');
  const chapter = searchParams.get('chapter');
  const subject = searchParams.get('subject') || 'physics';
  const year = searchParams.get('year');
  const topic = searchParams.get('topic');
  const type = searchParams.get('type');
  const query = searchParams.get('q');

  const baseDir = path.join(process.cwd(), 'public', 'data', 'pyqs');

  if (isFullMock) {
    try {
      const minYear = yearPool === 'recent' ? 2022 : yearPool === 'latest' ? 2024 : 2016;
      const pickForSubject = (sub: 'physics' | 'chemistry' | 'mathematics') => {
        const dirPath = path.join(baseDir, sub);
        if (!fs.existsSync(dirPath)) return [];
        const files = fs.readdirSync(dirPath).filter((f) => f.endsWith('.json'));
        const pool: any[] = [];
        for (const f of files) {
          const qs = JSON.parse(fs.readFileSync(path.join(dirPath, f), 'utf-8'));
          for (const q of qs) {
            const yr = q.exam?.year || 0;
            if (yr >= minYear && !q.isBonus) {
              if (q.type === 'mcq' && q.correctOptionIndex !== null && q.correctOptionIndex !== undefined) {
                pool.push({ ...q, subject: sub });
              } else if (q.type === 'numerical' && q.numericalAnswer !== null && q.numericalAnswer !== undefined) {
                pool.push({ ...q, subject: sub });
              }
            }
          }
        }
        // Shuffle helper
        const shuffle = (arr: any[]) => {
          for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
          }
          return arr;
        };
        const mcqs = shuffle(pool.filter((q) => q.type === 'mcq')).slice(0, 20);
        const nums = shuffle(pool.filter((q) => q.type === 'numerical')).slice(0, 5);
        const combined = [...mcqs, ...nums];
        if (combined.length < 25) {
          const extra = shuffle(pool.filter((q) => !combined.some((c) => c.id === q.id))).slice(
            0,
            25 - combined.length
          );
          combined.push(...extra);
        }
        return combined.slice(0, 25);
      };

      const physics = pickForSubject('physics');
      const chemistry = pickForSubject('chemistry');
      const mathematics = pickForSubject('mathematics');
      const questions = [...physics, ...chemistry, ...mathematics];

      return NextResponse.json({
        mode: 'full-jee-main-mock',
        totalCount: questions.length,
        counts: {
          physics: physics.length,
          chemistry: chemistry.length,
          mathematics: mathematics.length,
        },
        questions,
      });
    } catch (err: any) {
      return NextResponse.json(
        { error: 'Failed to generate full mock test', details: err.message },
        { status: 500 }
      );
    }
  }

  if (isIndex) {
    const indexPath = path.join(baseDir, 'index.json');
    if (!fs.existsSync(indexPath)) {
      return NextResponse.json({ error: 'Index not found' }, { status: 404 });
    }
    const raw = fs.readFileSync(indexPath, 'utf-8');
    return NextResponse.json(JSON.parse(raw));
  }

  const requestedSlugs = slugsParam
    ? slugsParam.split(',').map((s) => s.trim()).filter(Boolean)
    : chapter
    ? [chapter]
    : [];

  if (requestedSlugs.length === 0) {
    return NextResponse.json(
      { error: 'Please provide slugs or chapter parameter, e.g. /api/pyqs?slugs=units-and-measurements&subject=physics' },
      { status: 400 }
    );
  }

  try {
    const seenIds = new Set<string>();
    let questions: any[] = [];
    const resolvedFiles = new Set<string>();

    for (const slug of requestedSlugs) {
      const filePath = resolveFileForSlug(baseDir, subject, slug);
      if (filePath && !resolvedFiles.has(filePath)) {
        resolvedFiles.add(filePath);
        const rawData = fs.readFileSync(filePath, 'utf-8');
        const parsed = JSON.parse(rawData);
        if (Array.isArray(parsed)) {
          for (const q of parsed) {
            if (!seenIds.has(q.id)) {
              seenIds.add(q.id);
              questions.push(q);
            }
          }
        }
      }
    }

    if (resolvedFiles.size === 0) {
      return NextResponse.json(
        { error: `Chapter PYQs not found for "${requestedSlugs.join(', ')}". Try /api/pyqs?index=true to see all chapters.` },
        { status: 404 }
      );
    }

    if (year && year !== 'all') {
      questions = questions.filter((q: any) => q.exam.year.toString() === year);
    }

    if (topic && topic !== 'all') {
      const topicLower = topic.toLowerCase();
      questions = questions.filter(
        (q: any) =>
          (q.topicId || '').toLowerCase().includes(topicLower) ||
          (q.topicName || '').toLowerCase().includes(topicLower)
      );
    }

    if (type && type !== 'all') {
      questions = questions.filter((q: any) => q.type === type);
    }

    if (query && query.trim()) {
      const qLower = query.toLowerCase();
      questions = questions.filter(
        (q: any) =>
          (q.question || '').toLowerCase().includes(qLower) ||
          (q.explanation || '').toLowerCase().includes(qLower) ||
          (q.exam?.formattedExam || '').toLowerCase().includes(qLower)
      );
    }

    // Sort newest first across merged files
    questions.sort((a: any, b: any) => {
      const yearDiff = (b.exam?.year || 0) - (a.exam?.year || 0);
      if (yearDiff !== 0) return yearDiff;
      return String(b.exam?.date || '').localeCompare(String(a.exam?.date || ''));
    });

    return NextResponse.json({
      chapter: requestedSlugs.join(','),
      totalCount: questions.length,
      questions,
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: 'Failed to read chapter data', details: err.message },
      { status: 500 }
    );
  }
}
