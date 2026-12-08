'use client';

import React, { useState, useEffect, useRef } from 'react';
import { PYQQuestion, UserAnswerRecord } from '../types/jee';
import { MathRenderer } from './MathRenderer';
import {
  Bookmark,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Lightbulb,
  ChevronDown,
  ChevronUp,
  Clock,
  Check,
  Flag,
  RotateCcw,
} from 'lucide-react';

interface PYQCardProps {
  question: PYQQuestion;
  index: number;
  userRecord?: UserAnswerRecord;
  onRecordAnswer: (record: UserAnswerRecord) => void;
  onToggleBookmark: (questionId: string) => void;
  isBookmarked: boolean;
}

export const PYQCard: React.FC<PYQCardProps> = ({
  question,
  index,
  userRecord,
  onRecordAnswer,
  onToggleBookmark,
  isBookmarked,
}) => {
  const [isRetrying, setIsRetrying] = useState<boolean>(false);
  const [selectedOption, setSelectedOption] = useState<number | undefined>(
    userRecord?.selectedOption
  );
  const [numericalInput, setNumericalInput] = useState<string>(
    userRecord?.numericalInput || ''
  );
  const [showSolution, setShowSolution] = useState<boolean>(!!userRecord);
  const [showMistakeModal, setShowMistakeModal] = useState<boolean>(false);
  const [mistakeTag, setMistakeTag] = useState<UserAnswerRecord['mistakeTag']>(
    userRecord?.mistakeTag || 'calculation'
  );
  const [mistakeNotes, setMistakeNotes] = useState<string>(
    userRecord?.mistakeNotes || ''
  );

  // Real per-question elapsed timer
  const startTimeRef = useRef<number>(Date.now());
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);

  const isAttempted = !!userRecord && !isRetrying;
  const isCorrect = userRecord?.isCorrect ?? false;

  const hasAutoNumericalKey =
    question.type === 'numerical' &&
    question.numericalAnswer !== null &&
    question.numericalAnswer !== undefined;

  const isSelfVerifyNumerical = question.type === 'numerical' && !hasAutoNumericalKey;
  const isBonusQuestion =
    Boolean(question.isBonus) ||
    (question.type === 'mcq' &&
      (question.correctOptionIndex === null || question.correctOptionIndex === undefined));

  // Sync local state when switching question or external record updates
  useEffect(() => {
    if (!isRetrying) {
      setSelectedOption(userRecord?.selectedOption);
      setNumericalInput(userRecord?.numericalInput || '');
      setShowSolution(!!userRecord);
      setMistakeTag(userRecord?.mistakeTag || 'calculation');
      setMistakeNotes(userRecord?.mistakeNotes || '');
    }
  }, [question.id, userRecord, isRetrying]);

  // Run live per-question timer only while unanswered
  useEffect(() => {
    if (isAttempted) return;
    startTimeRef.current = Date.now();
    setElapsedSeconds(0);
    const id = setInterval(() => {
      setElapsedSeconds(Math.min(1800, Math.round((Date.now() - startTimeRef.current) / 1000)));
    }, 1000);
    return () => clearInterval(id);
  }, [question.id, isAttempted]);

  const computeTimeSpent = () =>
    Math.max(1, Math.min(1800, Math.round((Date.now() - startTimeRef.current) / 1000)));

  const handleSelectOption = (optIndex: number) => {
    if (isAttempted) return;
    setSelectedOption(optIndex);
  };

  const handleCheckAnswer = () => {
    const timeSpentSeconds = computeTimeSpent();
    if (question.type === 'mcq') {
      if (selectedOption === undefined) return;
      const correct = isBonusQuestion
        ? true
        : selectedOption === question.correctOptionIndex;
      onRecordAnswer({
        questionId: question.id,
        selectedOption,
        isCorrect: correct,
        timeSpentSeconds,
        attemptedAt: new Date().toISOString(),
        bookmarked: isBookmarked,
        mistakeTag: correct ? undefined : 'conceptual_gap',
      });
      setIsRetrying(false);
      setShowSolution(true);
    } else if (hasAutoNumericalKey) {
      if (!numericalInput.trim()) return;
      const val = parseFloat(numericalInput.trim());
      if (isNaN(val)) return;
      const target = question.numericalAnswer as number;
      const tolerance = question.numericalTolerance ?? 0.05;
      const correct = Math.abs(val - target) <= tolerance;
      onRecordAnswer({
        questionId: question.id,
        numericalInput: numericalInput.trim(),
        isCorrect: correct,
        timeSpentSeconds,
        attemptedAt: new Date().toISOString(),
        bookmarked: isBookmarked,
        mistakeTag: correct ? undefined : 'calculation',
      });
      setIsRetrying(false);
      setShowSolution(true);
    }
  };

  const handleSelfVerify = (correct: boolean) => {
    const timeSpentSeconds = computeTimeSpent();
    onRecordAnswer({
      questionId: question.id,
      numericalInput: numericalInput.trim() || undefined,
      isCorrect: correct,
      timeSpentSeconds,
      attemptedAt: new Date().toISOString(),
      bookmarked: isBookmarked,
      mistakeTag: correct ? undefined : 'calculation',
    });
    setIsRetrying(false);
    setShowSolution(true);
  };

  const handleStartRetry = () => {
    setSelectedOption(undefined);
    setNumericalInput('');
    setShowSolution(false);
    setShowMistakeModal(false);
    setIsRetrying(true);
    startTimeRef.current = Date.now();
    setElapsedSeconds(0);
  };

  const handleSaveMistake = () => {
    if (userRecord) {
      onRecordAnswer({
        ...userRecord,
        mistakeTag,
        mistakeNotes,
      });
      setShowMistakeModal(false);
    }
  };

  const displayTime = isAttempted
    ? userRecord?.timeSpentSeconds || elapsedSeconds
    : elapsedSeconds;

  return (
    <div
      id={question.id}
      className={`rounded-xl border transition-all duration-200 overflow-hidden shadow-lg ${
        isAttempted
          ? isCorrect
            ? 'bg-slate-900/95 border-emerald-500/40'
            : 'bg-slate-900/95 border-rose-500/40'
          : 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
      }`}
    >
      {/* Question Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 bg-slate-950/60 border-b border-slate-800/80">
        <div className="flex flex-wrap items-center gap-2">
          <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-jee-blue/20 text-jee-cyan font-mono text-xs font-bold border border-jee-blue/30">
            Q{index + 1}
          </span>

          {/* Exam Tag */}
          <span className="px-2.5 py-1 rounded-md text-xs font-medium bg-amber-500/10 text-amber-300 border border-amber-500/20 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
            {question.exam.formattedExam}
          </span>

          {/* Type Badge */}
          <span className="px-2 py-0.5 rounded text-[11px] font-medium bg-slate-800 text-slate-300 border border-slate-700">
            {question.type === 'mcq' ? 'MCQ (+4, -1)' : 'Numerical (+4, 0)'}
          </span>

          {/* Difficulty Badge */}
          <span
            className={`px-2 py-0.5 rounded text-[11px] font-semibold uppercase ${
              question.difficulty === 'easy'
                ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/20'
                : question.difficulty === 'medium'
                ? 'bg-sky-500/15 text-sky-400 border border-sky-500/20'
                : 'bg-rose-500/15 text-rose-400 border border-rose-500/20'
            }`}
          >
            {question.difficulty}
          </span>

          {/* Sub-topic Badge */}
          {(question.subtopicName || question.topicName) && (
            <span className="px-2 py-0.5 rounded text-[11px] font-medium bg-indigo-500/15 text-indigo-300 border border-indigo-500/25">
              {question.subtopicName || question.topicName}
            </span>
          )}

          {isBonusQuestion && (
            <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
              NTA Bonus (+4)
            </span>
          )}
        </div>

        {/* Action Controls: Timer, Re-attempt, Mistake Log & Bookmark */}
        <div className="flex items-center gap-2">
          <span
            className="flex items-center gap-1 px-2 py-1 rounded bg-slate-900 border border-slate-800 text-[11px] font-mono text-slate-400"
            title={isAttempted ? 'Time spent' : 'Live solve timer'}
          >
            <Clock className="w-3 h-3 text-jee-cyan" />
            <span>{displayTime}s</span>
          </span>

          {isAttempted && (
            <button
              onClick={handleStartRetry}
              title="Re-attempt this question"
              className="flex items-center gap-1 px-2.5 py-1 rounded text-xs font-medium bg-blue-500/10 text-sky-300 border border-blue-500/30 hover:bg-blue-500/20 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Re-attempt</span>
            </button>
          )}

          {isAttempted && !isCorrect && (
            <button
              onClick={() => setShowMistakeModal(!showMistakeModal)}
              title="Add to Mistake Notebook"
              className="flex items-center gap-1 px-2.5 py-1 rounded text-xs font-medium bg-rose-500/10 text-rose-400 border border-rose-500/30 hover:bg-rose-500/20 transition-colors"
            >
              <Flag className="w-3.5 h-3.5" />
              <span>Mistake Log</span>
            </button>
          )}

          <button
            onClick={() => onToggleBookmark(question.id)}
            className={`p-1.5 rounded-lg border transition-colors ${
              isBookmarked
                ? 'bg-amber-500/20 text-amber-400 border-amber-500/40'
                : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-slate-200'
            }`}
            title={isBookmarked ? 'Bookmarked' : 'Bookmark Question'}
          >
            <Bookmark className="w-4 h-4 fill-current" />
          </button>
        </div>
      </div>

      {/* Mistake Notebook Mini Form Modal */}
      {showMistakeModal && (
        <div className="bg-rose-950/30 border-b border-rose-900/50 p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-rose-300 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-rose-400" />
              Diagnose & Tag Your Mistake for Revision
            </span>
            <button
              onClick={() => setShowMistakeModal(false)}
              className="text-xs text-slate-400 hover:text-slate-200"
            >
              Cancel
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[
              { id: 'calculation', label: 'Calculation Error' },
              { id: 'formula_forgotten', label: 'Forgot Formula' },
              { id: 'conceptual_gap', label: 'Concept Gap' },
              { id: 'misread_question', label: 'Misread Question' },
            ].map((tag) => (
              <button
                key={tag.id}
                type="button"
                onClick={() => setMistakeTag(tag.id as any)}
                className={`px-2 py-1.5 rounded text-xs text-center border font-medium ${
                  mistakeTag === tag.id
                    ? 'bg-rose-500/30 text-rose-200 border-rose-500'
                    : 'bg-slate-900/80 text-slate-400 border-slate-700 hover:border-slate-600'
                }`}
              >
                {tag.label}
              </button>
            ))}
          </div>
          <textarea
            value={mistakeNotes}
            onChange={(e) => setMistakeNotes(e.target.value)}
            placeholder="Self-correction note: What went wrong? Why did you pick that option?"
            rows={2}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg p-2.5 text-xs text-slate-200 focus:outline-none focus:border-rose-500"
          />
          <button
            onClick={handleSaveMistake}
            className="px-3 py-1.5 bg-rose-600 hover:bg-rose-500 text-white rounded-lg text-xs font-semibold transition-colors"
          >
            Save to Mistake Deck
          </button>
        </div>
      )}

      {/* Question Body */}
      <div className="p-6 space-y-5">
        <MathRenderer content={question.question} className="text-slate-100 text-[15px] font-medium" />

        {question.diagramSvg && (
          <div
            className="my-4 p-4 rounded-xl bg-slate-950/80 border border-slate-800 flex justify-center"
            dangerouslySetInnerHTML={{ __html: question.diagramSvg }}
          />
        )}

        {/* Options for MCQ */}
        {question.type === 'mcq' && question.options && (
          <div className="space-y-2.5 pt-2">
            {question.options.map((option, optIdx) => {
              const isSelected = selectedOption === optIdx;
              const isOptionCorrect = !isBonusQuestion && optIdx === question.correctOptionIndex;

              let optionStyle =
                'bg-slate-800/40 hover:bg-slate-800 border-slate-800 text-slate-200';

              if (isAttempted) {
                if (isOptionCorrect) {
                  optionStyle =
                    'bg-emerald-950/40 border-emerald-500/60 text-emerald-300 font-semibold shadow-sm shadow-emerald-950/50';
                } else if (isSelected && !isOptionCorrect && !isBonusQuestion) {
                  optionStyle =
                    'bg-rose-950/40 border-rose-500/60 text-rose-300 font-semibold shadow-sm shadow-rose-950/50';
                } else {
                  optionStyle = 'opacity-50 bg-slate-900/40 border-slate-800/60 text-slate-400';
                }
              } else if (isSelected) {
                optionStyle = 'bg-jee-blue/20 border-jee-cyan text-white shadow-sm shadow-jee-blue/30';
              }

              return (
                <div
                  key={optIdx}
                  onClick={() => handleSelectOption(optIdx)}
                  className={`flex items-start gap-3.5 p-3.5 rounded-xl border text-sm cursor-pointer transition-all duration-150 ${optionStyle}`}
                >
                  <div
                    className={`flex items-center justify-center w-6 h-6 rounded-lg text-xs font-bold shrink-0 ${
                      isAttempted
                        ? isOptionCorrect
                          ? 'bg-emerald-500 text-slate-950'
                          : isSelected && !isBonusQuestion
                          ? 'bg-rose-500 text-white'
                          : 'bg-slate-800 text-slate-400'
                        : isSelected
                        ? 'bg-jee-cyan text-slate-950'
                        : 'bg-slate-800 text-slate-300'
                    }`}
                  >
                    {String.fromCharCode(65 + optIdx)}
                  </div>
                  <div className="pt-0.5 flex-1">
                    <MathRenderer content={option} inline />
                  </div>
                  {isAttempted && isOptionCorrect && (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  )}
                  {isAttempted && isSelected && !isOptionCorrect && !isBonusQuestion && (
                    <XCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Numerical Value Input */}
        {question.type === 'numerical' && (
          <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative flex-1">
              <input
                type="number"
                step="any"
                disabled={isAttempted}
                value={numericalInput}
                onChange={(e) => setNumericalInput(e.target.value)}
                placeholder="Enter numerical answer (e.g. 22.5)"
                className={`w-full bg-slate-950 border rounded-xl px-4 py-3 text-sm text-slate-100 placeholder:text-slate-500 font-mono focus:outline-none ${
                  isAttempted
                    ? isCorrect
                      ? 'border-emerald-500 bg-emerald-950/20'
                      : 'border-rose-500 bg-rose-950/20'
                    : 'border-slate-700 focus:border-jee-cyan'
                }`}
              />
            </div>
            {isAttempted && hasAutoNumericalKey && (
              <div
                className={`px-4 py-2.5 rounded-xl text-xs font-mono font-bold flex items-center gap-2 border ${
                  isCorrect
                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                    : 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                }`}
              >
                {isCorrect ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                <span>
                  Correct Answer: {question.numericalAnswer} (Tolerance ±
                  {question.numericalTolerance ?? 0.05})
                </span>
              </div>
            )}
            {isSelfVerifyNumerical && !isAttempted && (
              <span className="text-[11px] text-amber-300/90 bg-amber-500/10 border border-amber-500/25 px-3 py-2 rounded-xl">
                Symbolic / Archive numerical — view solution below to self-verify
              </span>
            )}
          </div>
        )}

        {/* Submit & Solution Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-800/80">
          <div className="flex flex-wrap items-center gap-2">
            {!isAttempted ? (
              isSelfVerifyNumerical ? (
                <>
                  <button
                    onClick={() => handleSelfVerify(true)}
                    className="px-4 py-2 rounded-xl bg-emerald-600/25 hover:bg-emerald-600/40 text-emerald-300 border border-emerald-500/40 text-xs font-bold flex items-center gap-1.5"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Mark Correct (+4)</span>
                  </button>
                  <button
                    onClick={() => handleSelfVerify(false)}
                    className="px-4 py-2 rounded-xl bg-rose-600/25 hover:bg-rose-600/40 text-rose-300 border border-rose-500/40 text-xs font-bold flex items-center gap-1.5"
                  >
                    <XCircle className="w-4 h-4" />
                    <span>Add to Mistake Deck</span>
                  </button>
                </>
              ) : (
                <button
                  onClick={handleCheckAnswer}
                  disabled={
                    question.type === 'mcq'
                      ? selectedOption === undefined
                      : !numericalInput.trim()
                  }
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-bold tracking-wide uppercase shadow-md shadow-blue-900/30 transition-all flex items-center gap-2"
                >
                  <Check className="w-4 h-4" />
                  <span>{isRetrying ? 'Submit Re-attempt' : 'Submit & Check Answer'}</span>
                </button>
              )
            ) : (
              <div className="flex items-center gap-2">
                <span
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 ${
                    isCorrect
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                      : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                  }`}
                >
                  {isCorrect ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" /> +4 Marks Awarded
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4" />
                      {question.type === 'mcq' ? '-1 Penalty (Wrong)' : '0 Marks (Incorrect)'}
                    </>
                  )}
                </span>
              </div>
            )}
          </div>

          <button
            onClick={() => setShowSolution(!showSolution)}
            className="flex items-center gap-1.5 text-xs font-semibold text-sky-400 hover:text-sky-300 transition-colors"
          >
            <span>{showSolution ? 'Hide Step-by-Step Solution' : 'View Step-by-Step Solution'}</span>
            {showSolution ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        </div>

        {/* Detailed KaTeX Solution & Exam Insights */}
        {showSolution && (
          <div className="mt-4 pt-4 border-t border-slate-800 space-y-4">
            <div className="p-3.5 rounded-xl bg-blue-950/30 border border-blue-900/40 flex items-start gap-3">
              <Lightbulb className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div className="text-xs">
                <span className="font-bold text-amber-300 uppercase tracking-wide">Key JEE Concept: </span>
                <span className="text-slate-300">{question.keyConcept}</span>
              </div>
            </div>

            {question.trapAlert && (
              <div className="p-3.5 rounded-xl bg-amber-950/30 border border-amber-900/40 flex items-start gap-3">
                <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <div className="text-xs">
                  <span className="font-bold text-amber-300 uppercase tracking-wide">Common JEE Trap: </span>
                  <span className="text-amber-200/90">{question.trapAlert}</span>
                </div>
              </div>
            )}

            <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <span>Step-by-Step Solution</span>
              </div>
              <MathRenderer content={question.explanation} className="text-sm text-slate-200" />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
