import { Types } from 'mongoose';

export interface ISemester {
  _id?: Types.ObjectId;
  number: number;
  name: string;
  englishName: string;
  department: string;
  slug: string;
  isActive: boolean;
  order: number;
  createdAt?: Date;
  updatedAt?: Date;
}
