import { Chapter, SubjectId, ClassLevel } from '../types/jee';
import { COMPLETE_SYLLABUS } from './syllabusIndex';
import { CHAPTER_01_UNITS_AND_MEASUREMENTS } from './physics/class11/ch01-units-and-measurements';

export { COMPLETE_SYLLABUS };
export { CHAPTER_01_UNITS_AND_MEASUREMENTS };

export const POPULATED_CHAPTERS: Record<string, Chapter> = {
  'physics-class11-ch01-units-and-measurements': CHAPTER_01_UNITS_AND_MEASUREMENTS,
};

export function getChapterById(chapterId: string): Chapter | undefined {
  return POPULATED_CHAPTERS[chapterId];
}

export function getAllPopulatedChapters(): Chapter[] {
  return Object.values(POPULATED_CHAPTERS);
}

export function getSyllabusTree() {
  return COMPLETE_SYLLABUS;
}

export function getChaptersBySubjectAndClass(subject: SubjectId, classLevel: ClassLevel) {
  return COMPLETE_SYLLABUS.filter(
    (c) => c.subject === subject && c.classLevel === classLevel
  );
}
