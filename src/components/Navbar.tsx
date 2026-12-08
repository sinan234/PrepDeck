'use client';

import React, { useRef } from 'react';
import { SubjectId, ClassLevel, UserProgressState } from '../types/jee';
import { exportProgressAsJSON, parseProgressBackupJSON } from '../utils/storage';
import {
  Menu,
  Download,
  Upload,
  Bookmark,
  AlertTriangle,
  BarChart2,
  Sparkles,
  LogOut,
  Cloud,
  Database,
  User,
  Trophy,
  LineChart,
  Wand2,
} from 'lucide-react';

interface NavbarProps {
  currentSubject: SubjectId;
  currentClass: ClassLevel;
  currentChapterTitle: string;
  progressState: UserProgressState;
  userName?: string;
  userEmail?: string;
  dbSyncState?: 'synced' | 'syncing' | 'schema_missing' | 'error';
  onOpenMobileSidebar: () => void;
  onOpenMistakeNotebook: () => void;
  onOpenBookmarks: () => void;
  onOpenFormulaSheet: () => void;
  onOpenAnalytics: () => void;
  onOpenExamAnalyser?: () => void;
  onOpenFullMock?: () => void;
  onOpenQuestionStudio?: () => void;
  onProgressImported: (newState: UserProgressState) => void;
  onOpenDbSetup?: () => void;
  onLogout?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentSubject,
  currentClass,
  currentChapterTitle,
  progressState,
  userName,
  userEmail,
  dbSyncState = 'synced',
  onOpenMobileSidebar,
  onOpenMistakeNotebook,
  onOpenBookmarks,
  onOpenFormulaSheet,
  onOpenAnalytics,
  onOpenExamAnalyser,
  onOpenFullMock,
  onOpenQuestionStudio,
  onProgressImported,
  onOpenDbSetup,
  onLogout,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const mistakeCount = Object.values(progressState.answeredQuestions).filter(
    (a) => !a.isCorrect
  ).length;
  const bookmarkCount = progressState.bookmarkedQuestionIds.length;

