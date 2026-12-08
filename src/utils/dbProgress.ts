import { supabase } from '../lib/supabase';
import {
  UserProgressState,
  UserAnswerRecord,
  CBTTestSession,
  SubjectId,
  ClassLevel,
} from '../types/jee';
import { DEFAULT_PROGRESS_STATE } from './storage';

export interface DbProfile {
  id: string;
  email: string;
  full_name: string;
  target_exam: string;
}

export interface DbLoadResult {
  state: UserProgressState;
  profile: DbProfile | null;
  questionChapters: Record<string, string>;
  schemaMissing: boolean;
  errorMessage?: string;
}

function isMissingTableError(err: any): boolean {
  if (!err) return false;
  const code = String(err.code || '');
  const msg = String(err.message || '');
  return (
    code === 'PGRST205' ||
    code === '42P01' ||
    msg.includes('does not exist') ||
    msg.includes('Could not find the table')
  );
}

export async function ensureUserProfile(
  userId: string,
  email: string,
  fullName?: string,
  targetExam?: string
): Promise<{ profile: DbProfile | null; schemaMissing: boolean }> {
  const displayName = fullName?.trim() || email.split('@')[0] || 'JEE Aspirant';
  const exam = targetExam?.trim() || 'JEE Main 2026';

  const { data: existing, error: fetchErr } = await supabase
    .from('profiles')
    .select('id, email, full_name, target_exam')
    .eq('id', userId)
    .maybeSingle();

  if (fetchErr) {
    if (isMissingTableError(fetchErr)) {
      return { profile: null, schemaMissing: true };
    }
    console.warn('Profile fetch error:', fetchErr.message);
  }

  if (existing) {
    return {
      profile: {
        id: existing.id,
        email: existing.email || email,
        full_name: existing.full_name || displayName,
        target_exam: existing.target_exam || exam,
      },
      schemaMissing: false,
    };
  }

  const { data: inserted, error: insertErr } = await supabase
    .from('profiles')
    .upsert(
      {
        id: userId,
        email,
        full_name: displayName,
        target_exam: exam,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'id' }
    )
    .select('id, email, full_name, target_exam')
    .maybeSingle();

  if (insertErr && isMissingTableError(insertErr)) {
    return { profile: null, schemaMissing: true };
  }

  return {
    profile: inserted || {
      id: userId,
      email,
      full_name: displayName,
      target_exam: exam,
    },
    schemaMissing: false,
  };
}

