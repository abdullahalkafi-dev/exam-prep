import { Model, Types } from 'mongoose';

export type TUserRole = 'super_admin' | 'student';

export interface IUser {
  _id?: Types.ObjectId;
  username: string;
  password: string;
  role: TUserRole;
  displayName?: string;
  isActive: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IUserMethods {
  comparePassword(candidate: string): Promise<boolean>;
}

export type TUserModel = Model<IUser, Record<string, never>, IUserMethods>;
