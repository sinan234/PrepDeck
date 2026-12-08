'use client';

import React, { useState, useEffect } from 'react';
import {
  CBTTestSession,
  Chapter,
  PYQQuestion,
  SubjectId,
  UserProgressState,
} from '../types/jee';
import { COMPLETE_SYLLABUS } from '../data/syllabusIndex';
import { CBTMockTest } from './CBTMockTest';
import {
  X,
  LineChart,
  Trophy,
  Play,
  Loader2,
  TrendingUp,
  Layers,
  AlertTriangle,
  FileSpreadsheet,
  Search,
  ChevronRight,
  Flame,
  Target,
} from 'lucide-react';

interface AnalyserPaper {
  formattedExam: string;
  year: number;
  session: string;
  shift: string;
  date: string;
  totalCount: number;
  subjects: { physics: number; chemistry: number; mathematics: number };
  difficultyCounts: { easy: number; medium: number; hard: number };
  typeCounts: { mcq: number; numerical: number };
  topChapters: { title: string; subject: string; slug: string; count: number }[];
  topSubtopics: { name: string; count: number }[];
}

interface AnalyserChapter {
  slug: string;
  subject: string;
  title: string;
  totalCount: number;
  recentCount: number;
  yearlyCounts: Record<number, number>;
  difficultyCounts: { easy: number; medium: number; hard: number };
  typeCounts: { mcq: number; numerical: number };
  topSubtopics: { name: string; count: number; recentCount: number }[];
}

interface AnalyserPayload {
  summary: {
    totalQuestions: number;
    totalPapers: number;
    years: number[];
    difficultyCounts: { easy: number; medium: number; hard: number };
    typeCounts: { mcq: number; numerical: number };
    subjectCounts: { physics: number; chemistry: number; mathematics: number };
    yearlyTrend: {
      year: number;
      total: number;
      easy: number;
      medium: number;
      hard: number;
      mcq: number;
      numerical: number;
    }[];
  };
  chapters: AnalyserChapter[];
  papers: AnalyserPaper[];
}

interface ExamAnalyserModalProps {
  progressState: UserProgressState;
  onClose: () => void;
  onSelectChapter: (chapterId: string) => void;
  onSelectTopic: (topicId: string) => void;
  onSaveCBTSession: (session: CBTTestSession) => void;
}

