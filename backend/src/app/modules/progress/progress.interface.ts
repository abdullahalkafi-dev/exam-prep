import { Types } from 'mongoose';

export type TProgressStatus = 'studied' | 'needs_revision' | 'unseen';

export interface IProgress {
  _id?: Types.ObjectId;
  userId: Types.ObjectId;
  questionId: Types.ObjectId;
  subjectId: Types.ObjectId;
  status: TProgressStatus;
  bookmarked: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}
