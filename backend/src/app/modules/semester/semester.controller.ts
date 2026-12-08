import { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { catchAsync } from '../../utils/catchAsync.js';
import { sendResponse } from '../../utils/sendResponse.js';
import { semesterService } from './semester.service.js';

const getAllSemesters = catchAsync(async (_req: Request, res: Response) => {
  const result = await semesterService.getAllSemesters();
  sendResponse(res, {
    statusCode: StatusCodes.OK,
    success: true,
    message: 'Semesters retrieved successfully',
    data: result,
  });
});

const getSemesterBySlug = catchAsync(async (req: Request, res: Response) => {
  const result = await semesterService.getSemesterBySlug(String(req.params.slug));
  sendResponse(res, {
    statusCode: StatusCodes.OK,
    success: true,
    message: 'Semester retrieved successfully',
    data: result,
  });
});

const createSemester = catchAsync(async (req: Request, res: Response) => {
  const result = await semesterService.createSemester(req.body);
  sendResponse(res, {
    statusCode: StatusCodes.CREATED,
    success: true,
    message: 'Semester created successfully',
    data: result,
  });
});

const updateSemester = catchAsync(async (req: Request, res: Response) => {
  const result = await semesterService.updateSemester(String(req.params.id), req.body);
  sendResponse(res, {
    statusCode: StatusCodes.OK,
    success: true,
    message: 'Semester updated successfully',
    data: result,
  });
});

const deleteSemester = catchAsync(async (req: Request, res: Response) => {
  const result = await semesterService.deleteSemester(String(req.params.id));
  sendResponse(res, {
    statusCode: StatusCodes.OK,
    success: true,
    message: 'Semester deleted successfully',
    data: result,
  });
});

export const semesterController = {
  getAllSemesters,
  getSemesterBySlug,
  createSemester,
  updateSemester,
  deleteSemester,
};
