'use client';

import React, { useState } from 'react';
import { Chapter } from '../types/jee';
import { MathRenderer } from './MathRenderer';
import { X, Search, Sparkles } from 'lucide-react';

interface FormulaSheetModalProps {
  chapter: Chapter;
  onClose: () => void;
}

export const FormulaSheetModal: React.FC<FormulaSheetModalProps> = ({
  chapter,
  onClose,
}) => {
  const [search, setSearch] = useState<string>('');

  // Collect quick formulas plus all formulas from topics
  const allFormulas = [
    ...chapter.quickFormulaSheet.map((f) => ({
      name: f.name,
      formula: f.formula,
      note: f.note,
      source: 'High-Yield Sheet',
    })),
    ...chapter.topics.flatMap((t) =>
      t.theory.keyFormulas.map((kf) => ({
        name: `${kf.name} (${t.topicNumber})`,
        formula: kf.formula,
        note: `${kf.description}${kf.dimensionsOrUnits ? ` • Dimensions: ${kf.dimensionsOrUnits}` : ''}`,
        source: `Topic ${t.topicNumber}: ${t.title}`,
      }))
    ),
  ];

  const filtered = allFormulas.filter((f) => {
    if (!search.trim()) return true;
    const s = search.toLowerCase();
    return (
      f.name.toLowerCase().includes(s) ||
      f.note.toLowerCase().includes(s) ||
      f.source.toLowerCase().includes(s)
    );
  });

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-4xl w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <Sparkles className="w-5 h-5 text-amber-400 shrink-0" />
            <div className="min-w-0">
              <h3 className="text-base font-bold text-white truncate">
                Formula Quick-Sheet • {chapter.title}
              </h3>
              <p className="text-xs text-slate-400 truncate">
                Instant formula recall &amp; dimensional relations for JEE Mains
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search */}
        <div className="p-4 border-b border-slate-800/80 bg-slate-950/40">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search formulas, laws, or constants..."
              className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-jee-cyan"
            />
          </div>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6 overflow-y-auto overflow-x-hidden flex-1">
          {filtered.length === 0 ? (
            <div className="text-center py-8 text-slate-400 text-xs">
              No formulas matched your search.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filtered.map((item, idx) => (
                <div
                  key={idx}
                  className="min-w-0 p-4 rounded-xl bg-slate-950 border border-slate-800 flex flex-col gap-2.5 shadow-sm overflow-hidden"
                >
                  <div className="flex flex-col gap-1 min-w-0">
                    <span className="text-[10px] text-jee-cyan/80 font-mono truncate">
                      {item.source}
                    </span>
                    <span className="text-xs font-bold text-slate-100 leading-snug">
                      {item.name}
                    </span>
                  </div>

                  <div className="p-2.5 rounded-lg bg-slate-900 border border-slate-800/80 text-center overflow-x-auto">
                    <MathRenderer content={`$$${item.formula}$$`} />
                  </div>

                  <MathRenderer
                    content={item.note}
                    className="text-[11px] text-slate-400 leading-relaxed"
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
