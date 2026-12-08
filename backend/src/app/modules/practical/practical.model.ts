import { Schema, model } from 'mongoose';
import { IPractical } from './practical.interface.js';

const practicalImageSchema = new Schema(
  {
    filename: { type: String, required: true },
    url: { type: String, required: true },
    originalName: { type: String, required: true },
  },
  { _id: false },
);

const practicalSchema = new Schema<IPractical>(
  {
    subjectId: {
      type: Schema.Types.ObjectId,
      ref: 'Subject',
      required: true,
      index: true,
    },
    indexNumber: { type: Number, required: true },
    title: { type: String, required: true, trim: true },
    images: { type: [practicalImageSchema], default: [] },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

practicalSchema.index({ subjectId: 1, indexNumber: 1 });

export const Practical = model<IPractical>('Practical', practicalSchema);
