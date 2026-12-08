import { StatusCodes } from 'http-status-codes';
import { AppError } from '../../errors/AppError.js';
import { Subject } from '../subject/subject.model.js';
import { ISemester } from './semester.interface.js';
import { Semester } from './semester.model.js';

const getAllSemesters = async () => {
  const semesters = await Semester.find().sort({ order: 1, number: 1 }).lean();
  const counts = await Subject.aggregate([
    { $group: { _id: '$semesterId', count: { $sum: 1 } } },
  ]);
  const countMap = new Map<string, number>();
  for (const item of counts) {
    countMap.set(String(item._id), item.count);
  }
  return semesters.map((sem) => ({
    ...sem,
    subjectCount: countMap.get(String(sem._id)) || 0,
  }));
};

const getSemesterBySlug = async (slug: string) => {
  const semester = await Semester.findOne({ slug: slug.toLowerCase() }).lean();
  if (!semester) {
    throw new AppError(StatusCodes.NOT_FOUND, 'Semester not found');
  }
  return semester;
};

const createSemester = async (payload: ISemester) => {
  return Semester.create(payload);
};

const updateSemester = async (id: string, payload: Partial<ISemester>) => {
  const updated = await Semester.findByIdAndUpdate(id, payload, {
    new: true,
    runValidators: true,
  }).lean();
  if (!updated) {
    throw new AppError(StatusCodes.NOT_FOUND, 'Semester not found');
  }
  return updated;
};

const deleteSemester = async (id: string) => {
  const deleted = await Semester.findByIdAndDelete(id).lean();
  if (!deleted) {
    throw new AppError(StatusCodes.NOT_FOUND, 'Semester not found');
  }
  return deleted;
};

export const semesterService = {
  getAllSemesters,
  getSemesterBySlug,
  createSemester,
  updateSemester,
  deleteSemester,
};
