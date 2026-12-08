import { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { catchAsync } from '../../utils/catchAsync.js';
import { sendResponse } from '../../utils/sendResponse.js';
import { progressService } from './progress.service.js';

const getMyProgress = catchAsync(async (req: Request, res: Response) => {
  const result = await progressService.getMyProgress(req.user!.userId, {
    subjectId: req.query.subjectId ? String(req.query.subjectId) : undefined,
    chapterId: req.query.chapterId ? String(req.query.chapterId) : undefined,
  });
  sendResponse(res, {
    statusCode: StatusCodes.OK,
    success: true,
    message: 'Progress retrieved successfully',
    data: result,
  });
});

const upsertProgress = catchAsync(async (req: Request, res: Response) => {
  const result = await progressService.upsertProgress(
    req.user!.userId,
    String(req.params.questionId),
    req.body,
  );
  sendResponse(res, {
    statusCode: StatusCodes.OK,
    success: true,
    message: 'Progress updated successfully',
    data: result,
  });
});

export const progressController = {
  getMyProgress,
  upsertProgress,
};
