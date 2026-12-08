import { Schema, model } from 'mongoose';
import { IProgress } from './progress.interface.js';

const progressSchema = new Schema<IProgress>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    questionId: {
      type: Schema.Types.ObjectId,
      ref: 'Question',
      required: true,
    },
    subjectId: {
      type: Schema.Types.ObjectId,
      ref: 'Subject',
      required: true,
      index: true,
    },
    status: {
      type: String,
      enum: ['studied', 'needs_revision', 'unseen'],
      default: 'unseen',
    },
    bookmarked: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

progressSchema.index({ userId: 1, questionId: 1 }, { unique: true });

export const Progress = model<IProgress>('Progress', progressSchema);
