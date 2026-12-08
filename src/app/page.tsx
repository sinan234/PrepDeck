'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import type { Session, User } from '@supabase/supabase-js';
import {
  SubjectId,
  ClassLevel,
  UserProgressState,
  UserAnswerRecord,
  CBTTestSession,
  Chapter,
  Topic,
  PYQQuestion,
} from '../types/jee';
import { getChapterById, COMPLETE_SYLLABUS } from '../data';
import { DEFAULT_PROGRESS_STATE } from '../utils/storage';
import { mapQuestionsIntoChapter } from '../utils/chapterLoader';
import { supabase } from '../lib/supabase';
import {
  fetchAllUserProgress,
  upsertQuestionAttemptInDb,
  setBookmarkInDb,
  setTopicCompletedInDb,
  saveCbtSessionInDb,
  saveLastVisitedInDb,
  importProgressToDb,
  DbProfile,
} from '../utils/dbProgress';
import { AuthScreen } from '../components/AuthScreen';
import { DatabaseSetupModal } from '../components/DatabaseSetupModal';
import { Sidebar } from '../components/Sidebar';
import { Navbar } from '../components/Navbar';
import { TopicView } from '../components/TopicView';
import { ChapterAssessment } from '../components/ChapterAssessment';
import { FormulaSheetModal } from '../components/FormulaSheetModal';
import { MistakeNotebook } from '../components/MistakeNotebook';
import { AnalyticsModal } from '../components/AnalyticsModal';
import { FullMockModal } from '../components/FullMockModal';
import { ExamAnalyserModal } from '../components/ExamAnalyserModal';
import { QuestionStudioModal } from '../components/QuestionStudioModal';
import { Sparkles, Layers, ArrowRight, Loader2, Database } from 'lucide-react';

