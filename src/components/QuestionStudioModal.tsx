'use client';

import React, { useMemo, useRef, useState } from 'react';
import {
  Sparkles,
  Shuffle,
  X,
  Bot,
  ShieldCheck,
  Loader2,
  SlidersHorizontal,
  CheckCircle2,
  Wrench,
  BookOpen,
  AlertCircle,
  RefreshCw,
  Square,
} from 'lucide-react';
import { COMPLETE_SYLLABUS } from '../data/syllabusIndex';
import {
  Difficulty,
  PYQQuestion,
  QuestionType,
  SubjectId,
  UserAnswerRecord,
  UserProgressState,
} from '../types/jee';
import { PYQCard } from './PYQCard';

type StudioMode = 'random-pyq' | 'ai-expected';
type YearPool = 'recent' | 'latest' | 'all';
type AttemptFilter = 'all' | 'unsolved' | 'mistakes';

interface QuestionStudioModalProps {
  initialSubject: SubjectId;
  initialChapterId: string;
  initialTopicId?: string | 'assessment';
  progressState: UserProgressState;
  onRecordAnswer: (record: UserAnswerRecord) => void;
  onToggleBookmark: (questionId: string, question?: PYQQuestion) => void;
  onQuestionsLoaded?: (questions: PYQQuestion[]) => void;
  onClose: () => void;
}

interface AiStats {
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
}

