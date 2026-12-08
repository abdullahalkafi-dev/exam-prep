import fs from 'fs';
import path from 'path';
import { StatusCodes } from 'http-status-codes';
import { AppError } from '../../errors/AppError.js';
import { PRACTICAL_UPLOADS_DIR } from '../../middlewares/upload.js';
import { Subject } from '../subject/subject.model.js';
import { IPracticalImage } from './practical.interface.js';
import { Practical } from './practical.model.js';

const safeUnlink = (filename: string) => {
  const safeName = path.basename(filename);
  const fullPath = path.join(PRACTICAL_UPLOADS_DIR, safeName);
  if (fs.existsSync(fullPath)) {
    fs.unlinkSync(fullPath);
  }
};

const toBanglaDigits = (num: number): string => {
  const digits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  return String(num)
    .split('')
    .map((d) => digits[Number(d)] ?? d)
    .join('');
};

const getPracticals = async (query: { subjectId?: string; subjectSlug?: string }) => {
  const filter: Record<string, unknown> = {};
  if (query.subjectId) {
    filter.subjectId = query.subjectId;
  } else if (query.subjectSlug) {
    const sub = await Subject.findOne({ slug: query.subjectSlug.toLowerCase() }).lean();
    if (!sub) return [];
    filter.subjectId = sub._id;
  }

  return Practical.find(filter).sort({ indexNumber: 1, createdAt: 1 }).lean();
};

const getPracticalById = async (id: string) => {
  const practical = await Practical.findById(id)
    .populate('subjectId', 'name englishName code slug')
    .lean();
  if (!practical) {
    throw new AppError(StatusCodes.NOT_FOUND, 'Practical not found');
  }
  return practical;
};

const createPractical = async (
  payload: { subjectId: string; title?: string },
  files: Express.Multer.File[],
) => {
  const subject = await Subject.findById(payload.subjectId);
  if (!subject) {
    for (const f of files) safeUnlink(f.filename);
    throw new AppError(StatusCodes.NOT_FOUND, 'Subject not found');
  }

  const last = await Practical.findOne({ subjectId: subject._id })
    .sort({ indexNumber: -1 })
    .lean();
  const nextIndex = last ? last.indexNumber + 1 : 1;

  const trimmedTitle = payload.title?.trim();
  const resolvedTitle =
    trimmedTitle && trimmedTitle.length > 0
      ? trimmedTitle
      : `প্র্যাকটিক্যাল #${toBanglaDigits(nextIndex)}`;

  const images: IPracticalImage[] = files.map((f) => ({
    filename: f.filename,
    url: `/uploads/practicals/${f.filename}`,
    originalName: f.originalname,
  }));

  return Practical.create({
    subjectId: subject._id,
    indexNumber: nextIndex,
    title: resolvedTitle,
    images,
  });
};

const addImagesToPractical = async (id: string, files: Express.Multer.File[]) => {
  const practical = await Practical.findById(id);
  if (!practical) {
    for (const f of files) safeUnlink(f.filename);
    throw new AppError(StatusCodes.NOT_FOUND, 'Practical not found');
  }
  if (!files.length) {
    throw new AppError(StatusCodes.BAD_REQUEST, 'Please upload at least one image');
  }

  const newImages: IPracticalImage[] = files.map((f) => ({
    filename: f.filename,
    url: `/uploads/practicals/${f.filename}`,
    originalName: f.originalname,
  }));

  practical.images.push(...newImages);
  await practical.save();
  return practical.toObject();
};

const updatePractical = async (id: string, payload: { title: string }) => {
  const updated = await Practical.findByIdAndUpdate(
    id,
    { title: payload.title.trim() },
    { new: true, runValidators: true },
  ).lean();
  if (!updated) {
    throw new AppError(StatusCodes.NOT_FOUND, 'Practical not found');
  }
  return updated;
};

const deletePractical = async (id: string) => {
  const deleted = await Practical.findByIdAndDelete(id).lean();
  if (!deleted) {
    throw new AppError(StatusCodes.NOT_FOUND, 'Practical not found');
  }
  for (const img of deleted.images || []) {
    safeUnlink(img.filename);
  }
  return deleted;
};

const deletePracticalImage = async (id: string, filename: string) => {
  const practical = await Practical.findById(id);
  if (!practical) {
    throw new AppError(StatusCodes.NOT_FOUND, 'Practical not found');
  }
  const safeName = path.basename(filename);
  const exists = practical.images.some((img) => img.filename === safeName);
  if (!exists) {
    throw new AppError(StatusCodes.NOT_FOUND, 'Image not found in practical');
  }

  practical.images = practical.images.filter((img) => img.filename !== safeName);
  await practical.save();
  safeUnlink(safeName);
  return practical.toObject();
};

export const practicalService = {
  getPracticals,
  getPracticalById,
  createPractical,
  addImagesToPractical,
  updatePractical,
  deletePractical,
  deletePracticalImage,
};
