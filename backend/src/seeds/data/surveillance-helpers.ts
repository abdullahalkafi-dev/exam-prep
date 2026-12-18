import type { TQuestionCategory } from '../../app/modules/question/question.interface.js';
import type { SeedQuestionItem } from './networking-ch1.js';
import { build, type Row } from './marketing-helpers.js';

export { pts } from './marketing-helpers.js';

const BN = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
const toBn = (n: number) => String(n).split('').map((d) => BN[Number(d)]).join('');

/** Row without a book number: numbers are given in the order the questions appear in the book. */
export type SeqRow = [string, string, string, string[], Row[5]?];

export const buildSeq = (category: TQuestionCategory, rows: SeqRow[], pageRef: string): SeedQuestionItem[] =>
  build(
    category,
    rows.map(([q, a, s, k, extra], i) => [toBn(i + 1), q, a, s, k, extra] as Row),
    pageRef,
  );
