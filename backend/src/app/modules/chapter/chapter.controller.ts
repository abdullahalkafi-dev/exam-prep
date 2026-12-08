import { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { catchAsync } from '../../utils/catchAsync.js';
import { sendResponse } from '../../utils/sendResponse.js';
import { chapterService } from './chapter.service.js';

const getChapters = catchAsync(async (req: Request, res: Response) => {
  const result = await chapterService.getChapters({
    subjectId: req.query.subjectId ? String(req.query.subjectId) : undefined,
    subjectSlug: req.query.subjectSlug ? String(req.query.subjectSlug) : undefined,
  });
  sendResponse(res, {
    statusCode: StatusCodes.OK,
    success: true,
    message: 'Chapters retrieved successfully',
    data: result,
  });
});

const getChapterBySubjectAndNumber = catchAsync(async (req: Request, res: Response) => {
  const result = await chapterService.getChapterBySubjectAndNumber(
    String(req.params.subjectSlug),
    Number(req.params.chapterNumber),
  );
  sendResponse(res, {
    statusCode: StatusCodes.OK,
    success: true,
    message: 'Chapter retrieved successfully',
    data: result,
  });
});

const createChapter = catchAsync(async (req: Request, res: Response) => {
  const result = await chapterService.createChapter(req.body);
  sendResponse(res, {
    statusCode: StatusCodes.CREATED,
    success: true,
    message: 'Chapter created successfully',
    data: result,
  });
});

const updateChapter = catchAsync(async (req: Request, res: Response) => {
  const result = await chapterService.updateChapter(String(req.params.id), req.body);
  sendResponse(res, {
    statusCode: StatusCodes.OK,
    success: true,
    message: 'Chapter updated successfully',
    data: result,
  });
});

const deleteChapter = catchAsync(async (req: Request, res: Response) => {
  const result = await chapterService.deleteChapter(String(req.params.id));
  sendResponse(res, {
    statusCode: StatusCodes.OK,
    success: true,
    message: 'Chapter deleted successfully',
    data: result,
  });
});

export const chapterController = {
  getChapters,
  getChapterBySubjectAndNumber,
  createChapter,
  updateChapter,
  deleteChapter,
};
