import { Types } from 'mongoose';

export interface IChapter {
  _id?: Types.ObjectId;
  subjectId: Types.ObjectId;
  chapterNumber: number;
  title: string;
  englishTitle: string;
  summary?: string;
  audioUrl?: string;
  videoUrl?: string;
  mediaNote?: string;
  visualKey?: string;
  order: number;
  createdAt?: Date;
  updatedAt?: Date;
}
