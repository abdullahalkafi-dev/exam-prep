import { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { catchAsync } from '../../utils/catchAsync.js';
import { sendResponse } from '../../utils/sendResponse.js';
import { questionService } from './question.service.js';

const getQuestions = catchAsync(async (req: Request, res: Response) => {
  const result = await questionService.getQuestions({
    chapterId: req.query.chapterId ? String(req.query.chapterId) : undefined,
    subjectId: req.query.subjectId ? String(req.query.subjectId) : undefined,
    category: req.query.category ? String(req.query.category) : undefined,
    importantOnly: req.query.importantOnly ? String(req.query.importantOnly) : undefined,
    search: req.query.search ? String(req.query.search) : undefined,
  });
  sendResponse(res, {
    statusCode: StatusCodes.OK,
    success: true,
    message: 'Questions retrieved successfully',
    data: result,
  });
});

const createQuestion = catchAsync(async (req: Request, res: Response) => {
  const result = await questionService.createQuestion(req.body);
  sendResponse(res, {
    statusCode: StatusCodes.CREATED,
    success: true,
    message: 'Question created successfully',
    data: result,
  });
});

const updateQuestion = catchAsync(async (req: Request, res: Response) => {
  const result = await questionService.updateQuestion(String(req.params.id), req.body);
  sendResponse(res, {
    statusCode: StatusCodes.OK,
    success: true,
    message: 'Question updated successfully',
    data: result,
  });
});

const toggleImportant = catchAsync(async (req: Request, res: Response) => {
  const result = await questionService.toggleImportant(
    String(req.params.id),
    req.body?.isImportant,
  );
  sendResponse(res, {
    statusCode: StatusCodes.OK,
    success: true,
    message: 'Question importance updated successfully',
    data: result,
  });
});

const deleteQuestion = catchAsync(async (req: Request, res: Response) => {
  const result = await questionService.deleteQuestion(String(req.params.id));
  sendResponse(res, {
    statusCode: StatusCodes.OK,
    success: true,
    message: 'Question deleted successfully',
    data: result,
  });
});

export const questionController = {
  getQuestions,
  createQuestion,
  updateQuestion,
  toggleImportant,
  deleteQuestion,
};
