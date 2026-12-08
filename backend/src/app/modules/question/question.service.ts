import { StatusCodes } from 'http-status-codes';
import { AppError } from '../../errors/AppError.js';
import { IQuestion } from './question.interface.js';
import { Question } from './question.model.js';

interface TQuestionQuery {
  chapterId?: string;
  subjectId?: string;
  category?: string;
  importantOnly?: string;
  search?: string;
}

const getQuestions = async (query: TQuestionQuery) => {
  const filter: Record<string, unknown> = {};
  if (query.chapterId) filter.chapterId = query.chapterId;
  if (query.subjectId) filter.subjectId = query.subjectId;
  if (query.category && ['small', 'medium', 'large'].includes(query.category)) {
    filter.category = query.category;
  }
  if (query.importantOnly === 'true') {
    filter.isImportant = true;
  }
  if (query.search && query.search.trim().length > 0) {
    const escaped = query.search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const regex = new RegExp(escaped, 'i');
    filter.$or = [
      { questionText: regex },
      { alternativeQuestions: regex },
      { answerText: regex },
      { easySummary: regex },
      { keyLines: regex },
    ];
  }

  return Question.find(filter).sort({ order: 1 }).lean();
};

const createQuestion = async (payload: IQuestion) => {
  return Question.create(payload);
};

const updateQuestion = async (id: string, payload: Partial<IQuestion>) => {
  const updated = await Question.findByIdAndUpdate(id, payload, {
    new: true,
    runValidators: true,
  }).lean();
  if (!updated) {
    throw new AppError(StatusCodes.NOT_FOUND, 'Question not found');
  }
  return updated;
};

const toggleImportant = async (id: string, isImportant?: boolean) => {
  const existing = await Question.findById(id);
  if (!existing) {
    throw new AppError(StatusCodes.NOT_FOUND, 'Question not found');
  }
  existing.isImportant =
    typeof isImportant === 'boolean' ? isImportant : !existing.isImportant;
  await existing.save();
  return existing.toObject();
};

const deleteQuestion = async (id: string) => {
  const deleted = await Question.findByIdAndDelete(id).lean();
  if (!deleted) {
    throw new AppError(StatusCodes.NOT_FOUND, 'Question not found');
  }
  return deleted;
};

export const questionService = {
  getQuestions,
  createQuestion,
  updateQuestion,
  toggleImportant,
  deleteQuestion,
};
