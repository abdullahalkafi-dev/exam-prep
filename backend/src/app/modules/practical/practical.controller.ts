import { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { catchAsync } from '../../utils/catchAsync.js';
import { sendResponse } from '../../utils/sendResponse.js';
import { practicalService } from './practical.service.js';

const getPracticals = catchAsync(async (req: Request, res: Response) => {
  const result = await practicalService.getPracticals({
    subjectId: req.query.subjectId ? String(req.query.subjectId) : undefined,
    subjectSlug: req.query.subjectSlug ? String(req.query.subjectSlug) : undefined,
  });
  sendResponse(res, {
    statusCode: StatusCodes.OK,
    success: true,
    message: 'Practicals retrieved successfully',
    data: result,
  });
});

const getPracticalById = catchAsync(async (req: Request, res: Response) => {
  const result = await practicalService.getPracticalById(String(req.params.id));
  sendResponse(res, {
    statusCode: StatusCodes.OK,
    success: true,
    message: 'Practical retrieved successfully',
    data: result,
  });
});

const createPractical = catchAsync(async (req: Request, res: Response) => {
  const files = (req.files as Express.Multer.File[]) || [];
  const result = await practicalService.createPractical(req.body, files);
  sendResponse(res, {
    statusCode: StatusCodes.CREATED,
    success: true,
    message: 'Practical created successfully',
    data: result,
  });
});

const addImagesToPractical = catchAsync(async (req: Request, res: Response) => {
  const files = (req.files as Express.Multer.File[]) || [];
  const result = await practicalService.addImagesToPractical(String(req.params.id), files);
  sendResponse(res, {
    statusCode: StatusCodes.OK,
    success: true,
    message: 'Images added to practical',
    data: result,
  });
});

const updatePractical = catchAsync(async (req: Request, res: Response) => {
  const result = await practicalService.updatePractical(String(req.params.id), req.body);
  sendResponse(res, {
    statusCode: StatusCodes.OK,
    success: true,
    message: 'Practical updated successfully',
    data: result,
  });
});

const deletePractical = catchAsync(async (req: Request, res: Response) => {
  const result = await practicalService.deletePractical(String(req.params.id));
  sendResponse(res, {
    statusCode: StatusCodes.OK,
    success: true,
    message: 'Practical deleted successfully',
    data: result,
  });
});

const deletePracticalImage = catchAsync(async (req: Request, res: Response) => {
  const result = await practicalService.deletePracticalImage(
    String(req.params.id),
    String(req.params.filename),
  );
  sendResponse(res, {
    statusCode: StatusCodes.OK,
    success: true,
    message: 'Image removed from practical',
    data: result,
  });
});

export const practicalController = {
  getPracticals,
  getPracticalById,
  createPractical,
  addImagesToPractical,
  updatePractical,
  deletePractical,
  deletePracticalImage,
};
