import { Schema, model } from 'mongoose';
import { ISemester } from './semester.interface.js';

const semesterSchema = new Schema<ISemester>(
  {
    number: { type: Number, required: true },
    name: { type: String, required: true, trim: true },
    englishName: { type: String, required: true, trim: true },
    department: { type: String, required: true, trim: true, default: 'CST' },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    isActive: { type: Boolean, default: true },
    order: { type: Number, default: 1 },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

export const Semester = model<ISemester>('Semester', semesterSchema);
