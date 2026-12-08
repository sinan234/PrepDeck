'use client';

import React, { useState } from 'react';
import { Chapter, UserProgressState } from '../types/jee';
import { COMPLETE_SYLLABUS } from '../data/syllabusIndex';
import { X, BarChart3, Trophy, Target, TrendingUp, AlertTriangle, Clock, Layers } from 'lucide-react';

interface AnalyticsModalProps {
  chapter: Chapter;
  progressState: UserProgressState;
  questionChapterMap?: Record<string, string>;
  onClose: () => void;
  onSelectTopic: (topicId: string) => void;
}

export const AnalyticsModal: React.FC<AnalyticsModalProps> = ({
  chapter,
  progressState,
  questionChapterMap = {},
  onClose,
  onSelectTopic,
}) => {
  const [tab, setTab] = useState<'chapter' | 'global'>('chapter');

  const allQuestions = chapter.topics.flatMap((t) => t.pyqs);
  const answeredList = allQuestions.filter((q) => progressState.answeredQuestions[q.id]);
  const correctList = answeredList.filter((q) => progressState.answeredQuestions[q.id]?.isCorrect);
  const mistakeList = answeredList.filter((q) => !progressState.answeredQuestions[q.id]?.isCorrect);

  const totalAnswered = answeredList.length;
  const totalCorrect = correctList.length;
  const overallAccuracy =
    totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;

  // Chapter Topic + Subtopic breakdown
  const topicStats = chapter.topics.map((t) => {
    const topicQs = t.pyqs;
    const answered = topicQs.filter((q) => progressState.answeredQuestions[q.id]);
    const correct = answered.filter((q) => progressState.answeredQuestions[q.id]?.isCorrect);
    const accuracy =
      answered.length > 0 ? Math.round((correct.length / answered.length) * 100) : 0;

    const subtopicLabels = Array.from(
      new Set([
        ...(t.subtopics || []),
        ...(topicQs.map((q) => q.subtopicName || q.topicName).filter(Boolean) as string[]),
      ])
    );

    const subtopicStats = subtopicLabels
      .map((label) => {
        const subQs = topicQs.filter((q) => (q.subtopicName || q.topicName) === label);
        const subAns = subQs.filter((q) => progressState.answeredQuestions[q.id]);
        const subCorr = subAns.filter((q) => progressState.answeredQuestions[q.id]?.isCorrect);
        return {
          label,
          total: subQs.length,
          answered: subAns.length,
          correct: subCorr.length,
          accuracy: subAns.length > 0 ? Math.round((subCorr.length / subAns.length) * 100) : 0,
        };
      })
      .filter((s) => s.total > 0);

    return {
      topicId: t.id,
      topicNumber: t.topicNumber,
      title: t.title,
      total: topicQs.length,
      answered: answered.length,
      correct: correct.length,
      accuracy,
      subtopicStats,
    };
  });

  // Global cross-chapter analytics
  const allGlobalAttempts = Object.values(progressState.answeredQuestions);
  const globalTotalSolved = allGlobalAttempts.length;
  const globalCorrect = allGlobalAttempts.filter((a) => a.isCorrect).length;
  const globalMistakes = allGlobalAttempts.filter((a) => !a.isCorrect);
  const globalAccuracy =
    globalTotalSolved > 0 ? Math.round((globalCorrect / globalTotalSolved) * 100) : 0;
  const avgSolveSeconds =
    globalTotalSolved > 0
      ? Math.round(
          allGlobalAttempts.reduce((sum, a) => sum + (a.timeSpentSeconds || 0), 0) /
            globalTotalSolved
        )
      : 0;

  const totalSyllabusTopics = COMPLETE_SYLLABUS.reduce((sum, c) => sum + c.topics.length, 0);

  const chapterSubjectMap = new Map(COMPLETE_SYLLABUS.map((c) => [c.id, c.subject]));
  const subjectStats = (['physics', 'chemistry', 'mathematics'] as const).map((sub) => {
    const attempts = allGlobalAttempts.filter((a) => {
      const chId = questionChapterMap[a.questionId];
      if (!chId) return false;
      return chapterSubjectMap.get(chId) === sub;
    });
    const corr = attempts.filter((a) => a.isCorrect).length;
    return {
      subject: sub,
      total: attempts.length,
      correct: corr,
      accuracy: attempts.length > 0 ? Math.round((corr / attempts.length) * 100) : 0,
    };
  });

  const mistakeTagCounts = [
    { id: 'calculation', label: 'Calculation Error', color: 'bg-amber-500' },
    { id: 'formula_forgotten', label: 'Forgot Formula', color: 'bg-sky-500' },
    { id: 'conceptual_gap', label: 'Concept Gap', color: 'bg-rose-500' },
    { id: 'misread_question', label: 'Misread Question', color: 'bg-purple-500' },
  ].map((tag) => {
    const count = globalMistakes.filter((m) => (m.mistakeTag || 'conceptual_gap') === tag.id).length;
    const pct = globalMistakes.length > 0 ? Math.round((count / globalMistakes.length) * 100) : 0;
    return { ...tag, count, pct };
  });

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-3xl w-full max-h-[88vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Header & Tab Switcher */}
        <div className="px-6 py-4 bg-slate-950 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-jee-cyan" />
            <h3 className="text-base font-bold text-white">
              PrepDeck Diagnostic & Readiness Analytics
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex bg-slate-900 p-1 rounded-lg border border-slate-800 text-xs">
              <button
                onClick={() => setTab('chapter')}
                className={`px-3 py-1 rounded-md font-bold transition-colors ${
                  tab === 'chapter' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                Current Chapter
              </button>
              <button
                onClick={() => setTab('global')}
                className={`px-3 py-1 rounded-md font-bold transition-colors ${
                  tab === 'global' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                Global JEE Readiness
              </button>
            </div>
            <button
              onClick={onClose}
              className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6">
          {tab === 'chapter' ? (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                  <span className="text-xs text-slate-400">Chapter Solved</span>
                  <div className="text-2xl font-black text-white">
                    {totalAnswered}{' '}
                    <span className="text-xs font-normal text-slate-500">/ {allQuestions.length}</span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-950 border border-emerald-500/30 space-y-1">
                  <span className="text-xs text-emerald-400">Accuracy</span>
                  <div className="text-2xl font-black text-emerald-400">{overallAccuracy}%</div>
                </div>

                <div className="p-4 rounded-xl bg-slate-950 border border-rose-500/30 space-y-1">
                  <span className="text-xs text-rose-400">Mistakes</span>
                  <div className="text-2xl font-black text-rose-400">{mistakeList.length}</div>
                </div>

                <div className="p-4 rounded-xl bg-slate-950 border border-amber-500/30 space-y-1">
                  <span className="text-xs text-amber-300">Topics Done</span>
                  <div className="text-2xl font-black text-amber-300">
                    {chapter.topics.filter((t) => progressState.completedTopics.includes(t.id)).length}{' '}
                    <span className="text-xs font-normal text-slate-500">/ {chapter.topics.length}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Target className="w-4 h-4 text-jee-cyan" />
                  <span>Topic & Sub-topic Accuracy Breakdown</span>
                </h4>

                <div className="space-y-2">
                  {topicStats.map((stat) => (
                    <div
                      key={stat.topicId}
                      className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-2.5"
                    >
                      <div className="flex items-center justify-between gap-4">
                        <div className="space-y-1 min-w-0 flex-1">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-mono font-bold text-jee-cyan">
                              {stat.topicNumber}
                            </span>
                            <span className="text-xs font-bold text-slate-200 truncate">
                              {stat.title}
                            </span>
                          </div>

                          <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all ${
                                stat.accuracy >= 75
                                  ? 'bg-emerald-500'
                                  : stat.accuracy >= 50
                                  ? 'bg-amber-400'
                                  : 'bg-rose-500'
                              }`}
                              style={{ width: `${stat.accuracy}%` }}
                            />
                          </div>
                        </div>

                        <div className="flex items-center gap-3 shrink-0">
                          <div className="text-right">
                            <span className="text-xs font-bold text-white">
                              {stat.correct} / {stat.answered} Correct
                            </span>
                            <div className="text-[10px] text-slate-500">{stat.accuracy}% Accuracy</div>
                          </div>

                          <button
                            onClick={() => {
                              onClose();
                              onSelectTopic(stat.topicId);
                            }}
                            className="px-2.5 py-1 rounded-md bg-blue-600/20 text-blue-300 hover:bg-blue-600/30 text-xs font-semibold"
                          >
                            Study
                          </button>
                        </div>
                      </div>

                      {stat.subtopicStats.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-800/70">
                          {stat.subtopicStats.map((sub) => (
                            <span
                              key={sub.label}
                              className={`px-2 py-0.5 rounded text-[10px] border ${
                                sub.answered === 0
                                  ? 'bg-slate-900 text-slate-400 border-slate-800'
                                  : sub.accuracy >= 75
                                  ? 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30'
                                  : sub.accuracy >= 50
                                  ? 'bg-amber-500/10 text-amber-300 border-amber-500/30'
                                  : 'bg-rose-500/10 text-rose-300 border-rose-500/30'
                              }`}
                            >
                              {sub.label}:{' '}
                              {sub.answered > 0 ? `${sub.correct}/${sub.answered} (${sub.accuracy}%)` : `${sub.total} Qs`}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Global Overview Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                  <span className="text-xs text-slate-400">Total PYQs Solved</span>
                  <div className="text-2xl font-black text-white">{globalTotalSolved}</div>
                </div>
                <div className="p-4 rounded-xl bg-slate-950 border border-emerald-500/30 space-y-1">
                  <span className="text-xs text-emerald-400">Global Accuracy</span>
                  <div className="text-2xl font-black text-emerald-400">{globalAccuracy}%</div>
                </div>
                <div className="p-4 rounded-xl bg-slate-950 border border-sky-500/30 space-y-1">
                  <span className="text-xs text-sky-300 flex items-center justify-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> Avg Speed
                  </span>
                  <div className="text-2xl font-black text-sky-300">{avgSolveSeconds}s</div>
                </div>
                <div className="p-4 rounded-xl bg-slate-950 border border-amber-500/30 space-y-1">
                  <span className="text-xs text-amber-300">Syllabus Done</span>
                  <div className="text-2xl font-black text-amber-300">
                    {progressState.completedTopics.length}
                    <span className="text-xs font-normal text-slate-500"> / {totalSyllabusTopics}</span>
                  </div>
                </div>
              </div>

              {/* PCM Subject Split */}
              <div className="space-y-2.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-jee-cyan" />
                  <span>Subject-Wise Accuracy (Physics • Chemistry • Mathematics)</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {subjectStats.map((s) => (
                    <div key={s.subject} className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                      <div className="flex items-center justify-between text-xs font-bold capitalize">
                        <span className="text-white">{s.subject}</span>
                        <span className="text-jee-cyan">{s.accuracy}%</span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                        <div className="h-full bg-jee-cyan rounded-full" style={{ width: `${s.accuracy}%` }} />
                      </div>
                      <div className="text-[11px] text-slate-400">
                        {s.correct} / {s.total} solved correctly
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Error Root-Cause Breakdown */}
              <div className="space-y-2.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-rose-400" />
                  <span>Error Pattern Diagnosis ({globalMistakes.length} Total Mistakes)</span>
                </h4>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {mistakeTagCounts.map((t) => (
                    <div key={t.id} className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5">
                      <div className="text-[11px] text-slate-400 font-semibold">{t.label}</div>
                      <div className="text-lg font-black text-white">
                        {t.count} <span className="text-xs font-normal text-slate-500">({t.pct}%)</span>
                      </div>
                      <div className="w-full h-1 rounded-full bg-slate-800 overflow-hidden">
                        <div className={`h-full ${t.color}`} style={{ width: `${t.pct}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent CBT Mock Exams History */}
              <div className="space-y-2.5">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <Trophy className="w-4 h-4 text-amber-400" />
                  <span>Timed CBT Exam History ({progressState.cbtSessions.length})</span>
                </h4>
                {progressState.cbtSessions.length === 0 ? (
                  <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-400">
                    No timed CBT exams recorded yet. Try a Chapter CBT or Full 75-Q Mock Exam!
                  </div>
                ) : (
                  <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                    {progressState.cbtSessions.slice(0, 10).map((sess) => (
                      <div
                        key={sess.id}
                        className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-3 text-xs"
                      >
                        <div className="min-w-0">
                          <div className="font-bold text-slate-200 truncate">{sess.chapterTitle}</div>
                          <div className="text-[10px] text-slate-500">
                            {new Date(sess.startedAt).toLocaleDateString()} • {sess.correctCount}✓ / {sess.incorrectCount}✗
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <div className="font-black text-amber-300">
                            {sess.score} / {sess.maxScore}
                          </div>
                          <div className="text-[10px] text-emerald-400">{sess.accuracy}% Accuracy</div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}

          {/* Actionable Strategy */}
          <div className="p-4 rounded-xl bg-indigo-950/30 border border-indigo-900/40 text-xs text-slate-300 space-y-1.5">
            <div className="font-bold text-indigo-300 flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-indigo-400" />
              <span>99th Percentile Action Plan:</span>
            </div>
            <p className="text-slate-400 leading-relaxed">
              • Target &lt; 90s average speed on easy/medium PYQs and use the <strong>Re-attempt</strong> button inside your Mistake Deck until error counts hit zero.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