export const ExamAnalyserModal: React.FC<ExamAnalyserModalProps> = ({
  progressState,
  onClose,
  onSelectChapter,
  onSelectTopic,
  onSaveCBTSession,
}) => {
  const [activeTab, setActiveTab] = useState<'papers' | 'weightage' | 'my_exams'>('papers');
  const [data, setData] = useState<AnalyserPayload | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Papers tab filters
  const [paperYear, setPaperYear] = useState<string>('all');
  const [paperSession, setPaperSession] = useState<string>('all');
  const [paperSearch, setPaperSearch] = useState<string>('');
  const [selectedPaper, setSelectedPaper] = useState<AnalyserPaper | null>(null);
  const [visiblePapers, setVisiblePapers] = useState<number>(25);

  // Weightage tab filters
  const [weightageSubject, setWeightageSubject] = useState<'all' | SubjectId>('all');

  // Launch exact shift paper as CBT
  const [launchingPaper, setLaunchingPaper] = useState<boolean>(false);
  const [activePaperCbt, setActivePaperCbt] = useState<{
    paper: AnalyserPaper;
    questions: (PYQQuestion & { subject?: string })[];
  } | null>(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    fetch('/api/exam-analyser')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load exam analyser');
        return res.json();
      })
      .then((json: AnalyserPayload) => {
        if (!mounted) return;
        setData(json);
        if (json.papers?.length > 0) {
          setSelectedPaper(json.papers[0]);
        }
      })
      .catch((err) => {
        if (mounted) setError(err?.message || 'Unable to load exam data');
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const handleLaunchPaperCbt = async (paper: AnalyserPaper) => {
    setLaunchingPaper(true);
    try {
      const res = await fetch(
        `/api/exam-analyser?paper=${encodeURIComponent(paper.formattedExam)}`
      );
      if (!res.ok) throw new Error('Failed to load paper questions');
      const json = await res.json();
      const qs = (json.questions || []).map((q: any) => ({
        ...q,
        topicId: q.subject || 'physics',
        subtopicName: q.topicName || 'General',
      }));
      setActivePaperCbt({ paper, questions: qs });
    } catch (err: any) {
      alert(err?.message || 'Could not start paper CBT.');
    } finally {
      setLaunchingPaper(false);
    }
  };

  if (activePaperCbt) {
    const paperMetaChapter: Chapter = {
      id: `shift-${activePaperCbt.paper.year}-${activePaperCbt.paper.session}`,
      chapterNumber: 0,
      title: activePaperCbt.paper.formattedExam,
      subject: 'physics',
      classLevel: 'class12',
      description: 'Official JEE Main Shift Paper Simulation',
      weightage: `${activePaperCbt.questions.length} Questions`,
      quickFormulaSheet: [],
      topics: [
        {
          id: 'physics',
          chapterId: 'shift-paper',
          topicNumber: 'P',
          title: 'Physics',
          ncertReference: 'Official Shift Paper',
          theory: { overview: '', keyFormulas: [], coreConcepts: [], jeeTraps: [], shortcuts: [] },
          pyqs: [],
        },
        {
          id: 'chemistry',
          chapterId: 'shift-paper',
          topicNumber: 'C',
          title: 'Chemistry',
          ncertReference: 'Official Shift Paper',
          theory: { overview: '', keyFormulas: [], coreConcepts: [], jeeTraps: [], shortcuts: [] },
          pyqs: [],
        },
        {
          id: 'mathematics',
          chapterId: 'shift-paper',
          topicNumber: 'M',
          title: 'Mathematics',
          ncertReference: 'Official Shift Paper',
          theory: { overview: '', keyFormulas: [], coreConcepts: [], jeeTraps: [], shortcuts: [] },
          pyqs: [],
        },
      ],
    };

    return (
      <div className="fixed inset-0 z-50 bg-slate-950 overflow-y-auto p-6">
        <CBTMockTest
          chapter={paperMetaChapter}
          questionsOverride={activePaperCbt.questions}
          timeLimitSecondsOverride={180 * 60}
          testTitleOverride={activePaperCbt.paper.formattedExam}
          isFullJeeMock={true}
          onFinishTest={onSaveCBTSession}
          onExitTest={() => setActivePaperCbt(null)}
          onSelectTopic={(tId) => {
            setActivePaperCbt(null);
            onClose();
            onSelectTopic(tId);
          }}
        />
      </div>
    );
  }

  const filteredPapers = (data?.papers || []).filter((p) => {
    if (paperYear !== 'all' && p.year.toString() !== paperYear) return false;
    if (paperSession !== 'all' && p.session !== paperSession) return false;
    if (paperSearch.trim() && !p.formattedExam.toLowerCase().includes(paperSearch.toLowerCase())) {
      return false;
    }
    return true;
  });

  const filteredChapters = (data?.chapters || []).filter((c) =>
    weightageSubject === 'all' ? true : c.subject === weightageSubject
  );

  const findSyllabusChapterForSlug = (slug: string) =>
    COMPLETE_SYLLABUS.find((c) => c.pyqSlugs.includes(slug));

  // Personal CBT Exams Analysis
  const sessions = progressState.cbtSessions || [];
  const totalMockExams = sessions.length;
  const totalExamCorrect = sessions.reduce((s, x) => s + x.correctCount, 0);
  const totalExamIncorrect = sessions.reduce((s, x) => s + x.incorrectCount, 0);
  const totalExamScore = sessions.reduce((s, x) => s + x.score, 0);
  const totalExamMax = sessions.reduce((s, x) => s + x.maxScore, 0);
  const avgExamAccuracy =
    totalMockExams > 0
      ? Math.round(sessions.reduce((s, x) => s + x.accuracy, 0) / totalMockExams)
      : 0;
  const bestExamPct =
    totalMockExams > 0
      ? Math.max(
          ...sessions.map((s) => (s.maxScore > 0 ? Math.round((s.score / s.maxScore) * 100) : 0))
        )
      : 0;
  // Marks lost due to wrong guesses (-1 penalty per wrong MCQ roughly; exact swing = totalExamScore vs positive marks)
  const positiveMarksEarned = totalExamCorrect * 4;
  const penaltyMarksLost = Math.max(0, positiveMarksEarned - totalExamScore);

  const crossExamWeakTopicsMap: Record<
    string,
    { topicId: string; topicName: string; total: number; correct: number; incorrect: number }
  > = {};
  for (const s of sessions) {
    for (const tb of s.topicBreakdown || []) {
      if (!crossExamWeakTopicsMap[tb.topicId]) {
        crossExamWeakTopicsMap[tb.topicId] = {
          topicId: tb.topicId,
          topicName: tb.topicName,
          total: 0,
          correct: 0,
          incorrect: 0,
        };
      }
      crossExamWeakTopicsMap[tb.topicId].total += tb.total;
      crossExamWeakTopicsMap[tb.topicId].correct += tb.correct;
      crossExamWeakTopicsMap[tb.topicId].incorrect += tb.incorrect;
    }
  }
  const crossExamTopics = Object.values(crossExamWeakTopicsMap)
    .filter((t) => t.correct + t.incorrect > 0)
    .map((t) => ({
      ...t,
      accuracy: Math.round((t.correct / (t.correct + t.incorrect)) * 100),
    }))
    .sort((a, b) => a.accuracy - b.accuracy || b.incorrect - a.incorrect);

  const maxYearlyTotal = Math.max(
    1,
    ...(data?.summary.yearlyTrend.map((y) => y.total) || [1])
  );

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-6xl w-full max-h-[92vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Top Modal Header */}
        <div className="px-5 sm:px-6 py-4 bg-slate-950 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <LineChart className="w-5 h-5 text-jee-cyan" />
            <div>
              <h3 className="text-base font-bold text-white">
                PrepDeck Exam Analyser • NTA Shift Intelligence & Mock Telemetry
              </h3>
              <p className="text-[11px] text-slate-400">
                {data
                  ? `Analysing ${data.summary.totalPapers} Official JEE Main Shift Papers (${data.summary.totalQuestions.toLocaleString()} PYQs) + ${totalMockExams} Completed CBT Exams`
                  : 'Loading JEE Main exam database...'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs">
              <button
                onClick={() => setActiveTab('papers')}
                className={`px-3 py-1.5 rounded-lg font-bold transition-colors ${
                  activeTab === 'papers' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                Shift Papers ({data?.summary.totalPapers || 0})
              </button>
              <button
                onClick={() => setActiveTab('weightage')}
                className={`px-3 py-1.5 rounded-lg font-bold transition-colors ${
                  activeTab === 'weightage'
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Weightage & Trends
              </button>
              <button
                onClick={() => setActiveTab('my_exams')}
                className={`px-3 py-1.5 rounded-lg font-bold transition-colors ${
                  activeTab === 'my_exams'
                    ? 'bg-amber-500 text-slate-950'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                My Mock Exams ({totalMockExams})
              </button>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Main Scrollable Content */}
        <div className="p-5 sm:p-6 overflow-y-auto flex-1 space-y-6">
          {loading ? (
            <div className="py-24 flex flex-col items-center justify-center gap-3 text-slate-400">
              <Loader2 className="w-8 h-8 text-jee-cyan animate-spin" />
              <span className="text-xs font-semibold">
                Crunching 154 JEE Main shift papers & 13,121 PYQs...
              </span>
            </div>
          ) : error ? (
            <div className="p-6 rounded-xl bg-rose-950/30 border border-rose-500/40 text-rose-200 text-xs">
              {error}
            </div>
          ) : activeTab === 'papers' && data ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* Left List: Filter & Pick Any of 154 Shift Papers */}
              <div className="lg:col-span-5 space-y-3 flex flex-col">
                <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2.5 text-xs">
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-2.5" />
                    <input
                      type="text"
                      value={paperSearch}
                      onChange={(e) => {
                        setPaperSearch(e.target.value);
                        setVisiblePapers(25);
                      }}
                      placeholder="Search shift (e.g. April, January, 2025)..."
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-8 pr-3 py-1.5 text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-jee-cyan"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <select
                      value={paperYear}
                      onChange={(e) => {
                        setPaperYear(e.target.value);
                        setVisiblePapers(25);
                      }}
                      className="bg-slate-900 border border-slate-800 rounded-lg p-1.5 text-slate-200"
                    >
                      <option value="all">All Years (2016–2025)</option>
                      {data.summary.years.map((y) => (
                        <option key={y} value={y.toString()}>
                          {y}
                        </option>
                      ))}
                    </select>
                    <select
                      value={paperSession}
                      onChange={(e) => {
                        setPaperSession(e.target.value);
                        setVisiblePapers(25);
                      }}
                      className="bg-slate-900 border border-slate-800 rounded-lg p-1.5 text-slate-200"
                    >
                      <option value="all">All Sessions</option>
                      <option value="Session 1">Session 1 (Jan/Feb)</option>
                      <option value="Session 2">Session 2 (Apr+)</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2 max-h-[55vh] overflow-y-auto pr-1">
                  {filteredPapers.slice(0, visiblePapers).map((paper) => {
                    const isSelected = selectedPaper?.formattedExam === paper.formattedExam;
                    return (
                      <div
                        key={paper.formattedExam}
                        onClick={() => setSelectedPaper(paper)}
                        className={`p-3 rounded-xl border cursor-pointer transition-all ${
                          isSelected
                            ? 'bg-blue-950/30 border-jee-cyan shadow-md'
                            : 'bg-slate-950/70 border-slate-800 hover:border-slate-700'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="text-xs font-bold text-white leading-snug">
                            {paper.formattedExam}
                          </div>
                          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-900 text-jee-cyan border border-slate-800 shrink-0">
                            {paper.totalCount} Qs
                          </span>
                        </div>
                        <div className="flex flex-wrap items-center gap-2 mt-2 text-[10px]">
                          <span className="text-sky-300">P: {paper.subjects.physics}</span>
                          <span className="text-emerald-300">C: {paper.subjects.chemistry}</span>
                          <span className="text-amber-300">M: {paper.subjects.mathematics}</span>
                          <span className="text-slate-500">•</span>
                          <span className="text-emerald-400">{paper.difficultyCounts.easy}E</span>
                          <span className="text-sky-400">{paper.difficultyCounts.medium}M</span>
                          <span className="text-rose-400">{paper.difficultyCounts.hard}H</span>
                        </div>
                      </div>
                    );
                  })}

                  {filteredPapers.length > visiblePapers && (
                    <button
                      onClick={() => setVisiblePapers((v) => v + 25)}
                      className="w-full py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-300"
                    >
                      Load More Shift Papers ({filteredPapers.length - visiblePapers} left)
                    </button>
                  )}
                </div>
              </div>

              {/* Right Panel: Deep Breakdown of Selected Shift Paper */}
              <div className="lg:col-span-7">
                {selectedPaper ? (
                  <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-5">
                    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-800 pb-4">
                      <div>
                        <span className="text-[11px] font-mono uppercase text-amber-400 font-bold">
                          Official Shift Paper Analysis
                        </span>
                        <h4 className="text-lg font-black text-white mt-0.5">
                          {selectedPaper.formattedExam}
                        </h4>
                      </div>

                      <button
                        disabled={launchingPaper}
                        onClick={() => handleLaunchPaperCbt(selectedPaper)}
                        className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-black text-xs uppercase tracking-wider flex items-center gap-1.5 shadow-lg shadow-amber-500/20"
                      >
                        {launchingPaper ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <Play className="w-4 h-4 fill-current" />
                        )}
                        <span>Attempt This Shift as CBT</span>
                      </button>
                    </div>

                    {/* Paper Difficulty & Type Breakdown */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center text-xs">
                      <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                        <div className="text-slate-400">Questions</div>
                        <div className="text-lg font-black text-white">{selectedPaper.totalCount}</div>
                      </div>
                      <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                        <div className="text-slate-400">MCQ / Numerical</div>
                        <div className="text-sm font-bold text-jee-cyan mt-1">
                          {selectedPaper.typeCounts.mcq} / {selectedPaper.typeCounts.numerical}
                        </div>
                      </div>
                      <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                        <div className="text-slate-400">Easy %</div>
                        <div className="text-lg font-black text-emerald-400">
                          {Math.round(
                            (selectedPaper.difficultyCounts.easy /
                              Math.max(1, selectedPaper.totalCount)) *
                              100
                          )}
                          %
                        </div>
                      </div>
                      <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                        <div className="text-slate-400">Hard %</div>
                        <div className="text-lg font-black text-rose-400">
                          {Math.round(
                            (selectedPaper.difficultyCounts.hard /
                              Math.max(1, selectedPaper.totalCount)) *
                              100
                          )}
                          %
                        </div>
                      </div>
                    </div>

                    {/* Visual Difficulty Bar */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[11px] text-slate-400">
                        <span>Paper Difficulty Distribution</span>
                        <span>
                          Easy ({selectedPaper.difficultyCounts.easy}) • Medium (
                          {selectedPaper.difficultyCounts.medium}) • Hard (
                          {selectedPaper.difficultyCounts.hard})
                        </span>
                      </div>
                      <div className="w-full h-2.5 rounded-full bg-slate-900 overflow-hidden flex">
                        <div
                          className="bg-emerald-500 h-full"
                          style={{
                            width: `${(selectedPaper.difficultyCounts.easy / Math.max(1, selectedPaper.totalCount)) * 100}%`,
                          }}
                        />
                        <div
                          className="bg-sky-500 h-full"
                          style={{
                            width: `${(selectedPaper.difficultyCounts.medium / Math.max(1, selectedPaper.totalCount)) * 100}%`,
                          }}
                        />
                        <div
                          className="bg-rose-500 h-full"
                          style={{
                            width: `${(selectedPaper.difficultyCounts.hard / Math.max(1, selectedPaper.totalCount)) * 100}%`,
                          }}
                        />
                      </div>
                    </div>

                    {/* Chapters Tested in This Shift */}
                    <div className="space-y-2">
                      <div className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                        <Layers className="w-4 h-4 text-jee-cyan" />
                        <span>Highest-Weightage Chapters in This Shift</span>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {selectedPaper.topChapters.map((ch) => {
                          const syl = findSyllabusChapterForSlug(ch.slug);
                          return (
                            <button
                              key={ch.slug}
                              onClick={() => {
                                if (syl) {
                                  onSelectChapter(syl.id);
                                  onClose();
                                }
                              }}
                              className="p-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 flex items-center justify-between text-left text-xs transition-colors"
                            >
                              <div className="min-w-0">
                                <div className="font-semibold text-slate-200 truncate">
                                  {ch.title}
                                </div>
                                <div className="text-[10px] capitalize text-slate-500">
                                  {ch.subject}
                                </div>
                              </div>
                              <span className="px-2 py-0.5 rounded bg-blue-500/15 text-jee-cyan font-mono font-bold text-[11px] shrink-0">
                                {ch.count} Qs
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Hot Sub-topics */}
                    <div className="space-y-2">
                      <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Top Tested Sub-topics
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedPaper.topSubtopics.map((st) => (
                          <span
                            key={st.name}
                            className="px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-800 text-[11px] text-slate-300"
                          >
                            {st.name} <strong className="text-amber-300">({st.count})</strong>
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="py-16 text-center text-slate-400 text-xs">
                    Select any shift paper on the left to view its breakdown.
                  </div>
                )}
              </div>
            </div>
          ) : activeTab === 'weightage' && data ? (
            <div className="space-y-6">
              {/* 10-Year Trend Chart (2016 - 2025) */}
              <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                    <TrendingUp className="w-4 h-4 text-jee-cyan" />
                    <span>NTA JEE Main Question Volume & Difficulty by Year (2016–2025)</span>
                  </h4>
                  <div className="flex items-center gap-3 text-[10px]">
                    <span className="flex items-center gap-1 text-emerald-400">
                      <span className="w-2 h-2 rounded-full bg-emerald-500" /> Easy
                    </span>
                    <span className="flex items-center gap-1 text-sky-400">
                      <span className="w-2 h-2 rounded-full bg-sky-500" /> Medium
                    </span>
                    <span className="flex items-center gap-1 text-rose-400">
                      <span className="w-2 h-2 rounded-full bg-rose-500" /> Hard
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-5 sm:grid-cols-10 gap-2 items-end h-36 pt-4">
                  {data.summary.yearlyTrend.map((yt) => {
                    const heightPct = Math.max(12, Math.round((yt.total / maxYearlyTotal) * 100));
                    return (
                      <div key={yt.year} className="flex flex-col items-center gap-1 h-full justify-end">
                        <span className="text-[10px] font-mono text-slate-400">{yt.total}</span>
                        <div
                          className="w-full max-w-[34px] rounded-t-md overflow-hidden flex flex-col justify-end bg-slate-900 border border-slate-800"
                          style={{ height: `${heightPct}%` }}
                          title={`${yt.year}: ${yt.total} Qs (${yt.easy}E / ${yt.medium}M / ${yt.hard}H)`}
                        >
                          <div
                            className="bg-rose-500 w-full"
                            style={{ height: `${(yt.hard / Math.max(1, yt.total)) * 100}%` }}
                          />
                          <div
                            className="bg-sky-500 w-full"
                            style={{ height: `${(yt.medium / Math.max(1, yt.total)) * 100}%` }}
                          />
                          <div
                            className="bg-emerald-500 w-full"
                            style={{ height: `${(yt.easy / Math.max(1, yt.total)) * 100}%` }}
                          />
                        </div>
                        <span className="text-[11px] font-bold text-slate-300">{yt.year}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Subject Filter for Chapter Yield Table */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs">
                  {(['all', 'physics', 'chemistry', 'mathematics'] as const).map((sub) => (
                    <button
                      key={sub}
                      onClick={() => setWeightageSubject(sub)}
                      className={`px-3 py-1.5 rounded-lg font-bold capitalize transition-colors ${
                        weightageSubject === sub
                          ? 'bg-blue-600 text-white'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {sub === 'all' ? 'All Subjects (90)' : sub}
                    </button>
                  ))}
                </div>
                <span className="text-xs text-slate-400">
                  Sorted by Recent Yield (2022–2025) • Click any chapter to study
                </span>
              </div>

              {/* High-Yield Chapters Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {filteredChapters.map((ch, idx) => {
                  const syl = findSyllabusChapterForSlug(ch.slug);
                  return (
                    <div
                      key={ch.slug}
                      onClick={() => {
                        if (syl) {
                          onSelectChapter(syl.id);
                          onClose();
                        }
                      }}
                      className="p-4 rounded-xl bg-slate-950 hover:bg-slate-900 border border-slate-800 hover:border-jee-cyan/50 cursor-pointer transition-all space-y-2.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-300 font-bold">
                              #{idx + 1}
                            </span>
                            <span className="text-[10px] uppercase font-bold text-slate-500">
                              {ch.subject}
                            </span>
                          </div>
                          <h5 className="text-sm font-bold text-white mt-1 truncate">{ch.title}</h5>
                        </div>
                        <div className="text-right shrink-0">
                          <div className="text-sm font-black text-jee-cyan flex items-center gap-1 justify-end">
                            <Flame className="w-3.5 h-3.5 text-amber-400" />
                            <span>{ch.recentCount} Qs</span>
                          </div>
                          <div className="text-[10px] text-slate-500">
                            {ch.totalCount} total (2016–25)
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {ch.topSubtopics.slice(0, 3).map((st) => (
                          <span
                            key={st.name}
                            className="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-[10px] text-slate-300"
                          >
                            {st.name}: <strong className="text-emerald-400">{st.recentCount}</strong>
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            /* TAB 3: MY COMPLETED MOCK EXAMS ANALYSER */
            <div className="space-y-6">
              {totalMockExams === 0 ? (
                <div className="py-16 text-center bg-slate-950 rounded-2xl border border-slate-800 space-y-3">
                  <Trophy className="w-10 h-10 text-amber-400 mx-auto" />
                  <h4 className="text-base font-bold text-white">No Mock Exams Taken Yet</h4>
                  <p className="text-xs text-slate-400 max-w-md mx-auto">
                    Take a Chapter Timed CBT Exam, a Full 75-Question JEE Mock, or any of the 154 real Shift Papers to see cross-exam diagnostics and negative-marking leak analysis here.
                  </p>
                </div>
              ) : (
                <>
                  {/* High-Level Exam KPIs */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                    <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
                      <span className="text-xs text-slate-400">Exams Completed</span>
                      <div className="text-2xl font-black text-white">{totalMockExams}</div>
                    </div>
                    <div className="p-4 rounded-xl bg-slate-950 border border-emerald-500/30 space-y-1">
                      <span className="text-xs text-emerald-400">Avg Exam Accuracy</span>
                      <div className="text-2xl font-black text-emerald-400">{avgExamAccuracy}%</div>
                    </div>
                    <div className="p-4 rounded-xl bg-slate-950 border border-amber-500/30 space-y-1">
                      <span className="text-xs text-amber-300">Best Score %</span>
                      <div className="text-2xl font-black text-amber-300">{bestExamPct}%</div>
                    </div>
                    <div className="p-4 rounded-xl bg-slate-950 border border-rose-500/30 space-y-1">
                      <span className="text-xs text-rose-400">-1 Penalty Lost</span>
                      <div className="text-2xl font-black text-rose-400">-{penaltyMarksLost}</div>
                      <span className="text-[10px] text-slate-500">
                        ({totalExamIncorrect} wrong guesses)
                      </span>
                    </div>
                  </div>

                  {/* Negative-Marking Leak Callout */}
                  <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-900/40 flex items-start gap-3 text-xs">
                    <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <div className="font-bold text-rose-200">
                        Negative-Marking Impact Across All Exams
                      </div>
                      <p className="text-slate-300">
                        Across {totalMockExams} exams, you earned{' '}
                        <strong className="text-emerald-400">+{positiveMarksEarned}</strong> gross
                        marks and netted <strong className="text-white">{totalExamScore}</strong> /{' '}
                        {totalExamMax} after losing{' '}
                        <strong className="text-rose-400">{penaltyMarksLost} marks</strong> to -1
                        penalties. Skipping uncertain guesses adds immediate percentile gains!
                      </p>
                    </div>
                  </div>

                  {/* Cross-Exam Weakest Topics Leaderboard */}
                  {crossExamTopics.length > 0 && (
                    <div className="space-y-3">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                        <Target className="w-4 h-4 text-jee-cyan" />
                        <span>Weakest Topics Across All Exams (Priority Revision)</span>
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                        {crossExamTopics.slice(0, 8).map((t) => (
                          <div
                            key={t.topicId}
                            className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-3 text-xs"
                          >
                            <div className="min-w-0">
                              <div className="font-bold text-slate-200 truncate">{t.topicName}</div>
                              <div className="text-[11px] text-slate-400">
                                {t.correct}✓ / {t.incorrect}✗ ({t.accuracy}% accuracy)
                              </div>
                            </div>
                            <button
                              onClick={() => {
                                onClose();
                                onSelectTopic(t.topicId);
                              }}
                              className="px-3 py-1.5 rounded-lg bg-blue-600/20 hover:bg-blue-600/30 text-jee-cyan font-semibold flex items-center gap-1 shrink-0"
                            >
                              <span>Revise</span>
                              <ChevronRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Full Exam History List */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                      <FileSpreadsheet className="w-4 h-4 text-amber-400" />
                      <span>All Exam Sessions Scorecard</span>
                    </h4>
                    <div className="space-y-2">
                      {sessions.map((sess) => {
                        const pct =
                          sess.maxScore > 0 ? Math.round((sess.score / sess.maxScore) * 100) : 0;
                        return (
                          <div
                            key={sess.id}
                            className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs"
                          >
                            <div className="space-y-1 min-w-0">
                              <div className="font-bold text-white truncate">{sess.chapterTitle}</div>
                              <div className="text-[11px] text-slate-400">
                                {new Date(sess.startedAt).toLocaleString()} •{' '}
                                <span className="text-emerald-400">{sess.correctCount} Correct</span> •{' '}
                                <span className="text-rose-400">{sess.incorrectCount} Wrong</span> •{' '}
                                {sess.unattemptedCount} Unattempted
                              </div>
                            </div>
                            <div className="flex items-center gap-4 shrink-0">
                              <div className="text-right">
                                <div className="text-base font-black text-amber-300">
                                  {sess.score} / {sess.maxScore} ({pct}%)
                                </div>
                                <div className="text-[11px] text-emerald-400">
                                  {sess.accuracy}% Accuracy
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
