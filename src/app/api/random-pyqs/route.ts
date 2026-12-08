import { NextRequest, NextResponse } from 'next/server';
import { sampleRandomPyqs } from '@/lib/pyqServer';
import { Difficulty, QuestionType, SubjectId } from '@/types/jee';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const subject: SubjectId = ['physics', 'chemistry', 'mathematics'].includes(body?.subject)
      ? body.subject
      : 'physics';

    const result = sampleRandomPyqs({
      subject,
      chapterId: body?.chapterId || 'all',
      topicTitle: body?.topicTitle || undefined,
      subtopic: body?.subtopic || undefined,
      difficulty: (body?.difficulty as Difficulty | 'all') || 'all',
      questionType: (body?.questionType as QuestionType | 'all') || 'all',
      yearPool: body?.yearPool || 'recent',
      count: Number(body?.count) || 5,
      excludeIds: Array.isArray(body?.excludeIds) ? body.excludeIds : undefined,
      onlyIds: Array.isArray(body?.onlyIds) ? body.onlyIds : undefined,
    });

    return NextResponse.json({
      mode: 'random-real-pyqs',
      count: result.questions.length,
      totalMatchedPool: result.totalMatchedPool,
      usedFallbackToChapterPool: result.usedFallbackToChapterPool,
      questions: result.questions,
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: 'Failed to sample random PYQs', details: err?.message || 'Unknown error' },
      { status: 500 }
    );
  }
}
