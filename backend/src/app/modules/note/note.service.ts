import { StatusCodes } from 'http-status-codes';
import { AppError } from '../../errors/AppError.js';
import { Semester } from '../semester/semester.model.js';
import { Subject } from '../subject/subject.model.js';
import { INote } from './note.interface.js';
import { Note } from './note.model.js';

interface TNoteQuery {
  semesterId?: string;
  semesterSlug?: string;
  subjectId?: string;
  subjectSlug?: string;
  scope?: string;
}

const getNotes = async (query: TNoteQuery) => {
  const filter: Record<string, unknown> = {};

  if (query.semesterId) {
    filter.semesterId = query.semesterId;
  } else if (query.semesterSlug) {
    const sem = await Semester.findOne({ slug: query.semesterSlug.toLowerCase() }).lean();
    if (!sem) return [];
    filter.semesterId = sem._id;
  }

  if (query.scope === 'global') {
    filter.subjectId = null;
  } else if (query.subjectId) {
    filter.subjectId = query.subjectId;
  } else if (query.subjectSlug) {
    const sub = await Subject.findOne({ slug: query.subjectSlug.toLowerCase() }).lean();
    if (!sub) return [];
    filter.subjectId = sub._id;
  }

  return Note.find(filter)
    .populate('createdBy', 'username displayName')
    .sort({ isPinned: -1, updatedAt: -1 })
    .lean();
};

const createNote = async (
  payload: Omit<INote, 'createdBy'>,
  userId: string,
) => {
  const created = await Note.create({
    ...payload,
    subjectId: payload.subjectId || null,
    createdBy: userId,
  });
  return Note.findById(created._id).populate('createdBy', 'username displayName').lean();
};

const updateNote = async (id: string, payload: Partial<INote>) => {
  const updated = await Note.findByIdAndUpdate(id, payload, {
    new: true,
    runValidators: true,
  })
    .populate('createdBy', 'username displayName')
    .lean();
  if (!updated) {
    throw new AppError(StatusCodes.NOT_FOUND, 'Note not found');
  }
  return updated;
};

const deleteNote = async (id: string) => {
  const deleted = await Note.findByIdAndDelete(id).lean();
  if (!deleted) {
    throw new AppError(StatusCodes.NOT_FOUND, 'Note not found');
  }
  return deleted;
};

export const noteService = {
  getNotes,
  createNote,
  updateNote,
  deleteNote,
};
