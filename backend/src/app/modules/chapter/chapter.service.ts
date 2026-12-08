import { StatusCodes } from 'http-status-codes';
import { AppError } from '../../errors/AppError.js';
import { Question } from '../question/question.model.js';
import { Subject } from '../subject/subject.model.js';
import { IChapter } from './chapter.interface.js';
import { Chapter } from './chapter.model.js';

interface TChapterQuery {
  subjectId?: string;
  subjectSlug?: string;
}

const getChapters = async (query: TChapterQuery) => {
  const filter: Record<string, unknown> = {};
  if (query.subjectId) {
    filter.subjectId = query.subjectId;
  } else if (query.subjectSlug) {
    const sub = await Subject.findOne({ slug: query.subjectSlug.toLowerCase() }).lean();
    if (!sub) return [];
    filter.subjectId = sub._id;
  }

  const chapters = await Chapter.find(filter).sort({ chapterNumber: 1, order: 1 }).lean();
  const chapterIds = chapters.map((c) => c._id);

  const counts = await Question.aggregate([
    { $match: { chapterId: { $in: chapterIds } } },
    {
      $group: {
        _id: { chapterId: '$chapterId', category: '$category' },
        count: { $sum: 1 },
      },
    },
  ]);

  const countMap = new Map<string, { small: number; medium: number; large: number; total: number }>();
  for (const c of chapters) {
    countMap.set(String(c._id), { small: 0, medium: 0, large: 0, total: 0 });
  }
  for (const row of counts) {
    const key = String(row._id.chapterId);
    const cat = row._id.category as 'small' | 'medium' | 'large';
    const entry = countMap.get(key);
    if (entry) {
      entry[cat] = row.count;
      entry.total += row.count;
    }
  }

  return chapters.map((ch) => ({
    ...ch,
    counts: countMap.get(String(ch._id)) || { small: 0, medium: 0, large: 0, total: 0 },
  }));
};

const getChapterBySubjectAndNumber = async (subjectSlug: string, chapterNumber: number) => {
  const subject = await Subject.findOne({ slug: subjectSlug.toLowerCase() })
    .populate('semesterId', 'number name englishName department slug')
    .lean();
  if (!subject) {
    throw new AppError(StatusCodes.NOT_FOUND, 'Subject not found');
  }

  const chapter = await Chapter.findOne({
    subjectId: subject._id,
    chapterNumber,
  }).lean();
  if (!chapter) {
    throw new AppError(StatusCodes.NOT_FOUND, 'Chapter not found');
  }

  const allChapters = await Chapter.find({ subjectId: subject._id })
    .select('chapterNumber title englishTitle')
    .sort({ chapterNumber: 1 })
    .lean();

  const questions = await Question.find({ chapterId: chapter._id })
    .sort({ order: 1 })
    .lean();

  return {
    subject,
    chapter,
    chaptersNav: allChapters,
    questions,
  };
};

const createChapter = async (payload: IChapter) => {
  return Chapter.create(payload);
};

const updateChapter = async (id: string, payload: Partial<IChapter>) => {
  const updated = await Chapter.findByIdAndUpdate(id, payload, {
    new: true,
    runValidators: true,
  }).lean();
  if (!updated) {
    throw new AppError(StatusCodes.NOT_FOUND, 'Chapter not found');
  }
  return updated;
};

const deleteChapter = async (id: string) => {
  const deleted = await Chapter.findByIdAndDelete(id).lean();
  if (!deleted) {
    throw new AppError(StatusCodes.NOT_FOUND, 'Chapter not found');
  }
  await Question.deleteMany({ chapterId: deleted._id });
  return deleted;
};

export const chapterService = {
  getChapters,
  getChapterBySubjectAndNumber,
  createChapter,
  updateChapter,
  deleteChapter,
};
