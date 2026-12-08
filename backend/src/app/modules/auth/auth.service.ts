import { StatusCodes } from 'http-status-codes';
import jwt from 'jsonwebtoken';
import { config } from '../../config/index.js';
import { AppError } from '../../errors/AppError.js';
import { User } from '../user/user.model.js';
import { ILoginPayload, ILoginResponse } from './auth.interface.js';

const login = async (payload: ILoginPayload): Promise<ILoginResponse> => {
  const normalizedUsername = payload.username.toLowerCase().trim();
  const user = await User.findOne({ username: normalizedUsername }).select('+password');

  if (!user || !user.isActive) {
    throw new AppError(StatusCodes.UNAUTHORIZED, 'Invalid username or password');
  }

  const passwordMatched = await user.comparePassword(payload.password);
  if (!passwordMatched) {
    throw new AppError(StatusCodes.UNAUTHORIZED, 'Invalid username or password');
  }

  const signPayload = {
    userId: user._id.toString(),
    username: user.username,
    role: user.role,
  };

  const token = jwt.sign(signPayload, config.jwtSecret, {
    expiresIn: config.jwtExpiresIn as jwt.SignOptions['expiresIn'],
  });

  return {
    user: {
      _id: user._id.toString(),
      username: user.username,
      role: user.role,
      displayName: user.displayName,
    },
    token,
  };
};

const getMe = async (userId: string) => {
  const user = await User.findById(userId).select('username role displayName isActive').lean();
  if (!user || !user.isActive) return null;
  return {
    _id: user._id.toString(),
    username: user.username,
    role: user.role,
    displayName: user.displayName,
  };
};

export const authService = {
  login,
  getMe,
};
