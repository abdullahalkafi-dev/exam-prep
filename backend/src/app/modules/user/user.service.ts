import { StatusCodes } from 'http-status-codes';
import { AppError } from '../../errors/AppError.js';
import { IUser } from './user.interface.js';
import { User } from './user.model.js';

const getAllUsers = async () => {
  return User.find().sort({ createdAt: -1 }).lean();
};

const createUser = async (payload: Pick<IUser, 'username' | 'password' | 'role' | 'displayName'>) => {
  const normalizedUsername = payload.username.toLowerCase().trim();
  const existing = await User.findOne({ username: normalizedUsername });
  if (existing) {
    throw new AppError(StatusCodes.CONFLICT, `Username "${normalizedUsername}" already exists`);
  }

  const created = await User.create({
    username: normalizedUsername,
    password: payload.password,
    role: payload.role || 'student',
    displayName: payload.displayName,
    isActive: true,
  });

  return {
    _id: created._id,
    username: created.username,
    role: created.role,
    displayName: created.displayName,
    isActive: created.isActive,
    createdAt: created.createdAt,
  };
};

const deleteUser = async (targetUserId: string, requesterUserId: string) => {
  if (targetUserId === requesterUserId) {
    throw new AppError(StatusCodes.BAD_REQUEST, 'Cannot delete your own active account');
  }
  const deleted = await User.findByIdAndDelete(targetUserId);
  if (!deleted) {
    throw new AppError(StatusCodes.NOT_FOUND, 'User not found');
  }
  return { _id: deleted._id, username: deleted.username };
};

export const userService = {
  getAllUsers,
  createUser,
  deleteUser,
};
