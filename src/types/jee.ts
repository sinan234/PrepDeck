export type SubjectId = 'physics' | 'chemistry' | 'mathematics';
export type ClassLevel = 'class11' | 'class12';
export type QuestionType = 'mcq' | 'numerical';
export type Difficulty = 'easy' | 'medium' | 'hard';

export interface QuestionMetadata {
  year: number; // 2024, 2023, 2022, 2021, 2020
  session: 'Session 1' | 'Session 2';
  date: string; // e.g. "27 Jan 2024" or "06 Apr 2024"
  shift: 'Shift 1' | 'Shift 2';
  formattedExam: string; // e.g. "2024 • Session 1 (27 Jan Shift 1)"
}

export interface PYQQuestion {
  id: string;
  chapterId: string;
  topicId: string;
  topicName: string;
  subtopicId?: string;
  subtopicName?: string;
  type: QuestionType;
  question: string; // Markdown + KaTeX $...$ or $$...$$
  diagramSvg?: string; // Inline SVG markup for circuits, vernier calipers, graphs
  options?: string[] | null; // 4 options for MCQ
  correctOptionIndex?: number | null; // 0, 1, 2, 3
  numericalAnswer?: number | null; // exact numeric answer (null if self-verify / non-numeric)
  numericalTolerance?: number; // tolerance e.g. 0.05 or 0 for integer
  isBonus?: boolean;
  explanation: string; // Full step-by-step solution with KaTeX
  keyConcept: string;
  trapAlert?: string;
  difficulty: Difficulty;
  exam: QuestionMetadata;
}

export interface TopicTheory {
  overview: string;
  keyFormulas: {
    name: string;
    formula: string;
    description: string;
    dimensionsOrUnits?: string;
  }[];
  coreConcepts: {
    title: string;
    content: string;
    keyPoints?: string[];
    diagramSvg?: string;
  }[];
  jeeTraps: {
    trap: string;
    reality: string;
    tip: string;
  }[];
  shortcuts: {
    title: string;
    description: string;
    formula?: string;
  }[];
}

export interface Topic {
  id: string;
  chapterId: string;
  topicNumber: string; // e.g., "1.1", "1.2", "1.3"
  title: string;
  ncertReference: string; // e.g., "NCERT Physics Part 1, Sec 1.2"
  subtopics?: string[]; // Ordered granular sub-topics grouped inside this NCERT topic
  theory: TopicTheory;
  pyqs: PYQQuestion[];
}

export interface Chapter {
  id: string;
  chapterNumber: number;
  title: string;
  subject: SubjectId;
  classLevel: ClassLevel;
  description: string;
  weightage: string; // e.g. "1 - 2 Questions (~4 to 8 Marks)"
  topics: Topic[];
  quickFormulaSheet: {
    name: string;
    formula: string;
    note: string;
  }[];
}

export interface SyllabusTopicItem {
  id: string;
  topicNumber: string;
  title: string;
  ncertReference: string;
  subtopics?: string[]; // Exact PYQ subtopic names grouped under this NCERT topic
}

export interface SyllabusChapterItem {
  id: string;
  chapterNumber: number;
  title: string;
  subject: SubjectId;
  classLevel: ClassLevel;
  weightage: string;
  pyqSlugs: string[]; // JSON slugs in public/data/pyqs/<subject>/
  topics: SyllabusTopicItem[];
  isPopulated: boolean;
}

export interface UserAnswerRecord {
  questionId: string;
  selectedOption?: number;
  numericalInput?: string;
  isCorrect: boolean;
  timeSpentSeconds: number;
  attemptedAt: string;
  bookmarked?: boolean;
  mistakeTag?: 'calculation' | 'formula_forgotten' | 'misread_question' | 'conceptual_gap' | 'silly_error' | 'other';
  mistakeNotes?: string;
}

export interface CBTTestSession {
  id: string;
  chapterId: string;
  chapterTitle: string;
  startedAt: string;
  completedAt?: string;
  totalTimeSeconds: number;
  timeSpentSeconds: number;
  score: number; // +4 for correct, -1 for incorrect MCQ, 0 for unattempted
  maxScore: number;
  correctCount: number;
  incorrectCount: number;
  unattemptedCount: number;
  accuracy: number; // percentage
  topicBreakdown: {
    topicId: string;
    topicName: string;
    total: number;
    correct: number;
    incorrect: number;
    unattempted: number;
    accuracy: number;
    status: 'Mastered' | 'Needs Practice' | 'Critical Weakness';
  }[];
  questionResponses: Record<
    string,
    {
      status: 'answered' | 'marked_for_review' | 'answered_and_marked' | 'not_answered' | 'not_visited';
      selectedOption?: number;
      numericalInput?: string;
      isCorrect?: boolean;
    }
  >;
}

export interface UserProgressState {
  completedTopics: string[]; // topicIds
  answeredQuestions: Record<string, UserAnswerRecord>;
  bookmarkedQuestionIds: string[];
  mistakeQuestionIds: string[];
  cbtSessions: CBTTestSession[];
  lastVisited: {
    subject: SubjectId;
    classLevel: ClassLevel;
    chapterId: string;
    topicId: string | 'assessment';
  };
}
