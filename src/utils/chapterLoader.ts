import { Chapter, PYQQuestion, SyllabusChapterItem, Topic } from '../types/jee';
import { getChapterById } from '../data';
import { getCuratedGuideForChapter } from '../data/theory';

const normalizeSubtopic = (raw: string) => raw.trim().toLowerCase();

export function mapQuestionsIntoChapter(
  syllabusItem: SyllabusChapterItem,
  questions: any[]
): Chapter {
  const staticChapter = getChapterById(syllabusItem.id);

  if (staticChapter) {
    const existingIds = new Set(staticChapter.topics.flatMap((t) => t.pyqs.map((q) => q.id)));
    const additionalQs = questions.filter((q: any) => !existingIds.has(q.id));

    const augmentedTopics: Topic[] = staticChapter.topics.map((t, tIdx) => {
      const syllabusTopic =
        syllabusItem.topics.find((st) => st.id === t.id) || syllabusItem.topics[tIdx];
      const configuredSubtopics = syllabusTopic?.subtopics || [];
      const subtopicSet = new Set(configuredSubtopics.map(normalizeSubtopic));

      const matchingAdditions: PYQQuestion[] = additionalQs
        .filter((q: any) => {
          const qSub = normalizeSubtopic(q.topicName || '');
          if (subtopicSet.size > 0) {
            return subtopicSet.has(qSub);
          }
          const tTitle = t.title.toLowerCase();
          return qSub && (qSub.includes(tTitle) || tTitle.includes(qSub));
        })
        .map((q: any) => ({
          ...q,
          chapterId: syllabusItem.id,
          subtopicId: q.topicId,
          subtopicName: q.topicName || 'General',
          topicId: t.id,
          topicName: t.title,
        }));

      const staticQsWithSubtopic: PYQQuestion[] = t.pyqs.map((q) => ({
        ...q,
        subtopicName: q.subtopicName || q.topicName,
      }));

      const mergedPyqs = [...staticQsWithSubtopic, ...matchingAdditions];
      const derivedSubtopics =
        configuredSubtopics.length > 0
          ? configuredSubtopics
          : Array.from(new Set(mergedPyqs.map((q) => q.subtopicName).filter(Boolean) as string[]));

      return {
        ...t,
        subtopics: derivedSubtopics,
        pyqs: mergedPyqs,
      };
    });

    return {
      ...staticChapter,
      topics: augmentedTopics,
    };
  }

  const curated = getCuratedGuideForChapter(syllabusItem.id);

  const mappedTopics: Topic[] = syllabusItem.topics.map((t) => {
    const configuredSubtopics = t.subtopics || [];
    const subtopicSet = new Set(configuredSubtopics.map(normalizeSubtopic));

    const tQuestions: PYQQuestion[] = questions
      .filter((q: any) => {
        const qSub = normalizeSubtopic(q.topicName || '');
        if (subtopicSet.size > 0) {
          return subtopicSet.has(qSub);
        }
        const tTitle = t.title.toLowerCase();
        return qSub && (qSub.includes(tTitle) || tTitle.includes(qSub));
      })
      .map((q: any) => ({
        ...q,
        chapterId: syllabusItem.id,
        subtopicId: q.topicId,
        subtopicName: q.topicName || 'General',
        topicId: t.id,
        topicName: t.title,
      }));

    const uniqueSubtopics =
      configuredSubtopics.length > 0
        ? configuredSubtopics
        : Array.from(new Set(tQuestions.map((q) => q.subtopicName).filter(Boolean) as string[]));

    return {
      id: t.id,
      chapterId: syllabusItem.id,
      topicNumber: t.topicNumber,
      title: t.title,
      ncertReference: t.ncertReference,
      subtopics: uniqueSubtopics,
      theory: {
        overview: `Official NCERT syllabus section for ${t.title}. Covers ${
          uniqueSubtopics.length > 0 ? uniqueSubtopics.join(', ') : 'all core concepts'
        } with ${tQuestions.length} authentic JEE Mains PYQs (2016–2025) across all NTA shifts.`,
        keyFormulas: curated
          ? curated.formulas.map((f) => ({
              name: f.name,
              formula: f.formula,
              description: f.note,
            }))
          : [
              {
                name: `${t.title} Core Relations`,
                formula: '\\text{Formulae and Exam Applications}',
                description: 'Direct high-yield application in JEE Mains',
              },
            ],
        coreConcepts: [
          {
            title: `Sub-topics Covered in ${t.title}`,
            content:
              uniqueSubtopics.length > 0
                ? `This NCERT section includes **${uniqueSubtopics.length} sub-topics**: ${uniqueSubtopics
                    .map((s) => `**${s}**`)
                    .join(', ')}. Switch to **Part B** to filter and practice PYQs for any individual sub-topic.`
                : `Comprehensive theory for **${t.title}** (${t.ncertReference}). Solve the full question pool in Part B to master every shift variation.`,
            keyPoints: uniqueSubtopics.length > 0 ? uniqueSubtopics : undefined,
          },
        ],
        jeeTraps: [
          curated
            ? curated.trap
            : {
                trap: 'Misapplying signs, limits, or units under exam time pressure',
                reality:
                  'Verify all SI conversions, boundary conditions, and sign conventions before marking your final response.',
                tip: 'Use the sub-topic filters in Part B to isolate recurring NTA question patterns.',
              },
        ],
        shortcuts: [
          curated
            ? curated.shortcut
            : {
                title: 'Speed Strategy',
                description:
                  'Eliminate extreme options using dimensional/symmetry checks or limiting values before solving completely.',
              },
        ],
      },
      pyqs: tQuestions,
    };
  });

  const totalChapterQs = mappedTopics.reduce((sum, t) => sum + t.pyqs.length, 0);

  return {
    id: syllabusItem.id,
    chapterNumber: syllabusItem.chapterNumber,
    title: syllabusItem.title,
    subject: syllabusItem.subject,
    classLevel: syllabusItem.classLevel,
    description: `Official JEE Mains question bank loaded live with ${totalChapterQs} authentic questions (2016–2025) organized across ${syllabusItem.topics.length} NCERT topics and their sub-topics.`,
    weightage: syllabusItem.weightage,
    topics: mappedTopics,
    quickFormulaSheet: curated
      ? curated.formulas
      : [
          {
            name: `${syllabusItem.title} Summary`,
            formula: '\\text{High-Yield JEE Relations}',
            note: 'Quick revision formula card for mock tests',
          },
        ],
  };
}
