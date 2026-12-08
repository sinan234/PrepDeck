import { UserProgressState } from '../types/jee';

export const DEFAULT_PROGRESS_STATE: UserProgressState = {
  completedTopics: [],
  answeredQuestions: {},
  bookmarkedQuestionIds: [],
  mistakeQuestionIds: [],
  cbtSessions: [],
  lastVisited: {
    subject: 'physics',
    classLevel: 'class11',
    chapterId: 'physics-class11-ch01-units-and-measurements',
    topicId: 'phy-c11-ch01-top01',
  },
};

export function exportProgressAsJSON(state: UserProgressState): void {
  const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(state, null, 2));
  const downloadAnchor = document.createElement('a');
  const dateStr = new Date().toISOString().slice(0, 10);
  downloadAnchor.setAttribute('href', dataStr);
  downloadAnchor.setAttribute('download', `PrepDeck_JEE_Backup_${dateStr}.json`);
  document.body.appendChild(downloadAnchor);
  downloadAnchor.click();
  downloadAnchor.remove();
}

export function parseProgressBackupJSON(jsonString: string): UserProgressState {
  const parsed = JSON.parse(jsonString);
  if (typeof parsed !== 'object' || parsed === null) {
    throw new Error('Invalid JSON format');
  }
  return {
    completedTopics: Array.isArray(parsed.completedTopics) ? parsed.completedTopics : [],
    answeredQuestions:
      parsed.answeredQuestions && typeof parsed.answeredQuestions === 'object'
        ? parsed.answeredQuestions
        : {},
    bookmarkedQuestionIds: Array.isArray(parsed.bookmarkedQuestionIds)
      ? parsed.bookmarkedQuestionIds
      : [],
    mistakeQuestionIds: Array.isArray(parsed.mistakeQuestionIds)
      ? parsed.mistakeQuestionIds
      : [],
    cbtSessions: Array.isArray(parsed.cbtSessions) ? parsed.cbtSessions : [],
    lastVisited: parsed.lastVisited || DEFAULT_PROGRESS_STATE.lastVisited,
  };
}
