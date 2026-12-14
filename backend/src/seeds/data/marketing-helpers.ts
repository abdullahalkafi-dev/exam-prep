import type { TQuestionCategory } from '../../app/modules/question/question.interface.js';
import type { SeedQuestionItem } from './networking-ch1.js';

type Extra = Partial<
  Pick<SeedQuestionItem, 'alternativeQuestions' | 'answerPoints' | 'answerTable' | 'examTip'>
>;

/** [bookQuestionNo, questionText, answerText, easySummary, keyLines, extra] */
export type Row = [string, string, string, string, string[], Extra?];

/** The book's essay section only says "see article x.y", so these answers are written for this app. */
export const ESSAY_TIP =
  'বইয়ে এই রচনামূলক প্রশ্নের উত্তর আলাদা অনুচ্ছেদে আছে; এখানে পরীক্ষার উপযোগী করে গুছিয়ে লেখা হয়েছে।';

export const build = (category: TQuestionCategory, rows: Row[], pageRef: string): SeedQuestionItem[] =>
  rows.map(([bookQuestionNo, questionText, answerText, easySummary, keyLines, extra], i) => ({
    bookQuestionNo,
    category,
    questionText,
    alternativeQuestions: [],
    answerType: extra?.answerTable ? 'table' : extra?.answerPoints ? 'structured' : 'text',
    answerText,
    easySummary,
    keyLines,
    isImportant: true,
    pageRef,
    examTip: category === 'large' ? ESSAY_TIP : undefined,
    order: i + 1,
    ...extra,
  }));

export const pts = (...items: string[]) =>
  items.map((s) => {
    const i = s.indexOf(': ');
    return i > 0 ? { title: s.slice(0, i), text: s.slice(i + 2) } : { text: s };
  });
