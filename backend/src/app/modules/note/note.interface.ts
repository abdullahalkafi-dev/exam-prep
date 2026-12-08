import { Types } from 'mongoose';

export interface INote {
  _id?: Types.ObjectId;
  semesterId: Types.ObjectId;
  subjectId?: Types.ObjectId | null;
  title: string;
  content: string;
  isPinned: boolean;
  createdBy: Types.ObjectId;
  createdAt?: Date;
  updatedAt?: Date;
}
