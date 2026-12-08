'use client';

import React, { useState } from 'react';
import { SubjectId, ClassLevel, SyllabusChapterItem } from '../types/jee';
import { COMPLETE_SYLLABUS } from '../data/syllabusIndex';
import {
  Atom,
  FlaskConical,
  Calculator,
  ChevronDown,
  ChevronRight,
  Trophy,
  CheckCircle2,
  BookOpen,
  Sparkles,
  Layers,
  Search,
  Lock,
} from 'lucide-react';

interface SidebarProps {
  currentSubject: SubjectId;
  currentClass: ClassLevel;
  currentChapterId: string;
  currentTopicId: string | 'assessment';
  completedTopicIds: string[];
  onSelectSubject: (subject: SubjectId) => void;
  onSelectClass: (cls: ClassLevel) => void;
  onSelectChapter: (chapterId: string) => void;
  onSelectTopic: (topicId: string) => void;
  onSelectAssessment: (chapterId: string) => void;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentSubject,
  currentClass,
  currentChapterId,
  currentTopicId,
  completedTopicIds,
  onSelectSubject,
  onSelectClass,
  onSelectChapter,
  onSelectTopic,
  onSelectAssessment,
  isOpenMobile,
  onCloseMobile,
}) => {
  const [expandedChapterIds, setExpandedChapterIds] = useState<Record<string, boolean>>({
    [currentChapterId]: true,
  });
  const [searchTerm, setSearchTerm] = useState<string>('');

  const toggleChapter = (chapterId: string) => {
    setExpandedChapterIds((prev) => ({
      ...prev,
      [chapterId]: !prev[chapterId],
    }));
  };

  const currentChapters = COMPLETE_SYLLABUS.filter(
    (c) => c.subject === currentSubject && c.classLevel === currentClass
  );

  const filteredChapters = currentChapters.filter((c) => {
    if (!searchTerm.trim()) return true;
    const term = searchTerm.toLowerCase();
    const inTitle = c.title.toLowerCase().includes(term);
    const inTopic = c.topics.some(
      (t) =>
        t.title.toLowerCase().includes(term) ||
        (t.subtopics || []).some((st) => st.toLowerCase().includes(term))
    );
    return inTitle || inTopic;
  });

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpenMobile && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/80 backdrop-blur-sm lg:hidden"
          onClick={onCloseMobile}
        />
      )}

      <aside
        className={`fixed top-0 bottom-0 left-0 z-40 w-80 bg-slate-950 border-r border-slate-800/90 flex flex-col transition-transform duration-200 lg:translate-x-0 ${
          isOpenMobile ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Top App Logo & Mission */}
        <div className="p-4 border-b border-slate-800/80 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-blue-600 via-indigo-500 to-cyan-400 flex items-center justify-center shadow-md shadow-blue-900/50">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div>
              <span className="font-black text-white text-base tracking-tight flex items-center gap-1.5">
                PrepDeck <span className="text-[10px] uppercase font-bold text-jee-cyan bg-blue-500/15 px-1.5 py-0.5 rounded border border-blue-500/30">JEE Mains</span>
              </span>
              <p className="text-[10px] text-slate-400 font-medium -mt-0.5">
                NCERT 11 & 12 • 2016–2025 All Shift PYQs
              </p>
            </div>
          </div>
        </div>

        {/* Level 0: Subject Switcher Tabs */}
        <div className="p-3 border-b border-slate-800/80 bg-slate-900/40">
          <div className="grid grid-cols-3 gap-1 p-1 bg-slate-950 rounded-xl border border-slate-800">
            {[
              { id: 'physics', label: 'Physics', icon: Atom, color: 'text-sky-400' },
              { id: 'chemistry', label: 'Chemistry', icon: FlaskConical, color: 'text-emerald-400' },
              { id: 'mathematics', label: 'Maths', icon: Calculator, color: 'text-amber-400' },
            ].map((sub) => {
              const Icon = sub.icon;
              const isActive = currentSubject === sub.id;
              return (
                <button
                  key={sub.id}
                  onClick={() => onSelectSubject(sub.id as SubjectId)}
                  className={`flex flex-col items-center justify-center py-2 px-1 rounded-lg text-xs font-bold transition-all ${
                    isActive
                      ? 'bg-slate-800 text-white shadow-sm'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Icon className={`w-4 h-4 mb-1 ${sub.color}`} />
                  <span className="text-[11px]">{sub.label}</span>
                </button>
              );
            })}
          </div>

          {/* Class Level Switcher */}
          <div className="mt-2.5 flex items-center justify-between bg-slate-950 rounded-lg p-1 border border-slate-800">
            <button
              onClick={() => onSelectClass('class11')}
              className={`flex-1 py-1 text-xs font-semibold rounded-md transition-colors ${
                currentClass === 'class11'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Class 11 NCERT
            </button>
            <button
              onClick={() => onSelectClass('class12')}
              className={`flex-1 py-1 text-xs font-semibold rounded-md transition-colors ${
                currentClass === 'class12'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Class 12 NCERT
            </button>
          </div>
        </div>

        {/* Search Input for Fast Syllabus Navigation */}
        <div className="px-3 pt-3 pb-1">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search chapters or topics..."
              className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-8 pr-3 py-1.5 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-jee-cyan"
            />
          </div>
        </div>

        {/* Level 1 & 2: Chapter & Topic Tree */}
        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          {filteredChapters.map((chapter) => {
            const isSelectedChapter = currentChapterId === chapter.id;
            const isExpanded = expandedChapterIds[chapter.id] ?? isSelectedChapter;
            const completedCount = chapter.topics.filter((t) =>
              completedTopicIds.includes(t.id)
            ).length;
            const isAllCompleted =
              completedCount === chapter.topics.length && chapter.topics.length > 0;

            return (
              <div
                key={chapter.id}
                className={`rounded-xl border transition-all overflow-hidden ${
                  isSelectedChapter
                    ? 'border-slate-700 bg-slate-900/90'
                    : 'border-slate-900 bg-slate-900/30 hover:border-slate-800'
                }`}
              >
                {/* Chapter Header */}
                <div
                  onClick={() => {
                    toggleChapter(chapter.id);
                    onSelectChapter(chapter.id);
                  }}
                  className="p-3 cursor-pointer flex items-start justify-between gap-2 select-none group"
                >
                  <div className="flex items-start gap-2.5 flex-1 min-w-0">
                    <span className="flex items-center justify-center w-5 h-5 rounded bg-slate-800 text-[10px] font-mono font-bold text-slate-300 shrink-0 mt-0.5">
                      {chapter.chapterNumber}
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`text-xs font-bold truncate leading-tight group-hover:text-white transition-colors ${
                            isSelectedChapter ? 'text-jee-cyan' : 'text-slate-200'
                          }`}
                        >
                          {chapter.title}
                        </span>
                        {isAllCompleted && (
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        )}
                      </div>

                      <div className="flex items-center gap-2 mt-1 flex-wrap">
                        <span className="text-[10px] text-slate-400">
                          {chapter.topics.length} Topics
                          {(() => {
                            const subCount = chapter.topics.reduce(
                              (acc, t) => acc + (t.subtopics?.length || 0),
                              0
                            );
                            return subCount > 0 ? ` • ${subCount} Subtopics` : '';
                          })()}
                        </span>
                        <span className="text-[9px] font-bold text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20 flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                          2016-2025 PYQs
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-0.5 text-slate-500 group-hover:text-slate-300">
                    {isExpanded ? (
                      <ChevronDown className="w-4 h-4" />
                    ) : (
                      <ChevronRight className="w-4 h-4" />
                    )}
                  </div>
                </div>

                {/* Level 2: Nested Sequential Topics */}
                {isExpanded && (
                  <div className="px-2 pb-2 pt-1 border-t border-slate-800/60 space-y-1">
                    {chapter.topics.map((topic) => {
                      const isTopicActive =
                        isSelectedChapter && currentTopicId === topic.id;
                      const isDone = completedTopicIds.includes(topic.id);

                      return (
                        <div
                          key={topic.id}
                          onClick={() => {
                            onSelectChapter(chapter.id);
                            onSelectTopic(topic.id);
                            onCloseMobile();
                          }}
                          className={`flex items-start gap-2 py-2 px-2.5 rounded-lg text-xs cursor-pointer transition-colors ${
                            isTopicActive
                              ? 'bg-blue-600/20 text-white font-semibold border border-blue-500/30'
                              : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                          }`}
                        >
                          <span className="font-mono text-[11px] text-slate-500 shrink-0 mt-0.5">
                            {topic.topicNumber}
                          </span>
                          <div className="flex-1 min-w-0">
                            <span className="block leading-snug line-clamp-2">
                              {topic.title}
                            </span>
                            {topic.subtopics && topic.subtopics.length > 0 && (
                              <span className="block text-[10px] text-slate-500 mt-0.5 truncate">
                                {topic.subtopics.length} subtopic{topic.subtopics.length > 1 ? 's' : ''}: {topic.subtopics[0]}
                                {topic.subtopics.length > 1 ? ` +${topic.subtopics.length - 1}` : ''}
                              </span>
                            )}
                          </div>
                          {isDone && (
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          )}
                        </div>
                      );
                    })}

                    {/* Level 4: Pinned End-of-Chapter Cumulative Assessment */}
                    <div
                      onClick={() => {
                        onSelectChapter(chapter.id);
                        onSelectAssessment(chapter.id);
                        onCloseMobile();
                      }}
                      className={`flex items-center gap-2 py-2.5 px-3 rounded-lg text-xs font-bold cursor-pointer transition-all mt-1 border ${
                        isSelectedChapter && currentTopicId === 'assessment'
                          ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 shadow-sm'
                          : 'bg-slate-950/60 text-amber-400/90 hover:text-amber-300 border-amber-500/20 hover:border-amber-500/40'
                      }`}
                    >
                      <Trophy className="w-4 h-4 text-amber-400 shrink-0" />
                      <div className="flex-1 min-w-0">
                        <span className="block truncate text-[11px] uppercase tracking-wider">
                          Full-Chapter Assessment
                        </span>
                        <span className="text-[10px] text-slate-400 font-normal">
                          PYQ Vault & CBT Test
                        </span>
                      </div>
                      <ChevronRight className="w-3.5 h-3.5 text-amber-400/70 shrink-0" />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom User Progress Summary */}
        <div className="p-3 border-t border-slate-800/80 bg-slate-950 text-xs text-slate-400">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[11px] font-semibold text-slate-300">
              NCERT Topics Mastered
            </span>
            <span className="text-[11px] font-mono font-bold text-jee-cyan">
              {completedTopicIds.length} done
            </span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-blue-500 to-emerald-400 transition-all duration-300"
              style={{
                width: `${Math.min(
                  100,
                  Math.round(
                    (completedTopicIds.length /
                      Math.max(1, COMPLETE_SYLLABUS.reduce((sum, c) => sum + c.topics.length, 0))) *
                      100
                  )
                )}%`,
              }}
            />
          </div>
        </div>
      </aside>
    </>
  );
};