export const QuestionStudioModal: React.FC<QuestionStudioModalProps> = ({
  initialSubject,
  initialChapterId,
  initialTopicId,
  progressState,
  onRecordAnswer,
  onToggleBookmark,
  onQuestionsLoaded,
  onClose,
}) => {
  const [mode, setMode] = useState<StudioMode>('random-pyq');

  // Shared cascading selectors
  const [subject, setSubject] = useState<SubjectId>(initialSubject);
  const [chapterId, setChapterId] = useState<string>(initialChapterId);
  const [topicId, setTopicId] = useState<string>(
    initialTopicId && initialTopicId !== 'assessment' ? initialTopicId : 'all'
  );
  const [subtopic, setSubtopic] = useState<string>('all');

  // Filters
  const [difficulty, setDifficulty] = useState<Difficulty | 'all'>('all');
  const [questionType, setQuestionType] = useState<QuestionType | 'all'>('all');
  const [yearPool, setYearPool] = useState<YearPool>('recent');
  const [attemptFilter, setAttemptFilter] = useState<AttemptFilter>('all');
  const [count, setCount] = useState<number>(5);

  // Results & Loading state
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [questions, setQuestions] = useState<PYQQuestion[]>([]);
  const [randomMeta, setRandomMeta] = useState<{
    totalMatchedPool: number;
    usedFallback: boolean;
  } | null>(null);
  const [aiStats, setAiStats] = useState<AiStats | null>(null);
  const [auditDetails, setAuditDetails] = useState<
    Record<string, { status: 'verified' | 'repaired'; note: string }>
  >({});
  const [batchProgress, setBatchProgress] = useState<{
    batchNumber: number;
    targetCount: number;
    readyCount: number;
  } | null>(null);
  const stopRequestedRef = useRef<boolean>(false);
  const abortControllerRef = useRef<AbortController | null>(null);

  const subjectChapters = useMemo(
    () => COMPLETE_SYLLABUS.filter((c) => c.subject === subject),
    [subject]
  );

  const selectedChapter = useMemo(
    () => subjectChapters.find((c) => c.id === chapterId),
    [subjectChapters, chapterId]
  );

  const chapterTopics = useMemo(
    () => selectedChapter?.topics || [],
    [selectedChapter]
  );

  const selectedTopic = useMemo(
    () => chapterTopics.find((t) => t.id === topicId),
    [chapterTopics, topicId]
  );

  const availableSubtopics = useMemo(() => {
    if (selectedTopic) return selectedTopic.subtopics || [];
    if (selectedChapter) {
      return Array.from(
        new Set(selectedChapter.topics.flatMap((t) => t.subtopics || []))
      );
    }
    return [];
  }, [selectedTopic, selectedChapter]);

  const handleSubjectChange = (newSubject: SubjectId) => {
    setSubject(newSubject);
    const firstChapter = COMPLETE_SYLLABUS.find((c) => c.subject === newSubject);
    setChapterId(firstChapter?.id || 'all');
    setTopicId('all');
    setSubtopic('all');
  };

  const handleChapterChange = (newChapterId: string) => {
    setChapterId(newChapterId);
    setTopicId('all');
    setSubtopic('all');
  };

  const handleTopicChange = (newTopicId: string) => {
    setTopicId(newTopicId);
    setSubtopic('all');
  };

  const handleSwitchMode = (nextMode: StudioMode) => {
    setMode(nextMode);
    setErrorMsg(null);
    if (nextMode === 'ai-expected') {
      if (chapterId === 'all' && subjectChapters[0]) {
        setChapterId(subjectChapters[0].id);
      }
    }
  };

  const handleStopAiGeneration = () => {
    stopRequestedRef.current = true;
    abortControllerRef.current?.abort();
  };

  const handleGenerateOrFetch = async () => {
    setIsLoading(true);
    setErrorMsg(null);
    stopRequestedRef.current = false;
    setBatchProgress(null);

    try {
      if (mode === 'random-pyq') {
        const excludeIds =
          attemptFilter === 'unsolved'
            ? Object.keys(progressState.answeredQuestions)
            : undefined;
        const onlyIds =
          attemptFilter === 'mistakes'
            ? progressState.mistakeQuestionIds
            : undefined;

        if (attemptFilter === 'mistakes' && (!onlyIds || onlyIds.length === 0)) {
          setErrorMsg('You have zero questions in your Mistake Notebook right now.');
          setQuestions([]);
          setIsLoading(false);
          return;
        }

        const res = await fetch('/api/random-pyqs', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            subject,
            chapterId,
            topicTitle: selectedTopic?.title,
            subtopic: subtopic !== 'all' ? subtopic : undefined,
            difficulty,
            questionType,
            yearPool,
            count,
            excludeIds,
            onlyIds,
          }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Failed to load random PYQs');

        const loaded: PYQQuestion[] = data.questions || [];
        setQuestions(loaded);
        setRandomMeta({
          totalMatchedPool: data.totalMatchedPool ?? loaded.length,
          usedFallback: Boolean(data.usedFallbackToChapterPool),
        });
        setAiStats(null);
        setAuditDetails({});
        if (loaded.length === 0) {
          setErrorMsg(
            'No PYQs matched this exact filter combination. Try switching Year Era to "All Years" or Difficulty to "All".'
          );
        } else {
          onQuestionsLoaded?.(loaded);
        }
      } else {
        const targetChapterId =
          chapterId !== 'all' ? chapterId : subjectChapters[0]?.id;
        if (!targetChapterId) {
          throw new Error('Select a chapter to generate expected questions.');
        }

        const targetCount = Math.min(Math.max(count, 1), 30);
        const maxBatches = targetCount <= 5 ? 1 : Math.ceil(targetCount / 2) + 2;

        let collected: PYQQuestion[] = [];
        let mergedAudit: Record<string, { status: 'verified' | 'repaired'; note: string }> = {};
        let cumulativeStats: AiStats = {
          requestedCount: targetCount,
          draftedCount: 0,
          verifiedCount: 0,
          repairedCount: 0,
          rejectedCount: 0,
          generatorModel: 'gemini-3.1-flash-lite',
          verifierModel: 'gemini-3.1-flash-lite',
          generatorLatencyMs: 0,
          verifierLatencyMs: 0,
          anchorPyqCount: 0,
        };

        setQuestions([]);
        setAiStats(null);
        setAuditDetails({});
        setRandomMeta(null);

        for (let b = 0; b < maxBatches && collected.length < targetCount; b++) {
          if (stopRequestedRef.current) break;

          const remaining = targetCount - collected.length;
          const chunkCount = Math.min(5, remaining);
          setBatchProgress({
            batchNumber: b + 1,
            targetCount,
            readyCount: collected.length,
          });

          const controller = new AbortController();
          abortControllerRef.current = controller;

          try {
            const res = await fetch('/api/generate-questions', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              signal: controller.signal,
              body: JSON.stringify({
                subject,
                chapterId: targetChapterId,
                topicId: topicId !== 'all' ? topicId : undefined,
                topicTitle: selectedTopic?.title,
                subtopic: subtopic !== 'all' ? subtopic : undefined,
                difficulty: difficulty === 'all' ? 'mixed' : difficulty,
                questionType: questionType === 'all' ? 'mixed' : questionType,
                count: chunkCount,
                avoidConcepts: collected.map((q) => `${q.keyConcept}: ${q.question.slice(0, 70)}`),
              }),
            });

            const data = await res.json();
            if (!res.ok) {
              throw new Error(data.error || 'Gemini question generation failed');
            }

            const batchQs: PYQQuestion[] = data.questions || [];
            const batchStats = data.stats || {};
            const batchAudit = data.auditDetails || {};

            const roomLeft = targetCount - collected.length;
            const acceptedBatch = batchQs.slice(0, roomLeft);

            collected = [...collected, ...acceptedBatch];
            mergedAudit = { ...mergedAudit, ...batchAudit };
            cumulativeStats = {
              requestedCount: targetCount,
              draftedCount: cumulativeStats.draftedCount + (batchStats.draftedCount || 0),
              verifiedCount: cumulativeStats.verifiedCount + (batchStats.verifiedCount || 0),
              repairedCount: cumulativeStats.repairedCount + (batchStats.repairedCount || 0),
              rejectedCount: cumulativeStats.rejectedCount + (batchStats.rejectedCount || 0),
              generatorModel: batchStats.generatorModel || cumulativeStats.generatorModel,
              verifierModel: batchStats.verifierModel || cumulativeStats.verifierModel,
              generatorLatencyMs:
                cumulativeStats.generatorLatencyMs + (batchStats.generatorLatencyMs || 0),
              verifierLatencyMs:
                cumulativeStats.verifierLatencyMs + (batchStats.verifierLatencyMs || 0),
              anchorPyqCount: batchStats.anchorPyqCount || cumulativeStats.anchorPyqCount,
            };

            setQuestions(collected);
            setAiStats(cumulativeStats);
            setAuditDetails(mergedAudit);
            setBatchProgress({
              batchNumber: b + 1,
              targetCount,
              readyCount: collected.length,
            });
            if (acceptedBatch.length > 0) {
              onQuestionsLoaded?.(acceptedBatch);
            }
          } catch (batchErr: any) {
            if (batchErr?.name === 'AbortError' || stopRequestedRef.current) {
              break;
            }
            if (collected.length > 0) {
              setErrorMsg(
                `Stopped after ${collected.length} questions due to API limit: ${batchErr?.message || 'Error'}`
              );
              break;
            }
            throw batchErr;
          }
        }

        if (collected.length === 0 && !stopRequestedRef.current) {
          setErrorMsg(
            'Our Blind Verifier Agent rejected all drafted candidates for safety. Please click Generate again.'
          );
        }
      }
    } catch (err: any) {
      if (err?.name !== 'AbortError') {
        setErrorMsg(err?.message || 'Unexpected error occurred.');
      }
    } finally {
      abortControllerRef.current = null;
      setBatchProgress(null);
      setIsLoading(false);
    }
  };

  // Live session score stats on currently loaded set
  const sessionStats = useMemo(() => {
    let attempted = 0;
    let correct = 0;
    let netMarks = 0;
    for (const q of questions) {
      const rec = progressState.answeredQuestions[q.id];
      if (rec) {
        attempted++;
        if (rec.isCorrect) {
          correct++;
          netMarks += 4;
        } else {
          netMarks -= q.type === 'mcq' ? 1 : 0;
        }
      }
    }
    return { attempted, correct, netMarks };
  }, [questions, progressState.answeredQuestions]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 backdrop-blur-md p-3 sm:p-6">
      <div className="w-full max-w-6xl max-h-[92vh] bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-5 sm:px-6 py-4 border-b border-slate-800 bg-slate-950/70 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-500/30 flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4 text-jee-cyan" />
            </div>
            <div className="min-w-0">
              <h2 className="text-base sm:text-lg font-extrabold text-white truncate">
                PrepDeck Question Studio
              </h2>
              <p className="text-xs text-slate-400 truncate">
                Choose Random Real PYQs or Gemini 2-Agent AI Expected Questions by Chapter, Topic & Sub-topic
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            title="Close Question Studio"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
          {/* Option 1 vs Option 2 Mode Selector */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => handleSwitchMode('random-pyq')}
              className={`text-left p-4 rounded-xl border transition-all flex items-start gap-3 ${
                mode === 'random-pyq'
                  ? 'bg-cyan-500/10 border-cyan-500/50 ring-1 ring-cyan-500/30'
                  : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div
                className={`p-2 rounded-lg shrink-0 ${
                  mode === 'random-pyq'
                    ? 'bg-cyan-500/20 text-jee-cyan'
                    : 'bg-slate-800 text-slate-400'
                }`}
              >
                <Shuffle className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm font-bold text-white">
                    Option 1: Random Real PYQs
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-semibold">
                    Instant • 13,121 Archive
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-1">
                  Sample authentic NTA JEE Main questions by chapter, topic, sub-topic, difficulty, year era & unsolved status.
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => handleSwitchMode('ai-expected')}
              className={`text-left p-4 rounded-xl border transition-all flex items-start gap-3 ${
                mode === 'ai-expected'
                  ? 'bg-purple-500/10 border-purple-500/50 ring-1 ring-purple-500/30'
                  : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div
                className={`p-2 rounded-lg shrink-0 ${
                  mode === 'ai-expected'
                    ? 'bg-purple-500/20 text-purple-300'
                    : 'bg-slate-800 text-slate-400'
                }`}
              >
                <Bot className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm font-bold text-white">
                    Option 2: AI Expected Questions
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/35 font-semibold">
                    Gemini 2-Agent Verified
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-1">
                  Generator Agent crafts fresh PYQ-style questions; Blind Verifier Agent independently solves & checks math before showing.
                </p>
              </div>
            </button>
          </div>

          {/* Scope & Filter Control Panel */}
          <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4 space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                <SlidersHorizontal className="w-3.5 h-3.5 text-jee-cyan" />
                <span>Syllabus Scope & Practice Filters</span>
              </div>
              {mode === 'ai-expected' && (
                <div className="flex items-center gap-1.5 text-[11px] text-purple-300 bg-purple-500/10 border border-purple-500/25 px-2.5 py-1 rounded-full">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>
                    Agents: question-generator-agent.md → question-verifier-agent.md
                  </span>
                </div>
              )}
            </div>

            {/* Cascading Subject -> Chapter -> Topic -> Sub-topic */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                  Subject
                </label>
                <select
                  value={subject}
                  onChange={(e) => handleSubjectChange(e.target.value as SubjectId)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-100 focus:outline-none focus:border-jee-cyan"
                >
                  <option value="physics">Physics</option>
                  <option value="chemistry">Chemistry</option>
                  <option value="mathematics">Mathematics</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                  Chapter
                </label>
                <select
                  value={chapterId}
                  onChange={(e) => handleChapterChange(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-100 focus:outline-none focus:border-jee-cyan"
                >
                  {mode === 'random-pyq' && (
                    <option value="all">All {subject} Chapters</option>
                  )}
                  {subjectChapters.map((ch) => (
                    <option key={ch.id} value={ch.id}>
                      {ch.title} ({ch.classLevel === 'class11' ? '11th' : '12th'})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                  Topic
                </label>
                <select
                  value={topicId}
                  onChange={(e) => handleTopicChange(e.target.value)}
                  disabled={chapterId === 'all'}
                  className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-100 focus:outline-none focus:border-jee-cyan disabled:opacity-50"
                >
                  <option value="all">All Topics in Chapter</option>
                  {chapterTopics.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.topicNumber}. {t.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                  Sub-topic
                </label>
                <select
                  value={subtopic}
                  onChange={(e) => setSubtopic(e.target.value)}
                  disabled={chapterId === 'all' || availableSubtopics.length === 0}
                  className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-100 focus:outline-none focus:border-jee-cyan disabled:opacity-50"
                >
                  <option value="all">
                    {availableSubtopics.length > 0
                      ? 'All Sub-topics'
                      : 'N/A'}
                  </option>
                  {availableSubtopics.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Secondary Filters */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-3 items-end">
              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                  Difficulty
                </label>
                <select
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value as Difficulty | 'all')}
                  className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-100 focus:outline-none focus:border-jee-cyan"
                >
                  <option value="all">Mixed / All</option>
                  <option value="easy">Easy</option>
                  <option value="medium">Medium</option>
                  <option value="hard">Hard</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                  Question Type
                </label>
                <select
                  value={questionType}
                  onChange={(e) => setQuestionType(e.target.value as QuestionType | 'all')}
                  className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-100 focus:outline-none focus:border-jee-cyan"
                >
                  <option value="all">Mixed (MCQ + Num)</option>
                  <option value="mcq">Single Correct MCQ</option>
                  <option value="numerical">Numerical Value</option>
                </select>
              </div>

              {mode === 'random-pyq' ? (
                <>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                      Year Era
                    </label>
                    <select
                      value={yearPool}
                      onChange={(e) => setYearPool(e.target.value as YearPool)}
                      className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-100 focus:outline-none focus:border-jee-cyan"
                    >
                      <option value="recent">Recent (2022–2025)</option>
                      <option value="latest">Latest (2024–2025)</option>
                      <option value="all">Full Bank (2016–2025)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                      Progress Filter
                    </label>
                    <select
                      value={attemptFilter}
                      onChange={(e) => setAttemptFilter(e.target.value as AttemptFilter)}
                      className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-100 focus:outline-none focus:border-jee-cyan"
                    >
                      <option value="all">All Questions</option>
                      <option value="unsolved">Unsolved Only</option>
                      <option value="mistakes">Mistakes Only</option>
                    </select>
                  </div>
                </>
              ) : (
                <div className="col-span-1 sm:col-span-2">
                  <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                    Batch Size (AI Verified, up to 30)
                  </label>
                  <select
                    value={count}
                    onChange={(e) => setCount(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-100 focus:outline-none focus:border-purple-400"
                  >
                    <option value={2}>2 Expected Questions (Fastest)</option>
                    <option value={3}>3 Expected Questions (Recommended)</option>
                    <option value={5}>5 Expected Questions (1 Batch)</option>
                    <option value={10}>10 Expected Questions (Auto-Batched)</option>
                    <option value={15}>15 Expected Questions (Auto-Batched)</option>
                    <option value={20}>20 Expected Questions (Auto-Batched)</option>
                    <option value={25}>25 Expected Questions (Auto-Batched)</option>
                    <option value={30}>30 Expected Questions (Full Drill • Auto-Batched)</option>
                  </select>
                </div>
              )}

              {mode === 'random-pyq' && (
                <div>
                  <label className="block text-[11px] font-semibold text-slate-400 mb-1">
                    Count
                  </label>
                  <select
                    value={count}
                    onChange={(e) => setCount(Number(e.target.value))}
                    className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 text-xs text-slate-100 focus:outline-none focus:border-jee-cyan"
                  >
                    <option value={3}>3 Questions</option>
                    <option value={5}>5 Questions</option>
                    <option value={10}>10 Questions</option>
                    <option value={15}>15 Questions</option>
                    <option value={20}>20 Questions</option>
                    <option value={25}>25 Questions</option>
                    <option value={30}>30 Questions</option>
                  </select>
                </div>
              )}

              <div className={mode === 'random-pyq' ? 'col-span-2 sm:col-span-4 lg:col-span-5 flex justify-end' : ''}>
                <button
                  type="button"
                  onClick={handleGenerateOrFetch}
                  disabled={isLoading}
                  className={`w-full sm:w-auto px-5 py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-lg disabled:opacity-60 ${
                    mode === 'ai-expected'
                      ? 'bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white'
                      : 'bg-jee-cyan hover:bg-cyan-400 text-slate-950'
                  }`}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>
                        {mode === 'ai-expected'
                          ? 'Agents Generating & Verifying...'
                          : 'Sampling Random PYQs...'}
                      </span>
                    </>
                  ) : mode === 'ai-expected' ? (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>
                        {questions.length > 0 ? 'Regenerate AI Set' : 'Generate Expected Questions'}
                      </span>
                    </>
                  ) : (
                    <>
                      <RefreshCw className="w-4 h-4" />
                      <span>
                        {questions.length > 0 ? 'Re-roll Random PYQs' : 'Draw Random PYQs'}
                      </span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Pipeline Loading Banner */}
          {isLoading && mode === 'ai-expected' && (
            <div className="p-4 rounded-xl bg-purple-950/30 border border-purple-500/30 flex items-center justify-between gap-3 text-xs text-purple-200">
              <div className="flex items-center gap-3 min-w-0">
                <Loader2 className="w-5 h-5 text-purple-400 animate-spin shrink-0" />
                <div className="min-w-0">
                  <div className="font-bold">
                    Running 2-Agent Gemini Verification Pipeline
                    {batchProgress
                      ? ` • Batch ${batchProgress.batchNumber} (${batchProgress.readyCount} / ${batchProgress.targetCount} Ready)`
                      : ''}
                  </div>
                  <div className="text-purple-300/80 mt-0.5">
                    Pass 1 (<code className="text-purple-200">question-generator-agent.md</code>) drafts fresh PYQ-style questions → Pass 2 (<code className="text-purple-200">question-verifier-agent.md</code>) independently blind-solves each batch & streams them below as they finish.
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={handleStopAiGeneration}
                className="shrink-0 px-3 py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-200 border border-rose-500/40 font-bold flex items-center gap-1.5 transition-colors"
              >
                <Square className="w-3 h-3 fill-rose-300" />
                <span>Stop</span>
              </button>
            </div>
          )}

          {/* Error Banner */}
          {errorMsg && (
            <div className="p-4 rounded-xl bg-rose-950/40 border border-rose-500/40 flex items-start gap-3 text-xs text-rose-200">
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Results Summary Bar */}
          {questions.length > 0 && (
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-xl bg-slate-950/60 border border-slate-800 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                {aiStats ? (
                  <>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {aiStats.verifiedCount} Verified
                    </span>
                    {aiStats.repairedCount > 0 && (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30 font-semibold">
                        <Wrench className="w-3.5 h-3.5" />
                        {aiStats.repairedCount} Repaired by Verifier
                      </span>
                    )}
                    {aiStats.rejectedCount > 0 && (
                      <span className="px-2.5 py-1 rounded-full bg-slate-800 text-slate-400">
                        {aiStats.rejectedCount} Rejected
                      </span>
                    )}
                    <span className="text-slate-400">
                      Gemini: <code className="text-slate-200">{aiStats.generatorModel}</code> ({((aiStats.generatorLatencyMs + aiStats.verifierLatencyMs) / 1000).toFixed(1)}s) • Anchored on {aiStats.anchorPyqCount} PYQs
                    </span>
                  </>
                ) : randomMeta ? (
                  <>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-cyan-500/15 text-jee-cyan border border-cyan-500/30 font-semibold">
                      <BookOpen className="w-3.5 h-3.5" />
                      Showing {questions.length} random PYQs (from {randomMeta.totalMatchedPool} matched)
                    </span>
                    {randomMeta.usedFallback && (
                      <span className="text-amber-300">
                        • Supplemented from broader chapter pool to reach requested count
                      </span>
                    )}
                  </>
                ) : null}
              </div>

              <div className="flex items-center gap-3 font-mono text-xs">
                <span className="text-slate-400">
                  Solved: <strong className="text-white">{sessionStats.attempted}/{questions.length}</strong>
                </span>
                <span className="text-slate-400">
                  Score:{' '}
                  <strong className={sessionStats.netMarks >= 0 ? 'text-emerald-400' : 'text-rose-400'}>
                    {sessionStats.netMarks >= 0 ? `+${sessionStats.netMarks}` : sessionStats.netMarks}
                  </strong>
                </span>
              </div>
            </div>
          )}

          {/* Question Cards */}
          {questions.length > 0 ? (
            <div className="space-y-5">
              {questions.map((q, idx) => {
                const audit = auditDetails[q.id];
                return (
                  <div key={q.id} className="space-y-2">
                    {audit && (
                      <div className="flex items-center justify-between flex-wrap gap-2 px-3 py-1.5 rounded-lg bg-purple-950/30 border border-purple-500/25 text-[11px]">
                        <span className="inline-flex items-center gap-1.5 font-semibold text-purple-200">
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                          Blind Verifier ({audit.status === 'repaired' ? 'Repaired & Approved' : 'Verified First-Pass'}):
                        </span>
                        <span className="text-slate-300">{audit.note}</span>
                      </div>
                    )}
                    <PYQCard
                      question={q}
                      index={idx}
                      userRecord={progressState.answeredQuestions[q.id]}
                      onRecordAnswer={onRecordAnswer}
                      isBookmarked={progressState.bookmarkedQuestionIds.includes(q.id)}
                      onToggleBookmark={(qId) => onToggleBookmark(qId, q)}
                    />
                  </div>
                );
              })}
            </div>
          ) : (
            !isLoading &&
            !errorMsg && (
              <div className="py-12 px-4 text-center border border-dashed border-slate-800 rounded-2xl bg-slate-950/30">
                <Sparkles className="w-8 h-8 text-jee-cyan mx-auto mb-3 opacity-80" />
                <h3 className="text-sm font-bold text-white">
                  Pick your practice mode & filters above
                </h3>
                <p className="text-xs text-slate-400 max-w-lg mx-auto mt-1.5">
                  Use <strong>Option 1</strong> to instantly drill authentic random JEE Main PYQs, or switch to <strong>Option 2</strong> to generate brand-new Gemini 2-Agent verified Expected Questions modeled on your chosen Topic & Sub-topic.
                </p>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
};
