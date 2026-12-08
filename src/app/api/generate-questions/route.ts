import { NextRequest, NextResponse } from 'next/server';
import { runTwoAgentQuestionPipeline } from '@/lib/geminiAgents';
import { Difficulty, QuestionType, SubjectId } from '@/types/jee';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const subject: SubjectId = ['physics', 'chemistry', 'mathematics'].includes(body?.subject)
      ? body.subject
      : 'physics';
    const chapterId = String(body?.chapterId || '').trim();

    if (!chapterId) {
      return NextResponse.json(
        { error: 'Please select a specific Chapter for AI Expected Question generation.' },
        { status: 400 }
      );
    }

    const difficulty: Difficulty | 'mixed' = ['easy', 'medium', 'hard'].includes(body?.difficulty)
      ? body.difficulty
      : 'mixed';

    const questionType: QuestionType | 'mixed' = ['mcq', 'numerical'].includes(body?.questionType)
      ? body.questionType
      : 'mixed';

    const count = Math.min(Math.max(Number(body?.count) || 3, 1), 30);

    const result = await runTwoAgentQuestionPipeline({
      subject,
      chapterId,
      topicId: body?.topicId || undefined,
      topicTitle: body?.topicTitle || undefined,
      subtopic: body?.subtopic || undefined,
      difficulty,
      questionType,
      count,
      avoidConcepts: Array.isArray(body?.avoidConcepts) ? body.avoidConcepts : undefined,
    });

    return NextResponse.json({
      mode: 'ai-expected-gemini',
      ...result,
    });
  } catch (err: any) {
    const message = err?.message || 'AI question generation failed';
    const status = message.includes('GEMINI_API_KEY is missing') ? 503 : 500;
    return NextResponse.json(
      { error: message },
      { status }
    );
  }
}