export async function fetchAllUserProgress(
  userId: string,
  email: string,
  userMeta?: Record<string, any>
): Promise<DbLoadResult> {
  try {
    const profileRes = await ensureUserProfile(
      userId,
      email,
      userMeta?.full_name,
      userMeta?.target_exam
    );

    if (profileRes.schemaMissing) {
      return {
        state: DEFAULT_PROGRESS_STATE,
        profile: null,
        questionChapters: {},
        schemaMissing: true,
      };
    }

    const [attemptsRes, bookmarksRes, topicsRes, sessionsRes, prefsRes] =
      await Promise.all([
        supabase
          .from('user_question_attempts')
          .select('*')
          .eq('user_id', userId),
        supabase
          .from('user_bookmarks')
          .select('question_id, chapter_id')
          .eq('user_id', userId),
        supabase
          .from('user_completed_topics')
          .select('topic_id')
          .eq('user_id', userId),
        supabase
          .from('user_cbt_sessions')
          .select('*')
          .eq('user_id', userId)
          .order('started_at', { ascending: false }),
        supabase
          .from('user_preferences')
          .select('last_visited')
          .eq('user_id', userId)
          .maybeSingle(),
      ]);

    const firstErr =
      attemptsRes.error ||
      bookmarksRes.error ||
      topicsRes.error ||
      sessionsRes.error ||
      prefsRes.error;

    if (firstErr) {
      if (isMissingTableError(firstErr)) {
        return {
          state: DEFAULT_PROGRESS_STATE,
          profile: profileRes.profile,
          questionChapters: {},
          schemaMissing: true,
        };
      }
      return {
        state: DEFAULT_PROGRESS_STATE,
        profile: profileRes.profile,
        questionChapters: {},
        schemaMissing: false,
        errorMessage: firstErr.message,
      };
    }

    const questionChapters: Record<string, string> = {};
    const answeredQuestions: Record<string, UserAnswerRecord> = {};
    const mistakeQuestionIds: string[] = [];

    for (const row of attemptsRes.data || []) {
      const qId = row.question_id as string;
      if (row.chapter_id) {
        questionChapters[qId] = row.chapter_id;
      }
      answeredQuestions[qId] = {
        questionId: qId,
        selectedOption:
          row.selected_option !== null && row.selected_option !== undefined
            ? Number(row.selected_option)
            : undefined,
        numericalInput: row.numerical_input ?? undefined,
        isCorrect: Boolean(row.is_correct),
        timeSpentSeconds: Number(row.time_spent_seconds || 0),
        attemptedAt: row.attempted_at || new Date().toISOString(),
        mistakeTag: row.mistake_tag ?? undefined,
        mistakeNotes: row.mistake_notes ?? undefined,
      };
      if (!row.is_correct) {
        mistakeQuestionIds.push(qId);
      }
    }

    const bookmarkedQuestionIds: string[] = [];
    for (const row of bookmarksRes.data || []) {
      const qId = row.question_id as string;
      bookmarkedQuestionIds.push(qId);
      if (row.chapter_id) {
        questionChapters[qId] = row.chapter_id;
      }
      if (answeredQuestions[qId]) {
        answeredQuestions[qId].bookmarked = true;
      }
    }

    const completedTopics: string[] = (topicsRes.data || []).map(
      (r: any) => r.topic_id as string
    );

    const cbtSessions: CBTTestSession[] = (sessionsRes.data || []).map(
      (r: any) => ({
        id: r.id,
        chapterId: r.chapter_id,
        chapterTitle: r.chapter_title,
        startedAt: r.started_at,
        completedAt: r.completed_at ?? undefined,
        totalTimeSeconds: Number(r.total_time_seconds || 0),
        timeSpentSeconds: Number(r.time_spent_seconds || 0),
        score: Number(r.score || 0),
        maxScore: Number(r.max_score || 0),
        correctCount: Number(r.correct_count || 0),
        incorrectCount: Number(r.incorrect_count || 0),
        unattemptedCount: Number(r.unattempted_count || 0),
        accuracy: Number(r.accuracy || 0),
        topicBreakdown: Array.isArray(r.topic_breakdown) ? r.topic_breakdown : [],
        questionResponses:
          r.question_responses && typeof r.question_responses === 'object'
            ? r.question_responses
            : {},
      })
    );

    const lastVisited =
      prefsRes.data?.last_visited &&
      typeof prefsRes.data.last_visited === 'object'
        ? (prefsRes.data.last_visited as {
            subject: SubjectId;
            classLevel: ClassLevel;
            chapterId: string;
            topicId: string;
          })
        : DEFAULT_PROGRESS_STATE.lastVisited;

    return {
      state: {
        completedTopics,
        answeredQuestions,
        bookmarkedQuestionIds,
        mistakeQuestionIds,
        cbtSessions,
        lastVisited,
      },
      profile: profileRes.profile,
      questionChapters,
      schemaMissing: false,
    };
  } catch (err: any) {
    return {
      state: DEFAULT_PROGRESS_STATE,
      profile: null,
      questionChapters: {},
      schemaMissing: false,
      errorMessage: err?.message || 'Unknown error loading progress',
    };
  }
}

export async function upsertQuestionAttemptInDb(
  userId: string,
  record: UserAnswerRecord,
  meta?: { chapterId?: string; topicId?: string; subtopicName?: string }
): Promise<{ ok: boolean; schemaMissing?: boolean; error?: string }> {
  const { error } = await supabase.from('user_question_attempts').upsert(
    {
      user_id: userId,
      question_id: record.questionId,
      chapter_id: meta?.chapterId || '',
      topic_id: meta?.topicId || '',
      subtopic_name: meta?.subtopicName || '',
      selected_option:
        record.selectedOption !== undefined ? record.selectedOption : null,
      numerical_input: record.numericalInput ?? null,
      is_correct: record.isCorrect,
      time_spent_seconds: record.timeSpentSeconds || 0,
      mistake_tag: record.mistakeTag ?? null,
      mistake_notes: record.mistakeNotes ?? null,
      attempted_at: record.attemptedAt || new Date().toISOString(),
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'user_id,question_id' }
  );

  if (error) {
    return {
      ok: false,
      schemaMissing: isMissingTableError(error),
      error: error.message,
    };
  }
  return { ok: true };
}

