'use client';

import React, { useState } from 'react';
import { Chapter, CBTTestSession, PYQQuestion } from '../types/jee';
import { CBTMockTest } from './CBTMockTest';
import { X, Trophy, Play, Clock, Loader2, Sparkles } from 'lucide-react';

interface FullMockModalProps {
  onClose: () => void;
  onSaveCBTSession: (session: CBTTestSession) => void;
  onSelectTopic: (topicId: string) => void;
}

const FULL_MOCK_CHAPTER_META: Chapter = {
  id: 'full-jee-main-mock',
  chapterNumber: 0,
  title: 'Full JEE Main Mock Exam (PCM • 75 Questions)',
  subject: 'physics',
  classLevel: 'class12',
  description: 'Full NTA JEE Main simulation: 25 Physics + 25 Chemistry + 25 Mathematics in 180 minutes.',
  weightage: '300 Marks (+4 / -1)',
  quickFormulaSheet: [],
  topics: [
    {
      id: 'physics',
      chapterId: 'full-jee-main-mock',
      topicNumber: 'P',
      title: 'Physics (25 Questions)',
      ncertReference: 'Class 11 & 12 Physics',
      theory: { overview: '', keyFormulas: [], coreConcepts: [], jeeTraps: [], shortcuts: [] },
      pyqs: [],
    },
    {
      id: 'chemistry',
      chapterId: 'full-jee-main-mock',
      topicNumber: 'C',
      title: 'Chemistry (25 Questions)',
      ncertReference: 'Class 11 & 12 Chemistry',
      theory: { overview: '', keyFormulas: [], coreConcepts: [], jeeTraps: [], shortcuts: [] },
      pyqs: [],
    },
    {
      id: 'mathematics',
      chapterId: 'full-jee-main-mock',
      topicNumber: 'M',
      title: 'Mathematics (25 Questions)',
      ncertReference: 'Class 11 & 12 Mathematics',
      theory: { overview: '', keyFormulas: [], coreConcepts: [], jeeTraps: [], shortcuts: [] },
      pyqs: [],
    },
  ],
};

export const FullMockModal: React.FC<FullMockModalProps> = ({
  onClose,
  onSaveCBTSession,
  onSelectTopic,
}) => {
  const [yearPool, setYearPool] = useState<'recent' | 'latest' | 'all'>('recent');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [mockQuestions, setMockQuestions] = useState<(PYQQuestion & { subject?: string })[] | null>(
    null
  );

  const handleStartFullMock = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/pyqs?fullMock=true&yearPool=${yearPool}`);
      if (!res.ok) throw new Error('Failed to fetch mock paper');
      const data = await res.json();
      const mapped = (data.questions || []).map((q: any) => ({
        ...q,
        topicId: q.subject || 'physics',
        subtopicName: q.topicName || 'General',
      }));
      setMockQuestions(mapped);
    } catch (err: any) {
      setError(err?.message || 'Unable to generate mock paper.');
    } finally {
      setLoading(false);
    }
  };

  if (mockQuestions) {
    return (
      <div className="fixed inset-0 z-50 bg-slate-950 overflow-y-auto p-6">
        <CBTMockTest
          chapter={FULL_MOCK_CHAPTER_META}
          questionsOverride={mockQuestions}
          timeLimitSecondsOverride={180 * 60}
          testTitleOverride={`JEE Main Full Mock (${yearPool === 'recent' ? '2022–2025' : yearPool === 'latest' ? '2024–2025' : '2016–2025'})`}
          isFullJeeMock={true}
          onFinishTest={onSaveCBTSession}
          onExitTest={onClose}
          onSelectTopic={(tId) => {
            onClose();
            onSelectTopic(tId);
          }}
        />
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-amber-500/40 rounded-2xl max-w-xl w-full shadow-2xl overflow-hidden">
        <div className="px-6 py-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Trophy className="w-5 h-5 text-amber-400" />
            <h3 className="text-base font-bold text-white">
              Full JEE Main 300-Mark NTA Simulator
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5 text-xs">
          <div className="p-4 rounded-xl bg-gradient-to-br from-amber-950/30 to-indigo-950/30 border border-amber-500/30 space-y-2">
            <div className="font-bold text-amber-300 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" />
              <span>Exact NTA Paper Blueprint</span>
            </div>
            <p className="text-slate-300 leading-relaxed">
              Automatically samples <strong>75 verified PYQs</strong> across all 90 datasets:
              <br />• <strong>Physics:</strong> 20 MCQs + 5 Numericals (25 Qs)
              <br />• <strong>Chemistry:</strong> 20 MCQs + 5 Numericals (25 Qs)
              <br />• <strong>Mathematics:</strong> 20 MCQs + 5 Numericals (25 Qs)
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 text-center">
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
              <div className="text-slate-400">Duration</div>
              <div className="text-base font-bold text-amber-300 flex items-center justify-center gap-1 mt-0.5">
                <Clock className="w-4 h-4" /> 180 Minutes
              </div>
            </div>
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
              <div className="text-slate-400">Maximum Marks</div>
              <div className="text-base font-bold text-emerald-400 mt-0.5">300 (+4 / -1)</div>
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-slate-300 font-semibold block">Select PYQ Era</label>
            <select
              value={yearPool}
              onChange={(e) => setYearPool(e.target.value as any)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl p-2.5 text-slate-200 focus:outline-none focus:border-amber-400"
            >
              <option value="recent">Recent NTA Shifts (2022–2025) — Recommended</option>
              <option value="latest">Latest Shifts Only (2024–2025)</option>
              <option value="all">Full Archive (2016–2025)</option>
            </select>
          </div>

          {error && (
            <div className="p-3 rounded-xl bg-rose-950/40 border border-rose-500/40 text-rose-200">
              {error}
            </div>
          )}

          <button
            disabled={loading}
            onClick={handleStartFullMock}
            className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 disabled:opacity-50 text-slate-950 font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Assembling 75-Question Paper...</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current" />
                <span>Launch 3-Hour JEE Main Mock Test</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
