'use client';

import React, { useState } from 'react';
import { PYQQuestion, UserAnswerRecord, UserProgressState } from '../types/jee';
import { PYQCard } from './PYQCard';
import { X, AlertTriangle, Bookmark, Filter, BookOpen } from 'lucide-react';

interface MistakeNotebookProps {
  allQuestions: PYQQuestion[];
  progressState: UserProgressState;
  onRecordAnswer: (record: UserAnswerRecord) => void;
  onToggleBookmark: (questionId: string) => void;
  onClose: () => void;
  defaultMode?: 'mistakes' | 'bookmarks';
}

export const MistakeNotebook: React.FC<MistakeNotebookProps> = ({
  allQuestions,
  progressState,
  onRecordAnswer,
  onToggleBookmark,
  onClose,
  defaultMode = 'mistakes',
}) => {
  const [mode, setMode] = useState<'mistakes' | 'bookmarks'>(defaultMode);
  const [selectedTag, setSelectedTag] = useState<string>('all');

  const questionMap = new Map<string, PYQQuestion>();
  allQuestions.forEach((q) => questionMap.set(q.id, q));

  // Collect mistake questions
  const mistakeEntries: { question: PYQQuestion; record: UserAnswerRecord }[] = [];
  Object.entries(progressState.answeredQuestions).forEach(([qId, record]) => {
    if (!record.isCorrect) {
      const q = questionMap.get(qId);
      if (q) {
        mistakeEntries.push({ question: q, record });
      }
    }
  });

  // Collect bookmark questions
  const bookmarkedQuestions: PYQQuestion[] = progressState.bookmarkedQuestionIds
    .map((qId) => questionMap.get(qId))
    .filter((q): q is PYQQuestion => !!q);

  const filteredMistakes = mistakeEntries.filter((item) => {
    if (selectedTag === 'all') return true;
    return item.record.mistakeTag === selectedTag;
  });

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMode('mistakes')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                mode === 'mistakes'
                  ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <AlertTriangle className="w-4 h-4 text-rose-400" />
              <span>Mistake Deck ({mistakeEntries.length})</span>
            </button>

            <button
              onClick={() => setMode('bookmarks')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                mode === 'bookmarks'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Bookmark className="w-4 h-4 text-amber-400" />
              <span>Saved Bookmarks ({bookmarkedQuestions.length})</span>
            </button>
          </div>

          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filters if in mistakes mode */}
        {mode === 'mistakes' && (
          <div className="p-3 border-b border-slate-800 bg-slate-950/40 flex flex-wrap items-center gap-2 text-xs">
            <span className="text-slate-400 font-semibold flex items-center gap-1">
              <Filter className="w-3.5 h-3.5 text-jee-cyan" /> Filter by error type:
            </span>
            {[
              { id: 'all', label: 'All Mistakes' },
              { id: 'calculation', label: 'Calculation Error' },
              { id: 'formula_forgotten', label: 'Formula Forgotten' },
              { id: 'conceptual_gap', label: 'Conceptual Gap' },
              { id: 'misread_question', label: 'Misread Question' },
            ].map((tag) => (
              <button
                key={tag.id}
                onClick={() => setSelectedTag(tag.id)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-semibold border transition-all ${
                  selectedTag === tag.id
                    ? 'bg-rose-600 text-white border-rose-500 shadow-sm'
                    : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-slate-200'
                }`}
              >
                {tag.label}
              </button>
            ))}
          </div>
        )}

        {/* Content list */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {mode === 'mistakes' ? (
            filteredMistakes.length === 0 ? (
              <div className="text-center py-16 text-slate-400 text-xs space-y-2">
                <AlertTriangle className="w-8 h-8 text-slate-600 mx-auto" />
                <p className="font-semibold text-slate-300">
                  {mistakeEntries.length === 0
                    ? 'Awesome! No recorded mistakes yet.'
                    : 'No mistakes under this category.'}
                </p>
                <p className="text-slate-500">
                  Whenever you answer a question incorrectly, tag it to revise here.
                </p>
              </div>
            ) : (
              filteredMistakes.map((entry, idx) => (
                <div key={entry.question.id} className="space-y-2">
                  {entry.record.mistakeNotes && (
                    <div className="px-4 py-2 rounded-lg bg-rose-950/40 border border-rose-900/40 text-xs text-rose-300 flex items-start gap-2">
                      <span className="font-bold shrink-0">Your Revision Note:</span>
                      <span>{entry.record.mistakeNotes}</span>
                    </div>
                  )}
                  <PYQCard
                    question={entry.question}
                    index={idx}
                    userRecord={entry.record}
                    onRecordAnswer={onRecordAnswer}
                    onToggleBookmark={onToggleBookmark}
                    isBookmarked={progressState.bookmarkedQuestionIds.includes(entry.question.id)}
                  />
                </div>
              ))
            )
          ) : bookmarkedQuestions.length === 0 ? (
            <div className="text-center py-16 text-slate-400 text-xs space-y-2">
              <Bookmark className="w-8 h-8 text-slate-600 mx-auto" />
              <p className="font-semibold text-slate-300">No bookmarked questions yet.</p>
              <p className="text-slate-500">
                Click the bookmark icon on any question to save it for late-night revision.
              </p>
            </div>
          ) : (
            bookmarkedQuestions.map((q, idx) => (
              <PYQCard
                key={q.id}
                question={q}
                index={idx}
                userRecord={progressState.answeredQuestions[q.id]}
                onRecordAnswer={onRecordAnswer}
                onToggleBookmark={onToggleBookmark}
                isBookmarked={true}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
};
