import { PHYSICS_CURATED_GUIDES, ChapterCuratedGuide } from './physicsFormulas';
import { CHEMISTRY_CURATED_GUIDES } from './chemistryFormulas';
import { MATH_CURATED_GUIDES } from './mathFormulas';

export type { ChapterCuratedGuide };

export const ALL_CURATED_GUIDES: Record<string, ChapterCuratedGuide> = {
  ...PHYSICS_CURATED_GUIDES,
  ...CHEMISTRY_CURATED_GUIDES,
  ...MATH_CURATED_GUIDES,
};

export function getCuratedGuideForChapter(chapterId: string): ChapterCuratedGuide | undefined {
  return ALL_CURATED_GUIDES[chapterId];
}