export default function Home() {
  // Auth & Database State
  const [authSession, setAuthSession] = useState<Session | null>(null);
  const [isAuthChecking, setIsAuthChecking] = useState<boolean>(true);
  const [userProfile, setUserProfile] = useState<DbProfile | null>(null);
  const [dbSyncState, setDbSyncState] = useState<
    'synced' | 'syncing' | 'schema_missing' | 'error'
  >('synced');
  const [showDbSetupModal, setShowDbSetupModal] = useState<boolean>(false);
  const [hasLoadedDb, setHasLoadedDb] = useState<boolean>(false);
  const [questionChapterMap, setQuestionChapterMap] = useState<Record<string, string>>({});

  // Progress State (Backed by Supabase Postgres)
  const [progressState, setProgressState] = useState<UserProgressState>(DEFAULT_PROGRESS_STATE);

  // Navigation State
  const [currentSubject, setCurrentSubject] = useState<SubjectId>('physics');
  const [currentClass, setCurrentClass] = useState<ClassLevel>('class11');
  const [currentChapterId, setCurrentChapterId] = useState<string>(
    'physics-class11-ch01-units-and-measurements'
  );
  const [currentTopicId, setCurrentTopicId] = useState<string | 'assessment'>(
    'phy-c11-ch01-top01'
  );

  // Modals
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState<boolean>(false);
  const [showFormulaSheet, setShowFormulaSheet] = useState<boolean>(false);
  const [showMistakeDeck, setShowMistakeDeck] = useState<boolean>(false);
  const [showBookmarks, setShowBookmarks] = useState<boolean>(false);
  const [showAnalytics, setShowAnalytics] = useState<boolean>(false);
  const [showFullMock, setShowFullMock] = useState<boolean>(false);
  const [showExamAnalyser, setShowExamAnalyser] = useState<boolean>(false);
  const [showQuestionStudio, setShowQuestionStudio] = useState<boolean>(false);

  // Cross-chapter Mistake & Bookmark Cache
  const [extraQuestionsPool, setExtraQuestionsPool] = useState<PYQQuestion[]>([]);

  const lastVisitedTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const loadUserFromDb = useCallback(async (user: User) => {
    setDbSyncState('syncing');
    const result = await fetchAllUserProgress(
      user.id,
      user.email || '',
      user.user_metadata
    );

    setUserProfile(result.profile);
    setQuestionChapterMap(result.questionChapters);

    if (result.schemaMissing) {
      setDbSyncState('schema_missing');
      setShowDbSetupModal(true);
      setHasLoadedDb(true);
      return;
    }

    if (result.errorMessage) {
      console.error('Supabase load error:', result.errorMessage);
      setDbSyncState('error');
    } else {
      setDbSyncState('synced');
    }

    setProgressState(result.state);

    if (result.state.lastVisited) {
      const matchedChapter = COMPLETE_SYLLABUS.find(
        (c) => c.id === result.state.lastVisited.chapterId
      );
      if (matchedChapter) {
        setCurrentSubject(matchedChapter.subject);
        setCurrentClass(matchedChapter.classLevel);
        setCurrentChapterId(matchedChapter.id);
        const hasTopic =
          result.state.lastVisited.topicId === 'assessment' ||
          matchedChapter.topics.some((t) => t.id === result.state.lastVisited.topicId);
        setCurrentTopicId(
          hasTopic ? result.state.lastVisited.topicId : matchedChapter.topics[0]?.id || 'assessment'
        );
      }
    }

    setHasLoadedDb(true);
  }, []);

  // Initialize Auth & Keep Persistent Session across reloads
  useEffect(() => {
    let mounted = true;

    supabase.auth.getSession().then(({ data }) => {
      if (!mounted) return;
      setAuthSession(data.session);
      setIsAuthChecking(false);
      if (data.session?.user) {
        loadUserFromDb(data.session.user);
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      if (!mounted) return;
      setAuthSession(nextSession);
      setIsAuthChecking(false);
      if (nextSession?.user) {
        loadUserFromDb(nextSession.user);
      } else {
        setHasLoadedDb(false);
        setUserProfile(null);
        setProgressState(DEFAULT_PROGRESS_STATE);
        setQuestionChapterMap({});
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [loadUserFromDb]);

  // Persist lastVisited navigation state to Supabase DB (debounced)
  useEffect(() => {
    const userId = authSession?.user?.id;
    if (!userId || !hasLoadedDb || dbSyncState === 'schema_missing') return;

    if (lastVisitedTimerRef.current) {
      clearTimeout(lastVisitedTimerRef.current);
    }

    lastVisitedTimerRef.current = setTimeout(() => {
      saveLastVisitedInDb(userId, {
        subject: currentSubject,
        classLevel: currentClass,
        chapterId: currentChapterId,
        topicId: currentTopicId,
      });
    }, 500);

    return () => {
      if (lastVisitedTimerRef.current) {
        clearTimeout(lastVisitedTimerRef.current);
      }
    };
  }, [
    authSession?.user?.id,
    hasLoadedDb,
    dbSyncState,
    currentSubject,
    currentClass,
    currentChapterId,
    currentTopicId,
  ]);

  // Current Chapter Data
  const staticChapter = getChapterById(currentChapterId);
  const syllabusChapterItem = COMPLETE_SYLLABUS.find((c) => c.id === currentChapterId);
  const [dynamicChapter, setDynamicChapter] = useState<Chapter | null>(null);
  const [isLoadingDynamic, setIsLoadingDynamic] = useState<boolean>(false);

  // Dynamic API Fetcher for Any Chapter (2016 - 2025)
  useEffect(() => {
    let isMounted = true;
    setIsLoadingDynamic(true);
    setDynamicChapter(null);

    const syllabusItem = COMPLETE_SYLLABUS.find((c) => c.id === currentChapterId);
    const apiQuery = syllabusItem?.pyqSlugs?.length
      ? `slugs=${encodeURIComponent(syllabusItem.pyqSlugs.join(','))}&subject=${currentSubject}`
      : `chapter=${encodeURIComponent(currentChapterId)}&subject=${currentSubject}`;

    fetch(`/api/pyqs?${apiQuery}`)
      .then((res) => {
        if (!res.ok) throw new Error('Not found');
        return res.json();
      })
      .then((data) => {
        if (!isMounted || !data.questions || !syllabusItem) return;
        const builtChapter = mapQuestionsIntoChapter(syllabusItem, data.questions);
        setDynamicChapter(builtChapter);
      })
      .catch((err) => {
        console.log('No external dynamic API data, using static chapter if available', err);
      })
      .finally(() => {
        if (isMounted) setIsLoadingDynamic(false);
      });

    return () => {
      isMounted = false;
    };
  }, [currentChapterId, currentSubject]);

  const activeChapter = dynamicChapter || staticChapter;

  // Hydrate cross-chapter questions when opening Mistake Notebook or Bookmarks
  useEffect(() => {
    if (!showMistakeDeck && !showBookmarks) return;

    const neededQuestionIds = new Set<string>([
      ...Object.entries(progressState.answeredQuestions)
        .filter(([, r]) => !r.isCorrect)
        .map(([id]) => id),
      ...progressState.bookmarkedQuestionIds,
    ]);

    const currentIds = new Set(
      (activeChapter?.topics.flatMap((t) => t.pyqs.map((q) => q.id)) || []).concat(
        extraQuestionsPool.map((q) => q.id)
      )
    );

    const missingChapterIds = Array.from(
      new Set(
        Array.from(neededQuestionIds)
          .filter((qId) => !currentIds.has(qId))
          .map((qId) => questionChapterMap[qId])
          .filter((chId): chId is string => Boolean(chId) && chId !== currentChapterId)
      )
    );

    if (missingChapterIds.length === 0) return;

    let mounted = true;
    Promise.all(
      missingChapterIds.map(async (chId) => {
        const syl = COMPLETE_SYLLABUS.find((c) => c.id === chId);
        if (!syl) return [];
        const res = await fetch(
          `/api/pyqs?slugs=${encodeURIComponent(syl.pyqSlugs.join(','))}&subject=${syl.subject}`
        );
        if (!res.ok) return [];
        const json = await res.json();
        const ch = mapQuestionsIntoChapter(syl, json.questions || []);
        return ch.topics.flatMap((t) => t.pyqs);
      })
    ).then((batches) => {
      if (!mounted) return;
      const flat = batches.flat();
      if (flat.length > 0) {
        setExtraQuestionsPool((prev) => {
          const seen = new Set(prev.map((q) => q.id));
          const additions = flat.filter((q) => !seen.has(q.id));
          return [...prev, ...additions];
        });
      }
    });

    return () => {
      mounted = false;
    };
  }, [
    showMistakeDeck,
    showBookmarks,
    progressState.answeredQuestions,
    progressState.bookmarkedQuestionIds,
    questionChapterMap,
    currentChapterId,
    activeChapter,
    extraQuestionsPool,
  ]);

  // Current Topic Data
  const currentTopic = activeChapter?.topics.find((t: Topic) => t.id === currentTopicId);

  const currentTopicIndex = activeChapter
    ? activeChapter.topics.findIndex((t: Topic) => t.id === currentTopicId)
    : -1;

  const hasNextTopic = activeChapter
    ? currentTopicIndex >= 0 && currentTopicIndex < activeChapter.topics.length - 1
    : false;

  const hasPrevTopic = activeChapter ? currentTopicIndex > 0 : false;

  const handleNextTopic = () => {
    if (activeChapter && hasNextTopic) {
      setCurrentTopicId(activeChapter.topics[currentTopicIndex + 1].id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrevTopic = () => {
    if (activeChapter && hasPrevTopic) {
      setCurrentTopicId(activeChapter.topics[currentTopicIndex - 1].id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Answer handler -> stores directly in Supabase DB
  const handleRecordAnswer = async (record: UserAnswerRecord) => {
    setProgressState((prev) => ({
      ...prev,
      answeredQuestions: {
        ...prev.answeredQuestions,
        [record.questionId]: record,
      },
      mistakeQuestionIds: !record.isCorrect
        ? Array.from(new Set([...prev.mistakeQuestionIds, record.questionId]))
        : prev.mistakeQuestionIds.filter((id) => id !== record.questionId),
    }));

    const userId = authSession?.user?.id;
    if (!userId) return;

    const allKnown = [
      ...(activeChapter?.topics.flatMap((t) => t.pyqs) || []),
      ...extraQuestionsPool,
    ];
    const matchedQ = allKnown.find((q) => q.id === record.questionId);
    const chId = matchedQ?.chapterId || currentChapterId;

    setQuestionChapterMap((prev) => ({ ...prev, [record.questionId]: chId }));
    setDbSyncState('syncing');

    const res = await upsertQuestionAttemptInDb(userId, record, {
      chapterId: chId,
      topicId: matchedQ?.topicId || '',
      subtopicName: matchedQ?.subtopicName || matchedQ?.topicName || '',
    });

    if (res.schemaMissing) {
      setDbSyncState('schema_missing');
      setShowDbSetupModal(true);
    } else {
      setDbSyncState(res.ok ? 'synced' : 'error');
    }
  };

  // Bookmark toggle -> stores directly in Supabase DB
  const handleToggleBookmark = async (questionId: string) => {
    const exists = progressState.bookmarkedQuestionIds.includes(questionId);
    const nextBookmarked = !exists;

    setProgressState((prev) => ({
      ...prev,
      bookmarkedQuestionIds: exists
        ? prev.bookmarkedQuestionIds.filter((id) => id !== questionId)
        : [...prev.bookmarkedQuestionIds, questionId],
    }));

    const userId = authSession?.user?.id;
    if (!userId) return;

    const allKnown = [
      ...(activeChapter?.topics.flatMap((t) => t.pyqs) || []),
      ...extraQuestionsPool,
    ];
    const matchedQ = allKnown.find((q) => q.id === questionId);
    const chId = matchedQ?.chapterId || questionChapterMap[questionId] || currentChapterId;

    setDbSyncState('syncing');
    const res = await setBookmarkInDb(userId, questionId, chId, nextBookmarked);
    setDbSyncState(res.ok ? 'synced' : 'error');
  };

  // Topic complete toggle -> stores directly in Supabase DB
  const handleToggleCompleteTopic = async (topicId: string) => {
    const exists = progressState.completedTopics.includes(topicId);
    const nextDone = !exists;

    setProgressState((prev) => ({
      ...prev,
      completedTopics: exists
        ? prev.completedTopics.filter((id) => id !== topicId)
        : [...prev.completedTopics, topicId],
    }));

    const userId = authSession?.user?.id;
    if (!userId) return;

    setDbSyncState('syncing');
    const res = await setTopicCompletedInDb(userId, topicId, currentChapterId, nextDone);
    setDbSyncState(res.ok ? 'synced' : 'error');
  };

  // CBT test save -> stores CBT session + CBT wrong/right attempts in Supabase DB
  const handleSaveCBTSession = async (cbtSession: CBTTestSession) => {
    const updatedAnswers: Record<string, UserAnswerRecord> = {
      ...progressState.answeredQuestions,
    };
    const updatedMistakes = new Set(progressState.mistakeQuestionIds);
    const chapterQuestions = activeChapter?.topics.flatMap((t) => t.pyqs) || [];
    const cbtAttemptUpserts: { record: UserAnswerRecord; q?: PYQQuestion }[] = [];

    Object.entries(cbtSession.questionResponses).forEach(([qId, resp]) => {
      if (resp.isCorrect === undefined) return;
      const existing = updatedAnswers[qId];
      const matchedQ = chapterQuestions.find((q) => q.id === qId);
      const record: UserAnswerRecord = {
        questionId: qId,
        selectedOption: resp.selectedOption,
        numericalInput: resp.numericalInput,
        isCorrect: resp.isCorrect,
        timeSpentSeconds: existing?.timeSpentSeconds || 90,
        attemptedAt: cbtSession.completedAt || new Date().toISOString(),
        bookmarked: progressState.bookmarkedQuestionIds.includes(qId),
        mistakeTag: !resp.isCorrect
          ? existing?.mistakeTag || 'conceptual_gap'
          : undefined,
        mistakeNotes: existing?.mistakeNotes,
      };
      updatedAnswers[qId] = record;
      if (!resp.isCorrect) updatedMistakes.add(qId);
      else updatedMistakes.delete(qId);
      cbtAttemptUpserts.push({ record, q: matchedQ });
    });

    setProgressState((prev) => ({
      ...prev,
      cbtSessions: [cbtSession, ...prev.cbtSessions],
      answeredQuestions: updatedAnswers,
      mistakeQuestionIds: Array.from(updatedMistakes),
    }));

    const userId = authSession?.user?.id;
    if (!userId) return;

    setDbSyncState('syncing');
    const sessRes = await saveCbtSessionInDb(userId, cbtSession);

    await Promise.all(
      cbtAttemptUpserts.map(({ record, q }) =>
        upsertQuestionAttemptInDb(userId, record, {
          chapterId: q?.chapterId || cbtSession.chapterId,
          topicId: q?.topicId || '',
          subtopicName: q?.subtopicName || q?.topicName || '',
        })
      )
    );

    setDbSyncState(sessRes.ok ? 'synced' : 'error');
  };

  // JSON Import -> stores directly into Supabase DB
  const handleImportProgressToDb = async (newState: UserProgressState) => {
    setProgressState(newState);
    const userId = authSession?.user?.id;
    if (!userId) return;
    setDbSyncState('syncing');
    const res = await importProgressToDb(userId, newState);
    if (res.ok) {
      setDbSyncState('synced');
      alert('Progress backup imported & synced to Supabase database!');
    } else {
      setDbSyncState('error');
      alert(`Imported locally in view, but Supabase sync failed: ${res.error}`);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  // Show Auth Checking Splash
  if (isAuthChecking) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-200 flex flex-col items-center justify-center gap-3">
        <Loader2 className="w-8 h-8 text-jee-cyan animate-spin" />
        <p className="text-xs font-semibold text-slate-400">
          Restoring your PrepDeck session...
        </p>
      </div>
    );
  }

  // Require Authentication -> Persistent Login & Registration
  if (!authSession) {
    return (
      <AuthScreen
        onAuthenticated={() => {
          supabase.auth.getSession().then(({ data }) => {
            if (data.session?.user) {
              setAuthSession(data.session);
              loadUserFromDb(data.session.user);
            }
          });
        }}
      />
    );
  }

  const allPopulatedQuestionsMap = new Map<string, PYQQuestion>();
  (activeChapter?.topics.flatMap((t: Topic) => t.pyqs) || []).forEach((q) =>
    allPopulatedQuestionsMap.set(q.id, q)
  );
  extraQuestionsPool.forEach((q) => {
    if (!allPopulatedQuestionsMap.has(q.id)) {
      allPopulatedQuestionsMap.set(q.id, q);
    }
  });
  const allPopulatedQuestions = Array.from(allPopulatedQuestionsMap.values());

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Top Navigation Bar */}
      <Navbar
        currentSubject={currentSubject}
        currentClass={currentClass}
        currentChapterTitle={syllabusChapterItem?.title || 'JEE Prep'}
        progressState={progressState}
        userName={userProfile?.full_name || authSession.user.user_metadata?.full_name}
        userEmail={authSession.user.email}
        dbSyncState={dbSyncState}
        onOpenMobileSidebar={() => setIsMobileSidebarOpen(true)}
        onOpenMistakeNotebook={() => setShowMistakeDeck(true)}
        onOpenBookmarks={() => setShowBookmarks(true)}
        onOpenFormulaSheet={() => setShowFormulaSheet(true)}
        onOpenAnalytics={() => setShowAnalytics(true)}
        onOpenExamAnalyser={() => setShowExamAnalyser(true)}
        onOpenFullMock={() => setShowFullMock(true)}
        onOpenQuestionStudio={() => setShowQuestionStudio(true)}
        onProgressImported={handleImportProgressToDb}
        onOpenDbSetup={() => setShowDbSetupModal(true)}
        onLogout={handleLogout}
      />

      {/* DB Table Setup Banner if SQL schema hasn't been executed yet */}
      {dbSyncState === 'schema_missing' && (
        <div className="lg:pl-80 bg-amber-950/50 border-b border-amber-500/40 px-4 sm:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-amber-200">
            <Database className="w-4 h-4 text-amber-400 shrink-0" />
            <span>
              <strong>Supabase Setup Needed:</strong> Run{' '}
              <code className="bg-slate-950 px-1.5 py-0.5 rounded text-jee-cyan">
                supabase/schema.sql
              </code>{' '}
              once in your Supabase SQL Editor to enable cloud saving for mistakes & CBT exams.
            </span>
          </div>
          <button
            onClick={() => setShowDbSetupModal(true)}
            className="px-3 py-1 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold"
          >
            View & Copy SQL
          </button>
        </div>
      )}

      <div className="flex-1 flex">
        {/* Left Sidebar Hierarchy */}
        <Sidebar
          currentSubject={currentSubject}
          currentClass={currentClass}
          currentChapterId={currentChapterId}
          currentTopicId={currentTopicId}
          completedTopicIds={progressState.completedTopics}
          onSelectSubject={(sub) => {
            setCurrentSubject(sub);
            const first = COMPLETE_SYLLABUS.find(
              (c) => c.subject === sub && c.classLevel === currentClass
            );
            if (first) {
              setCurrentChapterId(first.id);
              setCurrentTopicId(first.topics[0]?.id || 'assessment');
            }
          }}
          onSelectClass={(cls) => {
            setCurrentClass(cls);
            const first = COMPLETE_SYLLABUS.find(
              (c) => c.subject === currentSubject && c.classLevel === cls
            );
            if (first) {
              setCurrentChapterId(first.id);
              setCurrentTopicId(first.topics[0]?.id || 'assessment');
            }
          }}
          onSelectChapter={(chId) => {
            setCurrentChapterId(chId);
            const ch = COMPLETE_SYLLABUS.find((c) => c.id === chId);
            if (ch && ch.topics.length > 0) {
              setCurrentTopicId(ch.topics[0].id);
            } else {
              setCurrentTopicId('assessment');
            }
          }}
          onSelectTopic={(tId) => {
            setCurrentTopicId(tId);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onSelectAssessment={(chId) => {
            setCurrentChapterId(chId);
            setCurrentTopicId('assessment');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          isOpenMobile={isMobileSidebarOpen}
          onCloseMobile={() => setIsMobileSidebarOpen(false)}
        />

        {/* Main Content Area */}
        <main className="flex-1 lg:pl-80 p-4 sm:p-8 min-w-0 overflow-y-auto">
          {isLoadingDynamic && !activeChapter ? (
            <div className="flex flex-col items-center justify-center py-24 gap-3 text-slate-400">
              <Loader2 className="w-7 h-7 text-jee-cyan animate-spin" />
              <span className="text-xs font-semibold">Loading chapter PYQs...</span>
            </div>
          ) : activeChapter ? (
            currentTopicId === 'assessment' ? (
              <ChapterAssessment
                chapter={activeChapter}
                progressState={progressState}
                onRecordAnswer={handleRecordAnswer}
                onToggleBookmark={handleToggleBookmark}
                onSaveCBTSession={handleSaveCBTSession}
                onSelectTopic={(tId) => {
                  setCurrentTopicId(tId);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onOpenFormulaSheet={() => setShowFormulaSheet(true)}
              />
            ) : currentTopic ? (
              <TopicView
                topic={currentTopic}
                progressState={progressState}
                onRecordAnswer={handleRecordAnswer}
                onToggleBookmark={handleToggleBookmark}
                onToggleCompleteTopic={handleToggleCompleteTopic}
                onNavigateNext={handleNextTopic}
                onNavigatePrev={handlePrevTopic}
                onOpenAssessment={() => setCurrentTopicId('assessment')}
                hasNext={hasNextTopic}
                hasPrev={hasPrevTopic}
              />
            ) : (
              <div className="text-center py-20 text-slate-400">
                Please select a topic from the sidebar.
              </div>
            )
          ) : (
            <div className="max-w-4xl mx-auto space-y-8 py-8 animate-fadeIn">
              <div className="bg-gradient-to-br from-slate-900 to-indigo-950/60 border border-slate-800 rounded-3xl p-8 sm:p-10 shadow-2xl relative overflow-hidden">
                <div className="flex items-center gap-2 mb-3">
                  <span className="px-3 py-1 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    Chapter {syllabusChapterItem?.chapterNumber} • {syllabusChapterItem?.weightage}
                  </span>
                </div>

                <h1 className="text-3xl sm:text-4xl font-black text-white">
                  {syllabusChapterItem?.title}
                </h1>

                <div className="mt-8 pt-6 border-t border-slate-800/80 flex flex-wrap items-center gap-4">
                  <button
                    onClick={() => {
                      setCurrentChapterId('physics-class11-ch01-units-and-measurements');
                      setCurrentTopicId('phy-c11-ch01-top01');
                    }}
                    className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-blue-900/40 flex items-center gap-2"
                  >
                    <span>Go to Units & Measurements</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Layers className="w-5 h-5 text-jee-cyan" />
                  <span>Sequential NCERT Sub-Topics in this Chapter</span>
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {syllabusChapterItem?.topics.map((t) => (
                    <div
                      key={t.id}
                      className="p-4 rounded-xl bg-slate-900/70 border border-slate-800/90 flex items-start gap-3"
                    >
                      <span className="font-mono text-xs font-bold text-slate-400 bg-slate-950 px-2 py-1 rounded border border-slate-800">
                        {t.topicNumber}
                      </span>
                      <div>
                        <div className="text-xs font-bold text-slate-200">{t.title}</div>
                        <div className="text-[11px] text-slate-400 mt-0.5">{t.ncertReference}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Formula Sheet Modal */}
      {showFormulaSheet && activeChapter && (
        <FormulaSheetModal
          chapter={activeChapter}
          onClose={() => setShowFormulaSheet(false)}
        />
      )}

      {/* Mistake Notebook / Bookmark Deck */}
      {(showMistakeDeck || showBookmarks) && (
        <MistakeNotebook
          allQuestions={allPopulatedQuestions}
          progressState={progressState}
          onRecordAnswer={handleRecordAnswer}
          onToggleBookmark={handleToggleBookmark}
          onClose={() => {
            setShowMistakeDeck(false);
            setShowBookmarks(false);
          }}
          defaultMode={showMistakeDeck ? 'mistakes' : 'bookmarks'}
        />
      )}

      {/* Analytics Modal */}
      {showAnalytics && activeChapter && (
        <AnalyticsModal
          chapter={activeChapter}
          progressState={progressState}
          questionChapterMap={questionChapterMap}
          onClose={() => setShowAnalytics(false)}
          onSelectTopic={(tId) => {
            setCurrentTopicId(tId);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      )}

      {/* Full 75-Q JEE Main Mock Exam */}
      {showFullMock && (
        <FullMockModal
          onClose={() => setShowFullMock(false)}
          onSaveCBTSession={handleSaveCBTSession}
          onSelectTopic={(tId) => {
            setShowFullMock(false);
            setCurrentTopicId(tId);
          }}
        />
      )}

      {/* Exam Analyser (All 154 Shift Papers + Chapter Yield + My Mock Exams) */}
      {showExamAnalyser && (
        <ExamAnalyserModal
          progressState={progressState}
          onClose={() => setShowExamAnalyser(false)}
          onSaveCBTSession={handleSaveCBTSession}
          onSelectChapter={(chId) => {
            const ch = COMPLETE_SYLLABUS.find((c) => c.id === chId);
            if (ch) {
              setCurrentSubject(ch.subject);
              setCurrentClass(ch.classLevel);
              setCurrentChapterId(ch.id);
              setCurrentTopicId(ch.topics[0]?.id || 'assessment');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          onSelectTopic={(tId) => {
            if (tId === 'physics' || tId === 'chemistry' || tId === 'mathematics') {
              const first = COMPLETE_SYLLABUS.find((c) => c.subject === tId);
              if (first) {
                setCurrentSubject(first.subject);
                setCurrentClass(first.classLevel);
                setCurrentChapterId(first.id);
                setCurrentTopicId(first.topics[0]?.id || 'assessment');
              }
              return;
            }
            const ownerCh = COMPLETE_SYLLABUS.find((c) => c.topics.some((t) => t.id === tId));
            if (ownerCh) {
              setCurrentSubject(ownerCh.subject);
              setCurrentClass(ownerCh.classLevel);
              setCurrentChapterId(ownerCh.id);
            }
            setCurrentTopicId(tId);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      )}

      {/* 2-Mode Question Studio (Random Real PYQs + Gemini 2-Agent Expected Questions) */}
      {showQuestionStudio && (
        <QuestionStudioModal
          initialSubject={currentSubject}
          initialChapterId={currentChapterId}
          initialTopicId={currentTopicId}
          progressState={progressState}
          onRecordAnswer={handleRecordAnswer}
          onToggleBookmark={handleToggleBookmark}
          onQuestionsLoaded={(loadedQs) => {
            setExtraQuestionsPool((prev) => {
              const seen = new Set(prev.map((q) => q.id));
              const merged = [...prev];
              for (const q of loadedQs) {
                if (!seen.has(q.id)) {
                  seen.add(q.id);
                  merged.push(q);
                }
              }
              return merged;
            });
          }}
          onClose={() => setShowQuestionStudio(false)}
        />
      )}

      {/* Supabase SQL Schema Setup Modal */}
      {showDbSetupModal && (
        <DatabaseSetupModal
          onClose={() => setShowDbSetupModal(false)}
          onRetryCheck={() => {
            setShowDbSetupModal(false);
            if (authSession?.user) {
              loadUserFromDb(authSession.user);
            }
          }}
        />
      )}
    </div>
  );
}
