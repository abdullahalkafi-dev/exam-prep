import { Types } from 'mongoose';

export interface IPracticalImage {
  filename: string;
  url: string;
  originalName: string;
}

export interface IPractical {
  _id?: Types.ObjectId;
  subjectId: Types.ObjectId;
  indexNumber: number;
  title: string;
  images: IPracticalImage[];
  createdAt?: Date;
  updatedAt?: Date;
}
