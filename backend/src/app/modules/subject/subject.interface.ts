import { Types } from 'mongoose';

export interface ISubject {
  _id?: Types.ObjectId;
  semesterId: Types.ObjectId;
  code: string;
  name: string;
  englishName: string;
  slug: string;
  teacher?: string;
  theoryCredits: number;
  practicalCredits: number;
  description?: string;
  hasContent: boolean;
  order: number;
  createdAt?: Date;
  updatedAt?: Date;
}