export async function setBookmarkInDb(
  userId: string,
  questionId: string,
  chapterId: string,
  isBookmarked: boolean
): Promise<{ ok: boolean; error?: string }> {
  if (isBookmarked) {
    const { error } = await supabase.from('user_bookmarks').upsert(
      {
        user_id: userId,
        question_id: questionId,
        chapter_id: chapterId,
      },
      { onConflict: 'user_id,question_id' }
    );
    if (error) return { ok: false, error: error.message };
  } else {
    const { error } = await supabase
      .from('user_bookmarks')
      .delete()
      .eq('user_id', userId)
      .eq('question_id', questionId);
    if (error) return { ok: false, error: error.message };
  }
  return { ok: true };
}

export async function setTopicCompletedInDb(
  userId: string,
  topicId: string,
  chapterId: string,
  isCompleted: boolean
): Promise<{ ok: boolean; error?: string }> {
  if (isCompleted) {
    const { error } = await supabase.from('user_completed_topics').upsert(
      {
        user_id: userId,
        topic_id: topicId,
        chapter_id: chapterId,
      },
      { onConflict: 'user_id,topic_id' }
    );
    if (error) return { ok: false, error: error.message };
  } else {
    const { error } = await supabase
      .from('user_completed_topics')
      .delete()
      .eq('user_id', userId)
      .eq('topic_id', topicId);
    if (error) return { ok: false, error: error.message };
  }
  return { ok: true };
}

export async function saveCbtSessionInDb(
  userId: string,
  session: CBTTestSession
): Promise<{ ok: boolean; error?: string }> {
  const { error } = await supabase.from('user_cbt_sessions').upsert(
    {
      id: session.id,
      user_id: userId,
      chapter_id: session.chapterId,
      chapter_title: session.chapterTitle,
      started_at: session.startedAt,
      completed_at: session.completedAt ?? null,
      total_time_seconds: session.totalTimeSeconds,
      time_spent_seconds: session.timeSpentSeconds,
      score: session.score,
      max_score: session.maxScore,
      correct_count: session.correctCount,
      incorrect_count: session.incorrectCount,
      unattempted_count: session.unattemptedCount,
      accuracy: session.accuracy,
      topic_breakdown: session.topicBreakdown,
      question_responses: session.questionResponses,
    },
    { onConflict: 'user_id,id' }
  );
  if (error) return { ok: false, error: error.message };
  return { ok: true };
}

export async function saveLastVisitedInDb(
  userId: string,
  lastVisited: UserProgressState['lastVisited']
): Promise<void> {
  await supabase.from('user_preferences').upsert(
    {
      user_id: userId,
      last_visited: lastVisited,
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'user_id' }
  );
}

export async function importProgressToDb(
  userId: string,
  state: UserProgressState
): Promise<{ ok: boolean; error?: string }> {
  try {
    const attemptRows = Object.values(state.answeredQuestions || {}).map((r) => ({
      user_id: userId,
      question_id: r.questionId,
      chapter_id: '',
      topic_id: '',
      subtopic_name: '',
      selected_option: r.selectedOption ?? null,
      numerical_input: r.numericalInput ?? null,
      is_correct: Boolean(r.isCorrect),
      time_spent_seconds: r.timeSpentSeconds || 0,
      mistake_tag: r.mistakeTag ?? null,
      mistake_notes: r.mistakeNotes ?? null,
      attempted_at: r.attemptedAt || new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }));

    if (attemptRows.length > 0) {
      const { error } = await supabase
        .from('user_question_attempts')
        .upsert(attemptRows, { onConflict: 'user_id,question_id' });
      if (error) return { ok: false, error: error.message };
    }

    const bookmarkRows = (state.bookmarkedQuestionIds || []).map((qId) => ({
      user_id: userId,
      question_id: qId,
      chapter_id: '',
    }));

    if (bookmarkRows.length > 0) {
      const { error } = await supabase
        .from('user_bookmarks')
        .upsert(bookmarkRows, { onConflict: 'user_id,question_id' });
      if (error) return { ok: false, error: error.message };
    }

    const topicRows = (state.completedTopics || []).map((tId) => ({
      user_id: userId,
      topic_id: tId,
      chapter_id: '',
    }));

    if (topicRows.length > 0) {
      const { error } = await supabase
        .from('user_completed_topics')
        .upsert(topicRows, { onConflict: 'user_id,topic_id' });
      if (error) return { ok: false, error: error.message };
    }

    for (const sess of state.cbtSessions || []) {
      const res = await saveCbtSessionInDb(userId, sess);
      if (!res.ok) return res;
    }

    if (state.lastVisited) {
      await saveLastVisitedInDb(userId, state.lastVisited);
    }

    return { ok: true };
  } catch (err: any) {
    return { ok: false, error: err?.message || 'Import failed' };
  }
}
