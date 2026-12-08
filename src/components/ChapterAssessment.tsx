'use client';

import React, { useState, useEffect } from 'react';
import { Chapter, PYQQuestion, UserAnswerRecord, UserProgressState, CBTTestSession } from '../types/jee';
import { PYQCard } from './PYQCard';
import { CBTMockTest } from './CBTMockTest';
import {
  Trophy,
  Play,
  Database,
  Filter,
  Search,
  CheckCircle2,
  XCircle,
  Bookmark,
  Award,
  History,
  Clock,
  Sparkles,
  BarChart3,
  BookOpen,
} from 'lucide-react';

interface ChapterAssessmentProps {
  chapter: Chapter;
  progressState: UserProgressState;
  onRecordAnswer: (record: UserAnswerRecord) => void;
  onToggleBookmark: (questionId: string) => void;
  onSaveCBTSession: (session: CBTTestSession) => void;
  onSelectTopic: (topicId: string) => void;
  onOpenFormulaSheet: () => void;
}

export const ChapterAssessment: React.FC<ChapterAssessmentProps> = ({
  chapter,
  progressState,
  onRecordAnswer,
  onToggleBookmark,
  onSaveCBTSession,
  onSelectTopic,
  onOpenFormulaSheet,
}) => {
  const [activeMode, setActiveMode] = useState<'vault' | 'cbt_test'>('vault');
  const [isTestActive, setIsTestActive] = useState<boolean>(false);

  // Filters for Vault
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedTopicId, setSelectedTopicId] = useState<string>('all');
  const [selectedSubtopic, setSelectedSubtopic] = useState<string>('all');
  const [selectedYear, setSelectedYear] = useState<string>('all');
  const [selectedSession, setSelectedSession] = useState<string>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [visibleCount, setVisibleCount] = useState<number>(20);

  // CBT Configurator State
  const [cbtPreset, setCbtPreset] = useState<'25_std' | '30_nta' | '15_sprint' | 'all'>('25_std');
  const [cbtYearFilter, setCbtYearFilter] = useState<'all' | 'recent_2022' | 'latest_2024'>('recent_2022');
  const [cbtPoolFilter, setCbtPoolFilter] = useState<'all' | 'unsolved' | 'mistakes'>('all');
  const [activeCbtQuestions, setActiveCbtQuestions] = useState<PYQQuestion[]>([]);

  useEffect(() => {
    setSelectedTopicId('all');
    setSelectedSubtopic('all');
    setSelectedYear('all');
    setSelectedSession('all');
    setSelectedDifficulty('all');
    setSelectedStatus('all');
    setSearchQuery('');
    setVisibleCount(20);
  }, [chapter.id]);

  useEffect(() => {
    setVisibleCount(20);
  }, [selectedTopicId, selectedSubtopic, selectedYear, selectedSession, selectedDifficulty, selectedStatus, searchQuery]);

  // Aggregate all questions in chapter
  const allChapterQuestions: PYQQuestion[] = chapter.topics.flatMap((t) => t.pyqs);
  const availableYears = Array.from(new Set(allChapterQuestions.map((q) => q.exam.year))).sort((a, b) => b - a);
  const subtopicPool = selectedTopicId === 'all'
    ? allChapterQuestions
    : chapter.topics.find((t) => t.id === selectedTopicId)?.pyqs || [];
  const availableSubtopics = Array.from(
    new Set(subtopicPool.map((q) => q.subtopicName || q.topicName).filter(Boolean) as string[])
  ).sort();

  // Previous CBT sessions for this chapter
  const previousSessions = progressState.cbtSessions.filter(
    (s) => s.chapterId === chapter.id
  );

  // Filter logic
  const filteredQuestions = allChapterQuestions.filter((q) => {
    if (selectedTopicId !== 'all' && q.topicId !== selectedTopicId) return false;
    if (selectedSubtopic !== 'all' && (q.subtopicName || q.topicName) !== selectedSubtopic) return false;
    if (selectedYear !== 'all' && q.exam.year.toString() !== selectedYear) return false;
    if (selectedSession !== 'all' && q.exam.session !== selectedSession) return false;
    if (selectedDifficulty !== 'all' && q.difficulty !== selectedDifficulty) return false;

    const userRecord = progressState.answeredQuestions[q.id];
    if (selectedStatus === 'solved' && !userRecord?.isCorrect) return false;
    if (selectedStatus === 'incorrect' && (!userRecord || userRecord.isCorrect)) return false;
    if (selectedStatus === 'unsolved' && userRecord) return false;
    if (selectedStatus === 'bookmarked' && !progressState.bookmarkedQuestionIds.includes(q.id)) return false;

    if (searchQuery.trim()) {
      const qLower = searchQuery.toLowerCase();
      const inText = q.question.toLowerCase().includes(qLower);
      const inConcept = q.keyConcept.toLowerCase().includes(qLower);
      const inExam = q.exam.formattedExam.toLowerCase().includes(qLower);
      if (!inText && !inConcept && !inExam) return false;
    }

    return true;
  });

  const totalAnswered = allChapterQuestions.filter(
    (q) => progressState.answeredQuestions[q.id]
  ).length;

  const totalCorrect = allChapterQuestions.filter(
    (q) => progressState.answeredQuestions[q.id]?.isCorrect
  ).length;

  const overallAccuracy =
    totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0;

  // Compute configured CBT candidate pool
  const cbtCandidatePool = allChapterQuestions.filter((q) => {
    if (cbtYearFilter === 'recent_2022' && q.exam.year < 2022) return false;
    if (cbtYearFilter === 'latest_2024' && q.exam.year < 2024) return false;
    const rec = progressState.answeredQuestions[q.id];
    if (cbtPoolFilter === 'unsolved' && rec) return false;
    if (cbtPoolFilter === 'mistakes' && (!rec || rec.isCorrect)) return false;
    return true;
  });

  const cbtTargetCount =
    cbtPreset === '15_sprint'
      ? Math.min(15, cbtCandidatePool.length)
      : cbtPreset === '25_std'
      ? Math.min(25, cbtCandidatePool.length)
      : cbtPreset === '30_nta'
      ? Math.min(30, cbtCandidatePool.length)
      : cbtCandidatePool.length;

  const launchConfiguredCbt = () => {
    const shuffle = (arr: PYQQuestion[]) => {
      const copy = [...arr];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    };

    let picked: PYQQuestion[] = [];
    if (cbtPreset === '30_nta') {
      const mcqs = shuffle(cbtCandidatePool.filter((q) => q.type === 'mcq')).slice(0, 20);
      const nums = shuffle(
        cbtCandidatePool.filter(
          (q) => q.type === 'numerical' && q.numericalAnswer !== null && q.numericalAnswer !== undefined
        )
      ).slice(0, 10);
      picked = [...mcqs, ...nums];
      if (picked.length < 30 && cbtCandidatePool.length > picked.length) {
        const used = new Set(picked.map((q) => q.id));
        picked.push(
          ...shuffle(cbtCandidatePool.filter((q) => !used.has(q.id))).slice(0, 30 - picked.length)
        );
      }
    } else if (cbtPreset === 'all') {
      picked = cbtCandidatePool;
    } else {
      const limit = cbtPreset === '15_sprint' ? 15 : 25;
      picked = shuffle(cbtCandidatePool).slice(0, limit);
    }

    setActiveCbtQuestions(picked);
    setIsTestActive(true);
  };

  if (isTestActive) {
    return (
      <CBTMockTest
        chapter={chapter}
        questionsOverride={activeCbtQuestions}
        timeLimitSecondsOverride={activeCbtQuestions.length * 120}
        onFinishTest={(session) => {
          onSaveCBTSession(session);
        }}
        onExitTest={() => setIsTestActive(false)}
        onSelectTopic={(tId) => {
          setIsTestActive(false);
          onSelectTopic(tId);
        }}
      />
    );
  }

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-16">
      {/* Chapter Assessment Hero Banner */}
      <div className="bg-gradient-to-br from-slate-900 via-indigo-950/50 to-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <div className="flex items-center gap-2">
            <span className="px-3.5 py-1.5 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
              <Trophy className="w-4 h-4 text-amber-400" />
              Level 4: End-of-Chapter Cumulative Assessment
            </span>
            <span className="text-xs text-slate-400">
              Chapter {chapter.chapterNumber} • {chapter.title}
            </span>
          </div>

          <button
            onClick={onOpenFormulaSheet}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold border border-slate-700 transition-colors"
          >
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Formula Quick-Sheet</span>
          </button>
        </div>

        <h1 className="text-2xl sm:text-3xl font-black text-white">
          Full-Chapter 5-Year PYQ Bank & NTA CBT Mock
        </h1>

        <p className="mt-3 text-slate-300 text-sm max-w-3xl leading-relaxed">
          Aggregates 100% of the past 5-year JEE Mains questions across all topics in {chapter.title}.
          Practice the exhaustive question bank with instant solutions or take a timed NTA Computer Based Test with topic-level diagnostic feedback.
        </p>

        {/* Aggregate Stats */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 pt-5 border-t border-slate-800/80 text-center">
          <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
            <div className="text-xl font-black text-white">{allChapterQuestions.length}</div>
            <div className="text-[11px] text-slate-400">Total 5-Yr PYQs</div>
          </div>
          <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
            <div className="text-xl font-black text-emerald-400">{totalAnswered} / {allChapterQuestions.length}</div>
            <div className="text-[11px] text-slate-400">Solved</div>
          </div>
          <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
            <div className="text-xl font-black text-amber-300">{overallAccuracy}%</div>
            <div className="text-[11px] text-slate-400">Accuracy</div>
          </div>
          <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
            <div className="text-xl font-black text-sky-400">{previousSessions.length}</div>
            <div className="text-[11px] text-slate-400">CBT Tests Taken</div>
          </div>
        </div>
      </div>

      {/* Mode Switcher: Mode 1 (Vault) vs Mode 2 (CBT Mock Test) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Mode 1 Card */}
        <div
          onClick={() => setActiveMode('vault')}
          className={`p-5 rounded-2xl border cursor-pointer transition-all ${
            activeMode === 'vault'
              ? 'bg-blue-950/20 border-jee-cyan ring-1 ring-jee-cyan/50 shadow-lg'
              : 'bg-slate-900 border-slate-800 hover:border-slate-700'
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Database className="w-5 h-5 text-jee-cyan" />
              <h3 className="font-bold text-white text-base">Mode 1: Chapter PYQ Vault</h3>
            </div>
            {activeMode === 'vault' && (
              <span className="w-2 h-2 rounded-full bg-jee-cyan"></span>
            )}
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Browse, filter by year/shift/difficulty, search, and practice all {allChapterQuestions.length} PYQs with step-by-step KaTeX solutions.
          </p>
        </div>

        {/* Mode 2 Card */}
        <div
          onClick={() => setActiveMode('cbt_test')}
          className={`p-5 rounded-2xl border cursor-pointer transition-all ${
            activeMode === 'cbt_test'
              ? 'bg-amber-950/20 border-amber-500 ring-1 ring-amber-500/50 shadow-lg'
              : 'bg-slate-900 border-slate-800 hover:border-slate-700'
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-amber-400" />
              <h3 className="font-bold text-white text-base">Mode 2: NTA Timed CBT Exam</h3>
            </div>
            {activeMode === 'cbt_test' && (
              <span className="w-2 h-2 rounded-full bg-amber-400"></span>
            )}
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Real NTA JEE Mains exam replica (+4, -1 scoring, question palette, timer) followed by topic-level weakness analysis.
          </p>
        </div>
      </div>

      {/* ======================================================== */}
      {/* MODE 1: FULL CHAPTER PYQ VAULT                           */}
      {/* ======================================================== */}
      {activeMode === 'vault' && (
        <div className="space-y-6">
          {/* Advanced Multi-Filter & Search Bar */}
          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
            {/* Search Input */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search across questions, concepts, formulas, or shifts..."
                className="w-full bg-slate-950 border border-slate-700 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-jee-cyan"
              />
            </div>

            {/* Filter Dropdowns */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 text-xs">
              {/* Topic Filter */}
              <select
                value={selectedTopicId}
                onChange={(e) => {
                  setSelectedTopicId(e.target.value);
                  setSelectedSubtopic('all');
                }}
                className="bg-slate-950 border border-slate-700 rounded-lg p-2 text-slate-200 focus:outline-none focus:border-jee-cyan"
              >
                <option value="all">All NCERT Topics</option>
                {chapter.topics.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.topicNumber} {t.title.slice(0, 30)}...
                  </option>
                ))}
              </select>

              {/* Sub-topic Filter */}
              <select
                value={selectedSubtopic}
                onChange={(e) => setSelectedSubtopic(e.target.value)}
                className="bg-slate-950 border border-slate-700 rounded-lg p-2 text-slate-200 focus:outline-none focus:border-jee-cyan"
              >
                <option value="all">All Sub-topics ({availableSubtopics.length})</option>
                {availableSubtopics.map((sub) => (
                  <option key={sub} value={sub}>
                    {sub}
                  </option>
                ))}
              </select>

              {/* Year Filter */}
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                className="bg-slate-950 border border-slate-700 rounded-lg p-2 text-slate-200 focus:outline-none focus:border-jee-cyan"
              >
                <option value="all">
                  All Years {availableYears.length > 0 ? `(${availableYears[availableYears.length - 1]}–${availableYears[0]})` : ''}
                </option>
                {availableYears.map((yr) => (
                  <option key={yr} value={yr.toString()}>
                    {yr}
                  </option>
                ))}
              </select>

              {/* Session Filter */}
              <select
                value={selectedSession}
                onChange={(e) => setSelectedSession(e.target.value)}
                className="bg-slate-950 border border-slate-700 rounded-lg p-2 text-slate-200 focus:outline-none focus:border-jee-cyan"
              >
                <option value="all">All Sessions</option>
                <option value="Session 1">Session 1 (Jan/Feb)</option>
                <option value="Session 2">Session 2 (Apr/May)</option>
              </select>

              {/* Difficulty */}
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="bg-slate-950 border border-slate-700 rounded-lg p-2 text-slate-200 focus:outline-none focus:border-jee-cyan"
              >
                <option value="all">All Difficulties</option>
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>

              {/* Attempt Status */}
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="bg-slate-950 border border-slate-700 rounded-lg p-2 text-slate-200 focus:outline-none focus:border-jee-cyan"
              >
                <option value="all">All Questions</option>
                <option value="unsolved">Unsolved Only</option>
                <option value="incorrect">Incorrect (Needs Revision)</option>
                <option value="solved">Solved Correctly</option>
                <option value="bookmarked">Bookmarked</option>
              </select>
            </div>
          </div>

          {/* Results Summary */}
          <div className="flex items-center justify-between text-xs text-slate-400 px-1">
            <span>
              Showing <strong className="text-white">{filteredQuestions.length}</strong> of{' '}
              {allChapterQuestions.length} questions
            </span>

            {(selectedTopicId !== 'all' ||
              selectedSubtopic !== 'all' ||
              selectedYear !== 'all' ||
              selectedSession !== 'all' ||
              selectedDifficulty !== 'all' ||
              selectedStatus !== 'all' ||
              searchQuery) && (
              <button
                onClick={() => {
                  setSelectedTopicId('all');
                  setSelectedSubtopic('all');
                  setSelectedYear('all');
                  setSelectedSession('all');
                  setSelectedDifficulty('all');
                  setSelectedStatus('all');
                  setSearchQuery('');
                }}
                className="text-sky-400 hover:text-sky-300 font-semibold"
              >
                Reset All Filters
              </button>
            )}
          </div>

          {/* Question List */}
          {filteredQuestions.length === 0 ? (
            <div className="text-center py-16 bg-slate-900/40 rounded-2xl border border-slate-800 space-y-2">
              <p className="text-slate-300 font-semibold">No questions matched your filter criteria.</p>
              <p className="text-xs text-slate-500">Try adjusting your filters or search terms.</p>
            </div>
          ) : (
            <div className="space-y-6">
              {filteredQuestions.slice(0, visibleCount).map((q, idx) => (
                <PYQCard
                  key={q.id}
                  question={q}
                  index={idx}
                  userRecord={progressState.answeredQuestions[q.id]}
                  onRecordAnswer={onRecordAnswer}
                  onToggleBookmark={onToggleBookmark}
                  isBookmarked={progressState.bookmarkedQuestionIds.includes(q.id)}
                />
              ))}

              {filteredQuestions.length > visibleCount && (
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <button
                    onClick={() => setVisibleCount((c) => c + 20)}
                    className="px-5 py-2.5 rounded-xl bg-blue-600/20 hover:bg-blue-600/30 text-jee-cyan border border-blue-500/30 text-xs font-bold"
                  >
                    Load 20 More ({filteredQuestions.length - visibleCount} remaining)
                  </button>
                  <button
                    onClick={() => setVisibleCount(filteredQuestions.length)}
                    className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
                  >
                    Show All ({filteredQuestions.length})
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* ======================================================== */}
      {/* MODE 2: NTA TIMED CBT CHAPTER TEST LAUNCHER              */}
      {/* ======================================================== */}
      {activeMode === 'cbt_test' && (
        <div className="space-y-6">
          <div className="p-6 sm:p-8 rounded-2xl bg-slate-900 border border-slate-800 space-y-6">
            <div>
              <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
                Full-Chapter Computer Based Test
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-white mt-1">
                Real JEE Mains Exam Simulation
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                <span className="text-slate-400">Configured Questions</span>
                <div className="text-lg font-bold text-white">{cbtTargetCount} Questions</div>
                <span className="text-slate-500 text-[11px]">From {cbtCandidatePool.length} matching PYQs</span>
              </div>
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                <span className="text-slate-400">Time Limit</span>
                <div className="text-lg font-bold text-amber-300">
                  {Math.round((cbtTargetCount * 120) / 60)} Minutes
                </div>
                <span className="text-slate-500 text-[11px]">2 minutes per question standard</span>
              </div>
              <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                <span className="text-slate-400">Marking Scheme</span>
                <div className="text-lg font-bold text-emerald-400">+4 / -1</div>
                <span className="text-slate-500 text-[11px]">NTA standard scoring</span>
              </div>
            </div>

            {/* CBT Test Builder Options */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 p-4 rounded-xl bg-slate-950/70 border border-slate-800 text-xs">
              <div className="space-y-1.5">
                <label className="text-slate-400 font-semibold block">Test Length & Pattern</label>
                <select
                  value={cbtPreset}
                  onChange={(e) => setCbtPreset(e.target.value as any)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-slate-200 focus:outline-none focus:border-amber-400"
                >
                  <option value="25_std">25 Qs • Standard Drill (50 min)</option>
                  <option value="30_nta">30 Qs • NTA Pattern (20 MCQ + 10 Num)</option>
                  <option value="15_sprint">15 Qs • Quick Sprint (30 min)</option>
                  <option value="all">Full Bank ({cbtCandidatePool.length} Qs)</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-400 font-semibold block">PYQ Year Pool</label>
                <select
                  value={cbtYearFilter}
                  onChange={(e) => setCbtYearFilter(e.target.value as any)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-slate-200 focus:outline-none focus:border-amber-400"
                >
                  <option value="recent_2022">Recent NTA (2022–2025)</option>
                  <option value="latest_2024">Latest Shifts (2024–2025)</option>
                  <option value="all">All Years (2016–2025)</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-400 font-semibold block">Question Filter</label>
                <select
                  value={cbtPoolFilter}
                  onChange={(e) => setCbtPoolFilter(e.target.value as any)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-lg p-2 text-slate-200 focus:outline-none focus:border-amber-400"
                >
                  <option value="all">All Matching Questions</option>
                  <option value="unsolved">Unsolved Only</option>
                  <option value="mistakes">Mistakes Re-Test Only</option>
                </select>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-blue-950/20 border border-blue-900/40 text-xs text-slate-300 space-y-2">
              <div className="font-bold text-blue-300">Important Exam Instructions:</div>
              <ul className="list-disc list-inside space-y-1 text-slate-400">
                <li>Questions marked as "Answered" and "Answered & Marked for Review" will be considered for evaluation.</li>
                <li>Each correct answer earns <strong>+4 marks</strong>. Each wrong MCQ incurs a penalty of <strong>-1 mark</strong>.</li>
                <li>Immediately after test submission, you will receive an NCERT topic-level diagnostic report identifying your exact weak spots.</li>
              </ul>
            </div>

            <button
              disabled={cbtTargetCount === 0}
              onClick={launchConfiguredCbt}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 hover:from-amber-400 hover:to-amber-300 disabled:opacity-40 disabled:cursor-not-allowed text-slate-950 font-black text-sm uppercase tracking-wider shadow-xl shadow-amber-500/20 transition-all flex items-center justify-center gap-2"
            >
              <Play className="w-5 h-5 fill-current" />
              <span>
                {cbtTargetCount > 0
                  ? `Start ${cbtTargetCount}-Question Timed CBT Exam`
                  : 'No Questions Match This Filter'}
              </span>
            </button>
          </div>

          {/* Past CBT Test Attempts */}
          {previousSessions.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <History className="w-5 h-5 text-jee-cyan" />
                <span>Previous CBT Test Attempts</span>
              </h3>

              <div className="space-y-3">
                {previousSessions.map((sess) => (
                  <div
                    key={sess.id}
                    className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs"
                  >
                    <div>
                      <div className="font-bold text-white text-sm">
                        Score: <span className={sess.score >= 0 ? 'text-emerald-400' : 'text-rose-400'}>{sess.score}</span> / {sess.maxScore}
                      </div>
                      <div className="text-slate-400 text-[11px] mt-0.5">
                        Attempted: {new Date(sess.completedAt || sess.startedAt).toLocaleDateString()} at{' '}
                        {new Date(sess.completedAt || sess.startedAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-400 font-semibold border border-emerald-500/20">
                        {sess.correctCount} Correct
                      </span>
                      <span className="px-2.5 py-1 rounded-md bg-rose-500/10 text-rose-400 font-semibold border border-rose-500/20">
                        {sess.incorrectCount} Wrong
                      </span>
                      <span className="px-2.5 py-1 rounded-md bg-amber-500/10 text-amber-300 font-semibold border border-amber-500/20">
                        {sess.accuracy}% Accuracy
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
