'use client';

import React, { useState, useEffect } from 'react';
import { Topic, UserAnswerRecord, UserProgressState } from '../types/jee';
import { MathRenderer } from './MathRenderer';
import { PYQCard } from './PYQCard';
import {
  BookOpen,
  HelpCircle,
  AlertOctagon,
  Zap,
  CheckCircle,
  ChevronRight,
  ChevronLeft,
  Filter,
  Sparkles,
  Trophy,
  Layers,
} from 'lucide-react';

interface TopicViewProps {
  topic: Topic;
  progressState: UserProgressState;
  onRecordAnswer: (record: UserAnswerRecord) => void;
  onToggleBookmark: (questionId: string) => void;
  onToggleCompleteTopic: (topicId: string) => void;
  onNavigateNext: () => void;
  onNavigatePrev: () => void;
  onOpenAssessment: () => void;
  hasNext: boolean;
  hasPrev: boolean;
}

export const TopicView: React.FC<TopicViewProps> = ({
  topic,
  progressState,
  onRecordAnswer,
  onToggleBookmark,
  onToggleCompleteTopic,
  onNavigateNext,
  onNavigatePrev,
  onOpenAssessment,
  hasNext,
  hasPrev,
}) => {
  const [activeTab, setActiveTab] = useState<'learn' | 'pyqs'>('learn');
  const [pyqFilterYear, setPyqFilterYear] = useState<string>('all');
  const [pyqFilterDifficulty, setPyqFilterDifficulty] = useState<string>('all');
  const [pyqFilterSubtopic, setPyqFilterSubtopic] = useState<string>('all');
  const [visibleCount, setVisibleCount] = useState<number>(20);

  // Reset filters when switching topics
  useEffect(() => {
    setPyqFilterSubtopic('all');
    setPyqFilterYear('all');
    setPyqFilterDifficulty('all');
    setVisibleCount(20);
  }, [topic.id]);

  // Reset pagination when filters change
  useEffect(() => {
    setVisibleCount(20);
  }, [pyqFilterSubtopic, pyqFilterYear, pyqFilterDifficulty]);

  const isTopicCompleted = progressState.completedTopics.includes(topic.id);

  // Derive distinct sub-topics present in this NCERT topic (ordered by configured subtopics first, then PYQ order)
  const subtopicCountMap = topic.pyqs.reduce<Record<string, number>>((acc, q) => {
    const label = (q.subtopicName || q.topicName || '').trim();
    if (label) {
      acc[label] = (acc[label] || 0) + 1;
    }
    return acc;
  }, {});

  const orderedSubtopics: string[] = Array.from(
    new Set([
      ...(topic.subtopics || []),
      ...Object.keys(subtopicCountMap),
    ])
  ).filter((s) => (subtopicCountMap[s] || 0) > 0 || (topic.subtopics || []).includes(s));

  const availableYears = Array.from(new Set(topic.pyqs.map((q) => q.exam.year))).sort((a, b) => b - a);

  // Filtered PYQs
  const filteredPYQs = topic.pyqs.filter((q) => {
    if (pyqFilterSubtopic !== 'all') {
      const qSub = (q.subtopicName || q.topicName || '').trim().toLowerCase();
      if (qSub !== pyqFilterSubtopic.toLowerCase()) {
        return false;
      }
    }
    if (pyqFilterYear !== 'all' && q.exam.year.toString() !== pyqFilterYear) {
      return false;
    }
    if (pyqFilterDifficulty !== 'all' && q.difficulty !== pyqFilterDifficulty) {
      return false;
    }
    return true;
  });

  const topicAnsweredCount = topic.pyqs.filter(
    (q) => progressState.answeredQuestions[q.id]
  ).length;

  const topicCorrectCount = topic.pyqs.filter(
    (q) => progressState.answeredQuestions[q.id]?.isCorrect
  ).length;

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-16">
      {/* Topic Title Header */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-blue-950/40 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-wrap items-center justify-between gap-4 mb-3">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 rounded-lg bg-blue-500/10 text-jee-cyan border border-blue-500/20 text-xs font-mono font-bold">
              Topic {topic.topicNumber}
            </span>
            <span className="text-xs text-slate-400 font-medium">
              {topic.ncertReference}
            </span>
          </div>

          <button
            onClick={() => onToggleCompleteTopic(topic.id)}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              isTopicCompleted
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-sm shadow-emerald-950'
                : 'bg-slate-800 text-slate-300 border border-slate-700 hover:border-slate-600'
            }`}
          >
            <CheckCircle className={`w-4 h-4 ${isTopicCompleted ? 'text-emerald-400 fill-emerald-400/20' : ''}`} />
            <span>{isTopicCompleted ? 'Topic Completed' : 'Mark as Completed'}</span>
          </button>
        </div>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          {topic.title}
        </h1>

        <p className="mt-3 text-slate-300 text-sm leading-relaxed max-w-3xl">
          {topic.theory.overview}
        </p>

        {/* Sub-topics inside this NCERT Topic (click to jump straight to subtopic PYQs) */}
        {orderedSubtopics.length > 0 && (
          <div className="mt-5">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
              Sub-topics in this section ({orderedSubtopics.length}):
            </div>
            <div className="flex flex-wrap gap-2">
              {orderedSubtopics.map((sub) => {
                const count = subtopicCountMap[sub] || 0;
                return (
                  <button
                    key={sub}
                    onClick={() => {
                      setPyqFilterSubtopic(sub);
                      setActiveTab('pyqs');
                    }}
                    className="px-2.5 py-1 rounded-lg bg-slate-950/80 hover:bg-blue-500/15 border border-slate-800 hover:border-blue-500/40 text-xs text-slate-200 hover:text-jee-cyan transition-colors flex items-center gap-1.5"
                    title={`Practice PYQs for ${sub}`}
                  >
                    <span>{sub}</span>
                    {count > 0 && (
                      <span className="text-[10px] font-mono font-bold text-slate-400 bg-slate-900 px-1.5 py-0.5 rounded">
                        {count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Quick Stats Pill Bar */}
        <div className="mt-6 flex flex-wrap items-center gap-4 pt-5 border-t border-slate-800/80 text-xs">
          <div className="flex items-center gap-1.5 text-slate-300">
            <Layers className="w-4 h-4 text-blue-400" />
            <span>
              <strong className="text-white">{topic.pyqs.length}</strong> JEE Mains PYQs (2016–2025)
            </span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-300">
            <CheckCircle className="w-4 h-4 text-emerald-400" />
            <span>
              Solved: <strong className="text-white">{topicAnsweredCount}</strong> / {topic.pyqs.length}
            </span>
          </div>
          {topicAnsweredCount > 0 && (
            <div className="flex items-center gap-1.5 text-slate-300">
              <Trophy className="w-4 h-4 text-amber-400" />
              <span>
                Accuracy: <strong className="text-amber-300">{Math.round((topicCorrectCount / topicAnsweredCount) * 100)}%</strong>
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Tab Switcher: Part A (Learn) vs Part B (Topic PYQs) */}
      <div className="flex items-center justify-between border-b border-slate-800">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setActiveTab('learn')}
            className={`flex items-center gap-2 pb-3 px-2 text-sm font-bold border-b-2 transition-all ${
              activeTab === 'learn'
                ? 'border-jee-cyan text-jee-cyan'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Part A: NCERT Theory & Formulas</span>
          </button>

          <button
            onClick={() => setActiveTab('pyqs')}
            className={`flex items-center gap-2 pb-3 px-2 text-sm font-bold border-b-2 transition-all ${
              activeTab === 'pyqs'
                ? 'border-jee-cyan text-jee-cyan'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <HelpCircle className="w-4 h-4" />
            <span>Part B: 5-Year Topic PYQs ({topic.pyqs.length})</span>
          </button>
        </div>

        {activeTab === 'learn' && (
          <button
            onClick={() => setActiveTab('pyqs')}
            className="hidden sm:flex items-center gap-1 text-xs text-sky-400 hover:text-sky-300 font-semibold mb-2"
          >
            <span>Solve Topic PYQs</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* ======================================================== */}
      {/* PART A: TOPIC EXPLANATION & FORMULAS                     */}
      {/* ======================================================== */}
      {activeTab === 'learn' && (
        <div className="space-y-8 animate-fadeIn">
          {/* Key Formulas Section */}
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400" />
              <span>Key Formulas & Mathematical Definitions</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {topic.theory.keyFormulas.map((f, i) => (
                <div
                  key={i}
                  className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 hover:border-slate-700 transition-colors shadow-sm space-y-2"
                >
                  <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    {f.name}
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-950/80 border border-slate-800/80 text-center">
                    <MathRenderer content={`$$${f.formula}$$`} />
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {f.description}
                  </p>
                  {f.dimensionsOrUnits && (
                    <div className="text-[11px] font-mono text-cyan-300 bg-cyan-950/30 px-2 py-1 rounded border border-cyan-800/40">
                      Units/Dimensions: {f.dimensionsOrUnits}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Core Concepts Breakdown */}
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-jee-cyan" />
              <span>NCERT Core Concepts Deep-Dive</span>
            </h2>

            <div className="space-y-4">
              {topic.theory.coreConcepts.map((concept, i) => (
                <div
                  key={i}
                  className="p-5 sm:p-6 rounded-xl bg-slate-900/80 border border-slate-800 space-y-4"
                >
                  <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                    {concept.title}
                  </h3>

                  <MathRenderer content={concept.content} className="text-sm text-slate-300 leading-relaxed" />

                  {concept.diagramSvg && (
                    <div
                      className="p-4 rounded-xl bg-slate-950/90 border border-slate-800 flex justify-center overflow-x-auto"
                      dangerouslySetInnerHTML={{ __html: concept.diagramSvg }}
                    />
                  )}

                  {concept.keyPoints && concept.keyPoints.length > 0 && (
                    <div className="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 space-y-2">
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                        High-Yield Bullet Points:
                      </div>
                      <ul className="space-y-1.5 text-xs text-slate-300">
                        {concept.keyPoints.map((pt, pIdx) => (
                          <li key={pIdx} className="flex items-start gap-2">
                            <span className="text-blue-400 font-bold">•</span>
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Common JEE Traps & Negative-Marking Alerts */}
          {topic.theory.jeeTraps.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <AlertOctagon className="w-5 h-5 text-rose-400" />
                <span>Common JEE Traps (Avoid the -1 Penalty!)</span>
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {topic.theory.jeeTraps.map((trap, i) => (
                  <div
                    key={i}
                    className="p-5 rounded-xl bg-rose-950/20 border border-rose-900/40 space-y-3"
                  >
                    <div className="flex items-start gap-2.5">
                      <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-rose-500/20 text-rose-300 uppercase shrink-0">
                        Trap
                      </span>
                      <p className="text-xs font-semibold text-rose-200">
                        {trap.trap}
                      </p>
                    </div>

                    <div className="p-3 rounded-lg bg-slate-950/70 border border-slate-800 text-xs space-y-1.5">
                      <div className="text-emerald-400 font-bold">The Physics Reality:</div>
                      <p className="text-slate-300">{trap.reality}</p>
                    </div>

                    <div className="text-xs text-amber-300/90 font-medium flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span>Pro-Tip: {trap.tip}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Shortcuts & Time-Saving Tricks */}
          {topic.theory.shortcuts.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Zap className="w-5 h-5 text-amber-400" />
                <span>Speed Hacks & JEE Exam Shortcuts</span>
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {topic.theory.shortcuts.map((sc, i) => (
                  <div
                    key={i}
                    className="p-4 rounded-xl bg-amber-950/20 border border-amber-900/40 space-y-2"
                  >
                    <div className="text-xs font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                      <Zap className="w-3.5 h-3.5 text-amber-400" />
                      {sc.title}
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {sc.description}
                    </p>
                    {sc.formula && (
                      <div className="p-2 rounded bg-slate-950/80 border border-amber-900/30 text-center">
                        <MathRenderer content={`$$${sc.formula}$$`} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Bottom Action Bar */}
          <div className="pt-6 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <button
              onClick={() => setActiveTab('pyqs')}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-blue-900/40 flex items-center gap-2"
            >
              <span>Practice All {topic.pyqs.length} 5-Year PYQs</span>
              <ChevronRight className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2">
              {hasPrev && (
                <button
                  onClick={onNavigatePrev}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 text-xs font-semibold flex items-center gap-1.5"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous Topic</span>
                </button>
              )}
              {hasNext ? (
                <button
                  onClick={onNavigateNext}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 text-xs font-semibold flex items-center gap-1.5"
                >
                  <span>Next Topic</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={onOpenAssessment}
                  className="px-4 py-2.5 rounded-xl bg-amber-500/20 text-amber-300 hover:bg-amber-500/30 border border-amber-500/40 text-xs font-bold flex items-center gap-1.5"
                >
                  <Trophy className="w-4 h-4 text-amber-400" />
                  <span>Go to Chapter Assessment</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* PART B: ALL 5-YEAR PYQS FOR THIS SPECIFIC TOPIC          */}
      {/* ======================================================== */}
      {activeTab === 'pyqs' && (
        <div className="space-y-6 animate-fadeIn">
          {/* Sub-topic Pill Filter Bar */}
          {orderedSubtopics.length > 0 && (
            <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold uppercase tracking-wider text-slate-400">
                  Sub-topic Focus
                </span>
                {pyqFilterSubtopic !== 'all' && (
                  <button
                    onClick={() => setPyqFilterSubtopic('all')}
                    className="text-jee-cyan hover:underline font-semibold"
                  >
                    Show All Sub-topics
                  </button>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => setPyqFilterSubtopic('all')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                    pyqFilterSubtopic === 'all'
                      ? 'bg-blue-600 text-white border-blue-500 shadow-sm'
                      : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  All ({topic.pyqs.length})
                </button>
                {orderedSubtopics.map((sub) => {
                  const count = subtopicCountMap[sub] || 0;
                  const isActive = pyqFilterSubtopic === sub;
                  return (
                    <button
                      key={sub}
                      onClick={() => setPyqFilterSubtopic(sub)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all flex items-center gap-1.5 ${
                        isActive
                          ? 'bg-blue-600 text-white border-blue-500 shadow-sm'
                          : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <span>{sub}</span>
                      <span
                        className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                          isActive ? 'bg-blue-800/80 text-blue-100' : 'bg-slate-900 text-slate-400'
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Filter Bar */}
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
              <Filter className="w-4 h-4 text-jee-cyan" />
              <span>Filter Topic PYQs ({filteredPYQs.length} shown):</span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Year Filter */}
              <select
                value={pyqFilterYear}
                onChange={(e) => setPyqFilterYear(e.target.value)}
                className="bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-jee-cyan"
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

              {/* Difficulty Filter */}
              <select
                value={pyqFilterDifficulty}
                onChange={(e) => setPyqFilterDifficulty(e.target.value)}
                className="bg-slate-950 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-jee-cyan"
              >
                <option value="all">All Difficulties</option>
                <option value="easy">Easy</option>
                <option value="medium">Medium</option>
                <option value="hard">Hard</option>
              </select>
            </div>
          </div>

          {/* List of Topic PYQs */}
          {filteredPYQs.length === 0 ? (
            <div className="text-center py-12 bg-slate-900/50 rounded-2xl border border-slate-800">
              <p className="text-slate-400 text-sm">No questions match the selected filter.</p>
            </div>
          ) : (
            <div className="space-y-6">
              {filteredPYQs.slice(0, visibleCount).map((q, qIndex) => {
                const userRecord = progressState.answeredQuestions[q.id];
                const isBookmarked = progressState.bookmarkedQuestionIds.includes(q.id);
                return (
                  <PYQCard
                    key={q.id}
                    question={q}
                    index={qIndex}
                    userRecord={userRecord}
                    onRecordAnswer={onRecordAnswer}
                    onToggleBookmark={onToggleBookmark}
                    isBookmarked={isBookmarked}
                  />
                );
              })}

              {filteredPYQs.length > visibleCount && (
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <button
                    onClick={() => setVisibleCount((c) => c + 20)}
                    className="px-5 py-2.5 rounded-xl bg-blue-600/20 hover:bg-blue-600/30 text-jee-cyan border border-blue-500/30 text-xs font-bold"
                  >
                    Load 20 More ({filteredPYQs.length - visibleCount} remaining)
                  </button>
                  <button
                    onClick={() => setVisibleCount(filteredPYQs.length)}
                    className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
                  >
                    Show All ({filteredPYQs.length})
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Bottom Navigation */}
          <div className="pt-6 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <button
              onClick={() => setActiveTab('learn')}
              className="px-4 py-2.5 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 text-xs font-semibold flex items-center gap-1.5"
            >
              <BookOpen className="w-4 h-4" />
              <span>Back to Theory</span>
            </button>

            <div className="flex items-center gap-2">
              {hasNext ? (
                <button
                  onClick={onNavigateNext}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold flex items-center gap-1.5"
                >
                  <span>Proceed to Next Topic</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={onOpenAssessment}
                  className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold flex items-center gap-1.5 shadow-lg shadow-amber-500/20"
                >
                  <Trophy className="w-4 h-4" />
                  <span>Take Chapter CBT Assessment</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
