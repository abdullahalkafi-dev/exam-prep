import { Schema, model } from 'mongoose';
import { ISubject } from './subject.interface.js';

const subjectSchema = new Schema<ISubject>(
  {
    semesterId: {
      type: Schema.Types.ObjectId,
      ref: 'Semester',
      required: true,
      index: true,
    },
    code: { type: String, required: true, trim: true },
    name: { type: String, required: true, trim: true },
    englishName: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    teacher: { type: String, trim: true },
    theoryCredits: { type: Number, default: 0 },
    practicalCredits: { type: Number, default: 0 },
    description: { type: String, trim: true },
    hasContent: { type: Boolean, default: false },
    order: { type: Number, default: 1 },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

export const Subject = model<ISubject>('Subject', subjectSchema);
