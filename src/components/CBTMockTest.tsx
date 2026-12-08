'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Chapter, PYQQuestion, CBTTestSession } from '../types/jee';
import { MathRenderer } from './MathRenderer';
import {
  Clock,
  CheckCircle,
  HelpCircle,
  AlertTriangle,
  RotateCcw,
  Send,
  FileText,
  X,
  ChevronRight,
  ChevronLeft,
  Check,
  Award,
  BookOpen,
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface CBTMockTestProps {
  chapter: Chapter;
  questionsOverride?: (PYQQuestion & { subject?: string })[];
  timeLimitSecondsOverride?: number;
  testTitleOverride?: string;
  isFullJeeMock?: boolean;
  onFinishTest: (session: CBTTestSession) => void;
  onExitTest: () => void;
  onSelectTopic: (topicId: string) => void;
}

type PaletteStatus =
  | 'not_visited'
  | 'not_answered'
  | 'answered'
  | 'marked_for_review'
  | 'answered_and_marked';

export const CBTMockTest: React.FC<CBTMockTestProps> = ({
  chapter,
  questionsOverride,
  timeLimitSecondsOverride,
  testTitleOverride,
  isFullJeeMock = false,
  onFinishTest,
  onExitTest,
  onSelectTopic,
}) => {
  const allQuestions: (PYQQuestion & { subject?: string })[] =
    questionsOverride && questionsOverride.length > 0
      ? questionsOverride
      : chapter.topics.flatMap((t) => t.pyqs);

  const initialSeconds = timeLimitSecondsOverride ?? allQuestions.length * 120;

  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number | undefined>>({});
  const [numericalAnswers, setNumericalAnswers] = useState<Record<string, string>>({});
  const [questionStatuses, setQuestionStatuses] = useState<Record<string, PaletteStatus>>({});
  const [timeLeftSeconds, setTimeLeftSeconds] = useState<number>(initialSeconds);
  const [isTestSubmitted, setIsTestSubmitted] = useState<boolean>(false);
  const [showSubmitModal, setShowSubmitModal] = useState<boolean>(false);
  const [showQuestionPaperModal, setShowQuestionPaperModal] = useState<boolean>(false);
  const [showSolutionsReview, setShowSolutionsReview] = useState<boolean>(false);
  const [testResult, setTestResult] = useState<CBTTestSession | null>(null);

  const currentQ = allQuestions[currentIndex];

  // Initialize first question as not_answered if not visited
  useEffect(() => {
    if (currentQ && !questionStatuses[currentQ.id]) {
      setQuestionStatuses((prev) => ({
        ...prev,
        [currentQ.id]: 'not_answered',
      }));
    }
  }, [currentIndex, currentQ]);

  // Countdown Timer
  useEffect(() => {
    if (isTestSubmitted) return;

    const interval = setInterval(() => {
      setTimeLeftSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          handleSubmitTest();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isTestSubmitted]);

  // Format time mm:ss
  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const s = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // Switch Question & Mark status
  const goToQuestion = (idx: number) => {
    if (idx < 0 || idx >= allQuestions.length) return;
    const targetQ = allQuestions[idx];
    if (!questionStatuses[targetQ.id]) {
      setQuestionStatuses((prev) => ({
        ...prev,
        [targetQ.id]: 'not_answered',
      }));
    }
    setCurrentIndex(idx);
  };

  const handleSaveAndNext = () => {
    const isAnswered =
      currentQ.type === 'mcq'
        ? selectedAnswers[currentQ.id] !== undefined
        : !!numericalAnswers[currentQ.id]?.trim();

    setQuestionStatuses((prev) => ({
      ...prev,
      [currentQ.id]: isAnswered ? 'answered' : 'not_answered',
    }));

    if (currentIndex < allQuestions.length - 1) {
      goToQuestion(currentIndex + 1);
    }
  };

  const handleMarkForReviewAndNext = () => {
    const isAnswered =
      currentQ.type === 'mcq'
        ? selectedAnswers[currentQ.id] !== undefined
        : !!numericalAnswers[currentQ.id]?.trim();

    setQuestionStatuses((prev) => ({
      ...prev,
      [currentQ.id]: isAnswered ? 'answered_and_marked' : 'marked_for_review',
    }));

    if (currentIndex < allQuestions.length - 1) {
      goToQuestion(currentIndex + 1);
    }
  };

  const handleClearResponse = () => {
    if (currentQ.type === 'mcq') {
      setSelectedAnswers((prev) => ({
        ...prev,
        [currentQ.id]: undefined,
      }));
    } else {
      setNumericalAnswers((prev) => ({
        ...prev,
        [currentQ.id]: '',
      }));
    }
    setQuestionStatuses((prev) => ({
      ...prev,
      [currentQ.id]: 'not_answered',
    }));
  };

  const handleSubmitTest = () => {
    setShowSubmitModal(false);
    setIsTestSubmitted(true);

    let score = 0;
    let correctCount = 0;
    let incorrectCount = 0;
    let unattemptedCount = 0;

    const topicStatsMap: Record<
      string,
      { total: number; correct: number; incorrect: number; unattempted: number; topicName: string }
    > = {};

    chapter.topics.forEach((t) => {
      if (allQuestions.some((q) => q.topicId === t.id)) {
        topicStatsMap[t.id] = {
          total: 0,
          correct: 0,
          incorrect: 0,
          unattempted: 0,
          topicName: t.title,
        };
      }
    });

    const questionResponses: CBTTestSession['questionResponses'] = {};

    allQuestions.forEach((q) => {
      const status = questionStatuses[q.id] || 'not_visited';
      const isEvaluable =
        status === 'answered' || status === 'answered_and_marked';

      let isCorrect = false;
      let hasAttempted = false;

      if (q.type === 'mcq') {
        const userChoice = selectedAnswers[q.id];
        if (userChoice !== undefined && isEvaluable) {
          hasAttempted = true;
          if (q.isBonus || q.correctOptionIndex === null || q.correctOptionIndex === undefined) {
            isCorrect = true;
          } else if (userChoice === q.correctOptionIndex) {
            isCorrect = true;
          }
        }
      } else {
        const numStr = numericalAnswers[q.id]?.trim();
        if (numStr && isEvaluable) {
          const val = parseFloat(numStr);
          if (!isNaN(val)) {
            if (q.numericalAnswer !== null && q.numericalAnswer !== undefined) {
              hasAttempted = true;
              const target = q.numericalAnswer;
              const tol = q.numericalTolerance ?? 0.05;
              if (Math.abs(val - target) <= tol) {
                isCorrect = true;
              }
            }
          }
        }
      }

      if (!topicStatsMap[q.topicId]) {
        topicStatsMap[q.topicId] = {
          total: 0,
          correct: 0,
          incorrect: 0,
          unattempted: 0,
          topicName: q.topicName || 'General',
        };
      }

      if (hasAttempted) {
        if (isCorrect) {
          score += 4;
          correctCount++;
          topicStatsMap[q.topicId].correct++;
        } else {
          if (q.type === 'mcq') {
            score -= 1; // -1 for wrong MCQ
          }
          incorrectCount++;
          topicStatsMap[q.topicId].incorrect++;
        }
      } else {
        unattemptedCount++;
        topicStatsMap[q.topicId].unattempted++;
      }
      topicStatsMap[q.topicId].total++;

      questionResponses[q.id] = {
        status,
        selectedOption: selectedAnswers[q.id],
        numericalInput: numericalAnswers[q.id],
        isCorrect: hasAttempted ? isCorrect : undefined,
      };
    });

    const maxScore = allQuestions.length * 4;
    const accuracy =
      correctCount + incorrectCount > 0
        ? Math.round((correctCount / (correctCount + incorrectCount)) * 100)
        : 0;

    const topicBreakdown = Object.entries(topicStatsMap).map(([topicId, stats]) => {
      const topicAcc =
        stats.correct + stats.incorrect > 0
          ? Math.round((stats.correct / (stats.correct + stats.incorrect)) * 100)
          : 0;

      let status: 'Mastered' | 'Needs Practice' | 'Critical Weakness' = 'Needs Practice';
      if (stats.correct === stats.total && stats.total > 0) status = 'Mastered';
      else if (stats.incorrect > stats.correct || stats.correct === 0) status = 'Critical Weakness';

      return {
        topicId,
        topicName: stats.topicName,
        total: stats.total,
        correct: stats.correct,
        incorrect: stats.incorrect,
        unattempted: stats.unattempted,
        accuracy: topicAcc,
        status,
      };
    });

    const session: CBTTestSession = {
      id: `cbt-${Date.now()}`,
      chapterId: chapter.id,
      chapterTitle: testTitleOverride || chapter.title,
      startedAt: new Date().toISOString(),
      completedAt: new Date().toISOString(),
      totalTimeSeconds: initialSeconds,
      timeSpentSeconds: initialSeconds - timeLeftSeconds,
      score,
      maxScore,
      correctCount,
      incorrectCount,
      unattemptedCount,
      accuracy,
      topicBreakdown,
      questionResponses,
    };

    setTestResult(session);
    onFinishTest(session);

    // Confetti celebration if positive score!
    if (score > 0) {
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
        });
      } catch {}
    }
  };

  // Status Counts for NTA Palette Legend
  const answeredCount = Object.values(questionStatuses).filter(
    (s) => s === 'answered'
  ).length;
  const notAnsweredCount = Object.values(questionStatuses).filter(
    (s) => s === 'not_answered'
  ).length;
  const notVisitedCount =
    allQuestions.length -
    Object.keys(questionStatuses).length;
  const markedReviewCount = Object.values(questionStatuses).filter(
    (s) => s === 'marked_for_review'
  ).length;
  const answeredMarkedCount = Object.values(questionStatuses).filter(
    (s) => s === 'answered_and_marked'
  ).length;

  // Render Post-Test Result & Topic-Level Diagnostic
  if (isTestSubmitted && testResult) {
    return (
      <div className="max-w-4xl mx-auto space-y-8 py-6">
        {/* Result Score Banner */}
        <div className="bg-gradient-to-br from-slate-900 to-indigo-950 border border-slate-700/80 rounded-2xl p-6 sm:p-8 shadow-2xl text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/30 text-jee-cyan text-xs font-bold uppercase tracking-wider">
            <Award className="w-4 h-4 text-amber-400" />
            NTA CBT Chapter Test Analysis
          </div>

          <h2 className="text-3xl sm:text-4xl font-black text-white">
            Score: <span className={testResult.score >= 0 ? 'text-emerald-400' : 'text-rose-400'}>{testResult.score}</span>
            <span className="text-slate-400 text-xl font-normal"> / {testResult.maxScore}</span>
          </h2>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl mx-auto pt-4 text-center">
            <div className="p-3 rounded-xl bg-slate-950/70 border border-emerald-500/30">
              <div className="text-xl font-extrabold text-emerald-400">+{testResult.correctCount * 4}</div>
              <div className="text-xs text-slate-400">{testResult.correctCount} Correct</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-950/70 border border-rose-500/30">
              <div className="text-xl font-extrabold text-rose-400">-{testResult.incorrectCount}</div>
              <div className="text-xs text-slate-400">{testResult.incorrectCount} Incorrect</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-700">
              <div className="text-xl font-extrabold text-slate-300">0</div>
              <div className="text-xs text-slate-400">{testResult.unattemptedCount} Unattempted</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-950/70 border border-amber-500/30">
              <div className="text-xl font-extrabold text-amber-300">{testResult.accuracy}%</div>
              <div className="text-xs text-slate-400">Accuracy</div>
            </div>
          </div>
        </div>

        {/* Prescriptive Topic-Level Diagnostic */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-jee-cyan" />
              <span>NCERT Topic-by-Topic Diagnostic Report</span>
            </h3>
            <span className="text-xs text-slate-400">Prescriptive revision map</span>
          </div>

          <div className="space-y-3">
            {testResult.topicBreakdown.map((t) => (
              <div
                key={t.topicId}
                className="p-4 sm:p-5 rounded-xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-extrabold uppercase ${
                        t.status === 'Mastered'
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                          : t.status === 'Needs Practice'
                          ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                          : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                      }`}
                    >
                      {t.status}
                    </span>
                    <span className="text-xs text-slate-400">
                      {t.correct} / {t.total} Correct ({t.accuracy}% Accuracy)
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-100">{t.topicName}</h4>
                </div>

                <button
                  onClick={() => onSelectTopic(t.topicId)}
                  className="px-4 py-2 rounded-lg bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 border border-blue-500/30 text-xs font-semibold flex items-center gap-1.5 transition-colors shrink-0"
                >
                  <span>Revise This Topic</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Post-Test Solutions Review & Exit */}
        <div className="flex flex-wrap justify-center gap-3 pt-4">
          <button
            onClick={() => setShowSolutionsReview(!showSolutionsReview)}
            className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold uppercase tracking-wider transition-colors"
          >
            {showSolutionsReview
              ? 'Hide Solutions Review'
              : `Review All ${allQuestions.length} Questions & Solutions`}
          </button>
          <button
            onClick={onExitTest}
            className="px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold uppercase tracking-wider transition-colors"
          >
            Return to Chapter Overview & PYQ Vault
          </button>
        </div>

        {showSolutionsReview && (
          <div className="space-y-4 pt-4">
            {allQuestions.map((q, idx) => {
              const resp = testResult.questionResponses[q.id];
              return (
                <div
                  key={q.id}
                  className={`p-5 rounded-xl bg-slate-900 border space-y-3 ${
                    resp?.isCorrect === true
                      ? 'border-emerald-500/40'
                      : resp?.isCorrect === false
                      ? 'border-rose-500/40'
                      : 'border-slate-800'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-white">
                      Q{idx + 1} • {q.exam.formattedExam}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded font-bold uppercase text-[10px] ${
                        resp?.isCorrect === true
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : resp?.isCorrect === false
                          ? 'bg-rose-500/20 text-rose-300'
                          : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {resp?.isCorrect === true
                        ? 'Correct (+4)'
                        : resp?.isCorrect === false
                        ? q.type === 'mcq'
                          ? 'Wrong (-1)'
                          : 'Wrong (0)'
                        : 'Unattempted'}
                    </span>
                  </div>
                  <MathRenderer content={q.question} className="text-sm text-slate-200" />
                  <div className="text-xs text-emerald-300 font-semibold">
                    {q.type === 'mcq' && q.correctOptionIndex !== null && q.correctOptionIndex !== undefined
                      ? `Correct Option: (${String.fromCharCode(65 + q.correctOptionIndex)})`
                      : q.numericalAnswer !== null && q.numericalAnswer !== undefined
                      ? `Correct Numerical Answer: ${q.numericalAnswer}`
                      : 'See solution below'}
                  </div>
                  <div className="p-3.5 rounded-lg bg-slate-950 border border-slate-800">
                    <MathRenderer content={q.explanation} className="text-xs text-slate-300" />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="bg-slate-950 text-slate-100 min-h-screen flex flex-col -m-6 p-4 sm:p-6 select-none font-sans">
      {/* Top NTA CBT Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 flex flex-wrap items-center justify-between gap-3 shadow-md mb-4">
        <div>
          <span className="text-xs font-mono font-bold text-jee-cyan uppercase tracking-wider">
            {isFullJeeMock ? 'NTA JEE Main Full Mock (75 Qs • 180 Min)' : 'NTA JEE Mains Real CBT Engine'}
          </span>
          <h2 className="text-sm font-extrabold text-white truncate max-w-md">
            {testTitleOverride || `${chapter.title} • Timed CBT Mock`}
          </h2>
        </div>

        {/* Full JEE Mock Subject Section Tabs */}
        {isFullJeeMock && (
          <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-lg border border-slate-800">
            {(['physics', 'chemistry', 'mathematics'] as const).map((sub) => {
              const firstIdx = allQuestions.findIndex((q) => q.subject === sub);
              if (firstIdx === -1) return null;
              const isActiveSec = currentQ?.subject === sub;
              return (
                <button
                  key={sub}
                  onClick={() => goToQuestion(firstIdx)}
                  className={`px-3 py-1 rounded-md text-xs font-bold capitalize transition-colors ${
                    isActiveSec
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {sub}
                </button>
              );
            })}
          </div>
        )}

        <div className="flex items-center gap-4">
          {/* Live Countdown Timer */}
          <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-slate-950 border border-slate-700 font-mono text-sm font-bold text-amber-300">
            <Clock className="w-4 h-4 text-amber-400" />
            <span>Time Left: {formatTime(timeLeftSeconds)}</span>
          </div>

          <button
            onClick={() => setShowQuestionPaperModal(true)}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Question Paper</span>
          </button>

          <button
            onClick={() => setShowSubmitModal(true)}
            className="px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold uppercase tracking-wider shadow-sm transition-all"
          >
            Submit Test
          </button>
        </div>
      </div>

      {/* Main CBT Workspace: Split View */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-4 gap-4">
        {/* Left Column: Question Area (3 cols) */}
        <div className="lg:col-span-3 flex flex-col bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-lg">
          {/* Question Meta Bar */}
          <div className="px-5 py-3 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="font-bold text-white text-sm">
                Question {currentIndex + 1} of {allQuestions.length}
              </span>
              <span className="text-xs text-slate-400">
                ({currentQ.exam.formattedExam})
              </span>
            </div>

            <div className="flex items-center gap-2 text-xs font-medium">
              <span className="text-emerald-400 font-bold">+4.0</span>
              <span className="text-slate-500">|</span>
              <span className="text-rose-400 font-bold">{currentQ.type === 'mcq' ? '-1.0' : '0.0'}</span>
            </div>
          </div>

          {/* Question Text & Diagram */}
          <div className="p-6 overflow-y-auto flex-1 space-y-5">
            <MathRenderer content={currentQ.question} className="text-[15px] text-slate-100 font-medium" />

            {currentQ.diagramSvg && (
              <div
                className="my-4 p-4 rounded-xl bg-slate-950/80 border border-slate-800 flex justify-center"
                dangerouslySetInnerHTML={{ __html: currentQ.diagramSvg }}
              />
            )}

            {/* MCQ Options */}
            {currentQ.type === 'mcq' && currentQ.options && (
              <div className="space-y-3 pt-2">
                {currentQ.options.map((opt, optIdx) => {
                  const isChecked = selectedAnswers[currentQ.id] === optIdx;
                  return (
                    <label
                      key={optIdx}
                      onClick={() =>
                        setSelectedAnswers((prev) => ({
                          ...prev,
                          [currentQ.id]: optIdx,
                        }))
                      }
                      className={`flex items-start gap-3 p-3.5 rounded-xl border text-sm cursor-pointer transition-all ${
                        isChecked
                          ? 'bg-blue-600/20 border-jee-cyan text-white shadow-sm'
                          : 'bg-slate-950/40 border-slate-800 hover:bg-slate-800/40 text-slate-300'
                      }`}
                    >
                      <input
                        type="radio"
                        name={`q-${currentQ.id}`}
                        checked={isChecked}
                        onChange={() => {}}
                        className="mt-1 text-blue-600 focus:ring-blue-500"
                      />
                      <span className="font-mono text-xs font-bold text-slate-400">
                        ({String.fromCharCode(65 + optIdx)})
                      </span>
                      <div className="flex-1">
                        <MathRenderer content={opt} inline />
                      </div>
                    </label>
                  );
                })}
              </div>
            )}

            {/* Numerical Answer Field */}
            {currentQ.type === 'numerical' && (
              <div className="pt-2 max-w-sm">
                <label className="block text-xs font-semibold text-slate-300 mb-2">
                  Enter Your Numerical Answer:
                </label>
                <input
                  type="number"
                  step="any"
                  value={numericalAnswers[currentQ.id] || ''}
                  onChange={(e) =>
                    setNumericalAnswers((prev) => ({
                      ...prev,
                      [currentQ.id]: e.target.value,
                    }))
                  }
                  placeholder="e.g. 22.5"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-base text-white font-mono focus:outline-none focus:border-jee-cyan"
                />
              </div>
            )}
          </div>

          {/* Bottom Action Footer (NTA Exam Buttons) */}
          <div className="px-5 py-4 bg-slate-950 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                onClick={handleSaveAndNext}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold uppercase tracking-wider shadow-sm transition-all"
              >
                Save & Next
              </button>
              <button
                onClick={handleClearResponse}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-all"
              >
                Clear Response
              </button>
              <button
                onClick={handleMarkForReviewAndNext}
                className="px-4 py-2.5 rounded-xl bg-purple-600/30 hover:bg-purple-600/40 text-purple-300 border border-purple-500/40 text-xs font-semibold transition-all"
              >
                Mark for Review & Next
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                disabled={currentIndex === 0}
                onClick={() => goToQuestion(currentIndex - 1)}
                className="px-4 py-2.5 rounded-xl bg-slate-800 disabled:opacity-30 disabled:cursor-not-allowed text-slate-300 hover:bg-slate-700 text-xs font-semibold flex items-center gap-1"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>
              <button
                disabled={currentIndex === allQuestions.length - 1}
                onClick={() => goToQuestion(currentIndex + 1)}
                className="px-4 py-2.5 rounded-xl bg-slate-800 disabled:opacity-30 disabled:cursor-not-allowed text-slate-300 hover:bg-slate-700 text-xs font-semibold flex items-center gap-1"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: NTA Question Palette & Legend (1 col) */}
        <div className="flex flex-col bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-lg space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Question Palette
          </h3>

          {/* Palette Legend */}
          <div className="grid grid-cols-2 gap-2 text-[11px] pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded bg-emerald-600 text-white font-bold flex items-center justify-center text-[10px]">
                {answeredCount}
              </span>
              <span className="text-slate-300">Answered</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded bg-rose-600 text-white font-bold flex items-center justify-center text-[10px]">
                {notAnsweredCount}
              </span>
              <span className="text-slate-300">Not Answered</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded bg-slate-700 text-slate-300 font-bold flex items-center justify-center text-[10px]">
                {notVisitedCount}
              </span>
              <span className="text-slate-400">Not Visited</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-purple-600 text-white font-bold flex items-center justify-center text-[10px]">
                {markedReviewCount}
              </span>
              <span className="text-slate-300">Marked Review</span>
            </div>
            <div className="col-span-2 flex items-center gap-2 pt-1">
              <span className="w-5 h-5 rounded-full bg-purple-600 text-white font-bold flex items-center justify-center text-[10px] relative">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 absolute -bottom-0.5 -right-0.5"></span>
                {answeredMarkedCount}
              </span>
              <span className="text-slate-300">Ans & Marked for Review</span>
            </div>
          </div>

          {/* Question Grid Buttons */}
          <div className="grid grid-cols-5 gap-2 overflow-y-auto max-h-72 p-1">
            {allQuestions.map((q, idx) => {
              const status = questionStatuses[q.id] || 'not_visited';
              const isCurrent = idx === currentIndex;

              let btnStyle = 'bg-slate-800 text-slate-400 border-slate-700'; // not visited
              if (status === 'answered') {
                btnStyle = 'bg-emerald-600 text-white border-emerald-500 font-bold';
              } else if (status === 'not_answered') {
                btnStyle = 'bg-rose-600 text-white border-rose-500 font-bold';
              } else if (status === 'marked_for_review') {
                btnStyle = 'bg-purple-600 text-white rounded-full border-purple-400 font-bold';
              } else if (status === 'answered_and_marked') {
                btnStyle = 'bg-purple-600 text-white rounded-full border-emerald-400 font-bold ring-2 ring-emerald-400/50';
              }

              return (
                <button
                  key={q.id}
                  onClick={() => goToQuestion(idx)}
                  className={`w-9 h-9 rounded-lg border text-xs flex items-center justify-center transition-all ${btnStyle} ${
                    isCurrent ? 'ring-2 ring-sky-400 shadow-md' : ''
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div className="pt-4 border-t border-slate-800 space-y-2">
            <button
              onClick={() => setShowSubmitModal(true)}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold uppercase tracking-wider shadow-lg shadow-emerald-950 transition-all"
            >
              Submit Full CBT Test
            </button>
            <button
              onClick={onExitTest}
              className="w-full py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 text-xs font-semibold transition-colors"
            >
              Cancel & Exit Test
            </button>
          </div>
        </div>
      </div>

      {/* Confirmation Submit Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 space-y-5 shadow-2xl">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-400" />
              <span>Submit Examination?</span>
            </h3>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2 text-xs">
              <div className="flex justify-between text-slate-300">
                <span>Total Questions:</span>
                <span className="font-bold text-white">{allQuestions.length}</span>
              </div>
              <div className="flex justify-between text-emerald-400">
                <span>Answered Questions:</span>
                <span className="font-bold">{answeredCount + answeredMarkedCount}</span>
              </div>
              <div className="flex justify-between text-rose-400">
                <span>Not Answered:</span>
                <span className="font-bold">{notAnsweredCount}</span>
              </div>
              <div className="flex justify-between text-purple-400">
                <span>Marked for Review:</span>
                <span className="font-bold">{markedReviewCount}</span>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              Are you sure you want to end this test session? Your score and topic-level accuracy diagnostic will be compiled immediately.
            </p>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                onClick={() => setShowSubmitModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
              >
                Resume Test
              </button>
              <button
                onClick={handleSubmitTest}
                className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold uppercase tracking-wider"
              >
                Yes, Submit
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Full Question Paper Modal */}
      {showQuestionPaperModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-3xl w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden">
            <div className="px-6 py-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <FileText className="w-4 h-4 text-jee-cyan" />
                <span>Entire Chapter Question Paper Preview</span>
              </h3>
              <button
                onClick={() => setShowQuestionPaperModal(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-6">
              {allQuestions.map((q, idx) => (
                <div key={q.id} className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="font-bold text-white">Q{idx + 1}</span>
                    <span>{q.exam.formattedExam}</span>
                  </div>
                  <MathRenderer content={q.question} className="text-sm text-slate-200" />
                  {q.type === 'mcq' && q.options && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-xs">
                      {q.options.map((opt, oIdx) => (
                        <div key={oIdx} className="p-2 rounded bg-slate-900 border border-slate-800 text-slate-300 flex items-center gap-2">
                          <span className="font-mono font-bold text-slate-400">({String.fromCharCode(65 + oIdx)})</span>
                          <MathRenderer content={opt} inline />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
