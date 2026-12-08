import { Response } from 'express';

export interface TResponsePayload<T> {
  statusCode: number;
  success: boolean;
  message: string;
  meta?: Record<string, unknown>;
  data: T;
}

export const sendResponse = <T>(res: Response, payload: TResponsePayload<T>): void => {
  res.status(payload.statusCode).json({
    success: payload.success,
    statusCode: payload.statusCode,
    message: payload.message,
    ...(payload.meta ? { meta: payload.meta } : {}),
    data: payload.data,
  });
};
