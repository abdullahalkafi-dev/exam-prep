import { NextFunction, Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import jwt from 'jsonwebtoken';
import { config } from '../config/index.js';
import { AppError } from '../errors/AppError.js';
import { TUserRole } from '../modules/user/user.interface.js';
import { User } from '../modules/user/user.model.js';

interface TJwtPayload {
  userId: string;
  username: string;
  role: TUserRole;
}

const extractToken = (req: Request): string | null => {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authHeader.slice(7).trim();
  }
  if (req.cookies?.accessToken) {
    return String(req.cookies.accessToken);
  }
  return null;
};

export const optionalAuth = async (
  req: Request,
  _res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const token = extractToken(req);
    if (!token) {
      return next();
    }
    const decoded = jwt.verify(token, config.jwtSecret) as TJwtPayload;
    const user = await User.findById(decoded.userId).select('username role isActive');
    if (user && user.isActive) {
      req.user = {
        userId: user._id.toString(),
        username: user.username,
        role: user.role,
      };
    }
  } catch {
    // Ignore invalid/expired optional tokens cleanly
  }
  next();
};

export const requireAuth = async (
  req: Request,
  _res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const token = extractToken(req);
    if (!token) {
      return next(new AppError(StatusCodes.UNAUTHORIZED, 'Authentication required'));
    }
    const decoded = jwt.verify(token, config.jwtSecret) as TJwtPayload;
    const user = await User.findById(decoded.userId).select('username role isActive');
    if (!user || !user.isActive) {
      return next(new AppError(StatusCodes.UNAUTHORIZED, 'Invalid or inactive account'));
    }
    req.user = {
      userId: user._id.toString(),
      username: user.username,
      role: user.role,
    };
    next();
  } catch {
    next(new AppError(StatusCodes.UNAUTHORIZED, 'Invalid or expired authentication token'));
  }
};

export const requireRole = (...roles: TUserRole[]) => {
  return (req: Request, _res: Response, next: NextFunction): void => {
    if (!req.user) {
      return next(new AppError(StatusCodes.UNAUTHORIZED, 'Authentication required'));
    }
    if (!roles.includes(req.user.role)) {
      return next(new AppError(StatusCodes.FORBIDDEN, 'Insufficient permissions'));
    }
    next();
  };
};
