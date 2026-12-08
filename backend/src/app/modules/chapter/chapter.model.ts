import { Schema, model } from 'mongoose';
import { IChapter } from './chapter.interface.js';

const chapterSchema = new Schema<IChapter>(
  {
    subjectId: {
      type: Schema.Types.ObjectId,
      ref: 'Subject',
      required: true,
      index: true,
    },
    chapterNumber: { type: Number, required: true },
    title: { type: String, required: true, trim: true },
    englishTitle: { type: String, required: true, trim: true },
    summary: { type: String, trim: true },
    audioUrl: { type: String, trim: true },
    videoUrl: { type: String, trim: true },
    mediaNote: { type: String, trim: true },
    visualKey: { type: String, trim: true },
    order: { type: Number, default: 1 },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

chapterSchema.index({ subjectId: 1, chapterNumber: 1 }, { unique: true });

export const Chapter = model<IChapter>('Chapter', chapterSchema);
