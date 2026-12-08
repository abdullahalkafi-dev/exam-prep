import { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import { catchAsync } from '../../utils/catchAsync.js';
import { sendResponse } from '../../utils/sendResponse.js';
import { noteService } from './note.service.js';

const getNotes = catchAsync(async (req: Request, res: Response) => {
  const result = await noteService.getNotes({
    semesterId: req.query.semesterId ? String(req.query.semesterId) : undefined,
    semesterSlug: req.query.semesterSlug ? String(req.query.semesterSlug) : undefined,
    subjectId: req.query.subjectId ? String(req.query.subjectId) : undefined,
    subjectSlug: req.query.subjectSlug ? String(req.query.subjectSlug) : undefined,
    scope: req.query.scope ? String(req.query.scope) : undefined,
  });
  sendResponse(res, {
    statusCode: StatusCodes.OK,
    success: true,
    message: 'Notes retrieved successfully',
    data: result,
  });
});

const createNote = catchAsync(async (req: Request, res: Response) => {
  const result = await noteService.createNote(req.body, req.user!.userId);
  sendResponse(res, {
    statusCode: StatusCodes.CREATED,
    success: true,
    message: 'Note created successfully',
    data: result,
  });
});

const updateNote = catchAsync(async (req: Request, res: Response) => {
  const result = await noteService.updateNote(String(req.params.id), req.body);
  sendResponse(res, {
    statusCode: StatusCodes.OK,
    success: true,
    message: 'Note updated successfully',
    data: result,
  });
});

const deleteNote = catchAsync(async (req: Request, res: Response) => {
  const result = await noteService.deleteNote(String(req.params.id));
  sendResponse(res, {
    statusCode: StatusCodes.OK,
    success: true,
    message: 'Note deleted successfully',
    data: result,
  });
});

export const noteController = {
  getNotes,
  createNote,
  updateNote,
  deleteNote,
};
