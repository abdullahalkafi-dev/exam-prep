import { ErrorRequestHandler } from 'express';
import { StatusCodes } from 'http-status-codes';
import mongoose from 'mongoose';
import multer from 'multer';
import { ZodError } from 'zod';
import { config } from '../config/index.js';
import { AppError } from '../errors/AppError.js';

interface TErrorSource {
  path: string;
  message: string;
}

export const globalErrorHandler: ErrorRequestHandler = (err, _req, res, _next) => {
  let statusCode = StatusCodes.INTERNAL_SERVER_ERROR;
  let message = 'Something went wrong';
  let errorSources: TErrorSource[] = [];

  if (err instanceof ZodError) {
    statusCode = StatusCodes.BAD_REQUEST;
    message = 'Validation failed';
    errorSources = err.issues.map((issue) => ({
      path: issue.path.join('.'),
      message: issue.message,
    }));
  } else if (err instanceof mongoose.Error.ValidationError) {
    statusCode = StatusCodes.BAD_REQUEST;
    message = 'Database validation error';
    errorSources = Object.values(err.errors).map((val) => ({
      path: val.path,
      message: val.message,
    }));
  } else if (err instanceof mongoose.Error.CastError) {
    statusCode = StatusCodes.BAD_REQUEST;
    message = `Invalid ${err.path}: ${err.value}`;
    errorSources = [{ path: err.path, message }];
  } else if (err && typeof err === 'object' && 'code' in err && (err as { code?: number }).code === 11000) {
    statusCode = StatusCodes.CONFLICT;
    message = 'Duplicate value violates unique constraint';
    const keyValue = (err as { keyValue?: Record<string, unknown> }).keyValue || {};
    errorSources = Object.keys(keyValue).map((key) => ({
      path: key,
      message: `${key} already exists`,
    }));
  } else if (err instanceof multer.MulterError) {
    statusCode = StatusCodes.BAD_REQUEST;
    message = err.message || 'File upload error';
    errorSources = [{ path: err.field || 'file', message }];
  } else if (err instanceof AppError) {
    statusCode = err.statusCode;
    message = err.message;
    errorSources = [{ path: '', message: err.message }];
  } else if (err instanceof Error) {
    message = err.message;
    errorSources = [{ path: '', message: err.message }];
  }

  res.status(statusCode).json({
    success: false,
    statusCode,
    message,
    errorSources,
    ...(config.nodeEnv === 'development' && err instanceof Error ? { stack: err.stack } : {}),
  });
};