  const handleExport = () => {
    exportProgressAsJSON(progressState);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const text = event.target?.result as string;
        const state = parseProgressBackupJSON(text);
        onProgressImported(state);
      } catch {
        alert('Failed to import backup JSON. Please check file format.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <header className="sticky top-0 z-30 lg:pl-80 bg-slate-950/90 backdrop-blur-md border-b border-slate-800/80 px-3 sm:px-6 py-2.5">
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
        {/* Left: Mobile Menu Toggle & Chapter Breadcrumb */}
        <div className="flex items-center gap-2.5 min-w-0 flex-1 basis-52">
          <button
            onClick={onOpenMobileSidebar}
            className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-white lg:hidden shrink-0"
            title="Open Menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 sm:gap-2 text-xs min-w-0">
              <span className="capitalize font-bold text-jee-cyan shrink-0">
                {currentSubject}
              </span>
              <span className="text-slate-600 shrink-0">•</span>
              <span className="text-slate-400 capitalize shrink-0 hidden xs:inline sm:inline">
                {currentClass === 'class11' ? 'Class 11' : 'Class 12'}
              </span>
              <span className="text-slate-600 shrink-0 hidden sm:inline">•</span>
              <span className="text-white font-semibold truncate">
                {currentChapterTitle}
              </span>
            </div>
          </div>
        </div>

        {/* Right: Revision Tools, DB Sync Status & Account Controls */}
        <div className="flex flex-wrap items-center gap-1.5 max-w-full">
          {/* 2-Mode Question Studio (Random PYQs + AI Expected) */}
          {onOpenQuestionStudio && (
            <button
              onClick={onOpenQuestionStudio}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-gradient-to-r from-purple-500/20 to-cyan-500/20 hover:from-purple-500/30 hover:to-cyan-500/30 text-purple-200 border border-purple-500/40 text-xs font-bold whitespace-nowrap transition-colors"
              title="Open Question Studio (Random Real PYQs & Gemini 2-Agent AI Expected Questions)"
            >
              <Wand2 className="w-3.5 h-3.5 text-purple-300 shrink-0" />
              <span>AI / Random Qs</span>
            </button>
          )}

          {/* Full 75-Q JEE Main Mock Exam */}
          {onOpenFullMock && (
            <button
              onClick={onOpenFullMock}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-xs font-bold whitespace-nowrap transition-colors"
              title="Launch 75-Question Full JEE Main Mock Exam (3 Hours)"
            >
              <Trophy className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span className="hidden sm:inline">Full Mock</span>
            </button>
          )}

          {/* Exam Analyser (154 Shift Papers + Mock Telemetry) */}
          {onOpenExamAnalyser && (
            <button
              onClick={onOpenExamAnalyser}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-blue-500/15 hover:bg-blue-500/25 text-jee-cyan border border-blue-500/35 text-xs font-bold whitespace-nowrap transition-colors"
              title="Open NTA Exam Analyser (154 Shift Papers, Trends & Mock Analytics)"
            >
              <LineChart className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">Exam Analyser</span>
            </button>
          )}

          {/* Formula Quick-Sheet Trigger */}
          <button
            onClick={onOpenFormulaSheet}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 text-xs font-semibold whitespace-nowrap transition-colors"
            title="Open Chapter Formula Sheet"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span className="hidden sm:inline">Formulas</span>
          </button>

          {/* Bookmarks */}
          <button
            onClick={onOpenBookmarks}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 text-xs font-semibold whitespace-nowrap transition-colors"
            title="Bookmarked Questions"
          >
            <Bookmark className="w-3.5 h-3.5 text-amber-400 fill-amber-400/20 shrink-0" />
            <span className="hidden sm:inline">Saved</span>
            {bookmarkCount > 0 && (
              <span className="px-1.5 py-0.2 rounded-full bg-amber-500/20 text-amber-300 font-mono text-[10px] font-bold">
                {bookmarkCount}
              </span>
            )}
          </button>

          {/* Mistake Notebook */}
          <button
            onClick={onOpenMistakeNotebook}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-rose-950/30 hover:bg-rose-950/50 text-rose-300 border border-rose-900/40 text-xs font-semibold whitespace-nowrap transition-colors"
            title="Mistake Notebook"
          >
            <AlertTriangle className="w-3.5 h-3.5 text-rose-400 shrink-0" />
            <span className="hidden sm:inline">Mistakes</span>
            {mistakeCount > 0 && (
              <span className="px-1.5 py-0.2 rounded-full bg-rose-500/20 text-rose-300 font-mono text-[10px] font-bold">
                {mistakeCount}
              </span>
            )}
          </button>

          {/* Performance Analytics */}
          <button
            onClick={onOpenAnalytics}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 text-xs font-semibold whitespace-nowrap transition-colors"
            title="Performance Diagnostic"
          >
            <BarChart2 className="w-3.5 h-3.5 text-jee-cyan shrink-0" />
            <span className="hidden sm:inline">Diagnostic</span>
          </button>

          {/* 1-Click Backup Export & Import */}
          <div className="hidden xl:flex items-center border-l border-slate-800 pl-2 ml-0.5 gap-1">
            <button
              onClick={handleExport}
              title="1-Click JSON Backup Export"
              className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors"
            >
              <Download className="w-4 h-4" />
            </button>

            <button
              onClick={() => fileInputRef.current?.click()}
              title="Import JSON Backup into Supabase DB"
              className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors"
            >
              <Upload className="w-4 h-4" />
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept=".json"
              onChange={handleFileChange}
              className="hidden"
            />
          </div>

          {/* DB Sync Status & Student Account */}
          <div className="flex items-center gap-1.5 sm:border-l sm:border-slate-800 sm:pl-2">
            {dbSyncState === 'schema_missing' ? (
              <button
                onClick={onOpenDbSetup}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-xs font-bold animate-pulse"
                title="Click to set up Supabase database tables"
              >
                <Database className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Setup DB Tables</span>
              </button>
            ) : (
              <span
                className={`hidden md:flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold border ${
                  dbSyncState === 'syncing'
                    ? 'bg-blue-500/10 text-sky-300 border-blue-500/30'
                    : dbSyncState === 'error'
                    ? 'bg-rose-500/10 text-rose-300 border-rose-500/30'
                    : 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25'
                }`}
                title={userEmail ? `Cloud synced for ${userEmail}` : 'Supabase DB connected'}
              >
                <Cloud className="w-3.5 h-3.5" />
                <span>{dbSyncState === 'syncing' ? 'Saving...' : 'DB Synced'}</span>
              </span>
            )}

            {(userName || userEmail) && (
              <div
                className="hidden lg:flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-200 max-w-[140px]"
                title={userEmail}
              >
                <User className="w-3.5 h-3.5 text-jee-cyan shrink-0" />
                <span className="truncate font-semibold">
                  {userName || userEmail?.split('@')[0]}
                </span>
              </div>
            )}

            {onLogout && (
              <button
                onClick={onLogout}
                title="Sign Out"
                className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-900 hover:bg-rose-950/50 text-slate-300 hover:text-rose-300 border border-slate-800 hover:border-rose-900/50 text-xs font-semibold transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
