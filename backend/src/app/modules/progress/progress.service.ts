import { StatusCodes } from 'http-status-codes';
import { AppError } from '../../errors/AppError.js';
import { Question } from '../question/question.model.js';
import { TProgressStatus } from './progress.interface.js';
import { Progress } from './progress.model.js';

const getMyProgress = async (
  userId: string,
  query: { subjectId?: string; chapterId?: string },
) => {
  const filter: Record<string, unknown> = { userId };
  if (query.subjectId) filter.subjectId = query.subjectId;
  if (query.chapterId) {
    const qIds = await Question.find({ chapterId: query.chapterId }).distinct('_id');
    filter.questionId = { $in: qIds };
  }

  return Progress.find(filter).lean();
};

const upsertProgress = async (
  userId: string,
  questionId: string,
  payload: { status?: TProgressStatus; bookmarked?: boolean },
) => {
  const question = await Question.findById(questionId).select('subjectId').lean();
  if (!question) {
    throw new AppError(StatusCodes.NOT_FOUND, 'Question not found');
  }

  const updateFields: Record<string, unknown> = {
    subjectId: question.subjectId,
  };
  if (payload.status !== undefined) updateFields.status = payload.status;
  if (payload.bookmarked !== undefined) updateFields.bookmarked = payload.bookmarked;

  return Progress.findOneAndUpdate(
    { userId, questionId },
    { $set: updateFields },
    { upsert: true, new: true, runValidators: true },
  ).lean();
};

export const progressService = {
  getMyProgress,
  upsertProgress,
};
