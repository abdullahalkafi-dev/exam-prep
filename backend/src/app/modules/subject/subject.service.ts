import { StatusCodes } from 'http-status-codes';
import { AppError } from '../../errors/AppError.js';
import { Chapter } from '../chapter/chapter.model.js';
import { Practical } from '../practical/practical.model.js';
import { Question } from '../question/question.model.js';
import { Semester } from '../semester/semester.model.js';
import { ISubject } from './subject.interface.js';
import { Subject } from './subject.model.js';

interface TSubjectQuery {
  semesterId?: string;
  semesterSlug?: string;
}

const getAllSubjects = async (query: TSubjectQuery) => {
  const filter: Record<string, unknown> = {};
  if (query.semesterId) {
    filter.semesterId = query.semesterId;
  } else if (query.semesterSlug) {
    const sem = await Semester.findOne({ slug: query.semesterSlug.toLowerCase() }).lean();
    if (!sem) return [];
    filter.semesterId = sem._id;
  }

  const subjects = await Subject.find(filter).sort({ order: 1 }).lean();
  const subjectIds = subjects.map((s) => s._id);

  const [chapterCounts, questionCounts, practicalCounts] = await Promise.all([
    Chapter.aggregate([
      { $match: { subjectId: { $in: subjectIds } } },
      { $group: { _id: '$subjectId', count: { $sum: 1 } } },
    ]),
    Question.aggregate([
      { $match: { subjectId: { $in: subjectIds } } },
      { $group: { _id: '$subjectId', count: { $sum: 1 } } },
    ]),
    Practical.aggregate([
      { $match: { subjectId: { $in: subjectIds } } },
      { $group: { _id: '$subjectId', count: { $sum: 1 } } },
    ]),
  ]);

  const toMap = (rows: { _id: unknown; count: number }[]) =>
    new Map(rows.map((r) => [String(r._id), r.count]));

  const chMap = toMap(chapterCounts);
  const qMap = toMap(questionCounts);
  const pMap = toMap(practicalCounts);

  return subjects.map((sub) => ({
    ...sub,
    chapterCount: chMap.get(String(sub._id)) || 0,
    questionCount: qMap.get(String(sub._id)) || 0,
    practicalCount: pMap.get(String(sub._id)) || 0,
  }));
};

const getSubjectBySlug = async (slug: string) => {
  const subject = await Subject.findOne({ slug: slug.toLowerCase() })
    .populate('semesterId', 'number name englishName department slug')
    .lean();
  if (!subject) {
    throw new AppError(StatusCodes.NOT_FOUND, 'Subject not found');
  }
  const [chapterCount, questionCount, practicalCount] = await Promise.all([
    Chapter.countDocuments({ subjectId: subject._id }),
    Question.countDocuments({ subjectId: subject._id }),
    Practical.countDocuments({ subjectId: subject._id }),
  ]);

  return {
    ...subject,
    chapterCount,
    questionCount,
    practicalCount,
  };
};

const createSubject = async (payload: ISubject) => {
  return Subject.create(payload);
};

const updateSubject = async (id: string, payload: Partial<ISubject>) => {
  const updated = await Subject.findByIdAndUpdate(id, payload, {
    new: true,
    runValidators: true,
  }).lean();
  if (!updated) {
    throw new AppError(StatusCodes.NOT_FOUND, 'Subject not found');
  }
  return updated;
};

const deleteSubject = async (id: string) => {
  const deleted = await Subject.findByIdAndDelete(id).lean();
  if (!deleted) {
    throw new AppError(StatusCodes.NOT_FOUND, 'Subject not found');
  }
  return deleted;
};

export const subjectService = {
  getAllSubjects,
  getSubjectBySlug,
  createSubject,
  updateSubject,
  deleteSubject,
};
