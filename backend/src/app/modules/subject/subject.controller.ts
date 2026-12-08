import { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { catchAsync } from '../../utils/catchAsync.js';
import { sendResponse } from '../../utils/sendResponse.js';
import { subjectService } from './subject.service.js';

const getAllSubjects = catchAsync(async (req: Request, res: Response) => {
  const result = await subjectService.getAllSubjects({
    semesterId: req.query.semesterId ? String(req.query.semesterId) : undefined,
    semesterSlug: req.query.semesterSlug ? String(req.query.semesterSlug) : undefined,
  });
  sendResponse(res, {
    statusCode: StatusCodes.OK,
    success: true,
    message: 'Subjects retrieved successfully',
    data: result,
  });
});

const getSubjectBySlug = catchAsync(async (req: Request, res: Response) => {
  const result = await subjectService.getSubjectBySlug(String(req.params.slug));
  sendResponse(res, {
    statusCode: StatusCodes.OK,
    success: true,
    message: 'Subject retrieved successfully',
    data: result,
  });
});

const createSubject = catchAsync(async (req: Request, res: Response) => {
  const result = await subjectService.createSubject(req.body);
  sendResponse(res, {
    statusCode: StatusCodes.CREATED,
    success: true,
    message: 'Subject created successfully',
    data: result,
  });
});

const updateSubject = catchAsync(async (req: Request, res: Response) => {
  const result = await subjectService.updateSubject(String(req.params.id), req.body);
  sendResponse(res, {
    statusCode: StatusCodes.OK,
    success: true,
    message: 'Subject updated successfully',
    data: result,
  });
});

const deleteSubject = catchAsync(async (req: Request, res: Response) => {
  const result = await subjectService.deleteSubject(String(req.params.id));
  sendResponse(res, {
    statusCode: StatusCodes.OK,
    success: true,
    message: 'Subject deleted successfully',
    data: result,
  });
});

export const subjectController = {
  getAllSubjects,
  getSubjectBySlug,
  createSubject,
  updateSubject,
  deleteSubject,
};
