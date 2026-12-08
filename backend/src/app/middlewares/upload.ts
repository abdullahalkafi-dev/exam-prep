import fs from 'fs';
import path from 'path';
import multer from 'multer';
import { StatusCodes } from 'http-status-codes';
import { AppError } from '../errors/AppError.js';

export const PRACTICAL_UPLOADS_DIR = path.join(process.cwd(), 'uploads', 'practicals');

if (!fs.existsSync(PRACTICAL_UPLOADS_DIR)) {
  fs.mkdirSync(PRACTICAL_UPLOADS_DIR, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, PRACTICAL_UPLOADS_DIR);
  },
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase() || '.jpg';
    const base = path
      .basename(file.originalname, ext)
      .replace(/[^a-zA-Z0-9_-]/g, '_')
      .slice(0, 40);
    const uniqueSuffix = `${Date.now()}-${Math.round(Math.random() * 1e6)}`;
    cb(null, `${base || 'practical'}-${uniqueSuffix}${ext}`);
  },
});

const allowedMimes = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/gif',
]);

export const uploadPracticalImages = multer({
  storage,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB per image
    files: 20,
  },
  fileFilter: (_req, file, cb) => {
    if (allowedMimes.has(file.mimetype.toLowerCase())) {
      cb(null, true);
    } else {
      cb(
        new AppError(
          StatusCodes.BAD_REQUEST,
          'Only image files (jpeg, jpg, png, webp, gif) are allowed',
        ),
      );
    }
  },
});
