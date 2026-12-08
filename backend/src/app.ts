import cookieParser from 'cookie-parser';
import cors from 'cors';
import express, { Application, Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import path from 'path';
import { config } from './app/config/index.js';
import { globalErrorHandler } from './app/middlewares/globalErrorHandler.js';
import { notFound } from './app/middlewares/notFound.js';
import { globalRouter } from './app/routes/index.js';

const app: Application = express();

const allowedOrigins = config.corsOrigin
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: allowedOrigins.length > 0 ? allowedOrigins : true,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'Range'],
    exposedHeaders: ['Content-Range', 'Accept-Ranges', 'Content-Length'],
  }),
);

app.use(cookieParser());
app.use(express.json({ limit: '5mb' }));
app.use(express.urlencoded({ extended: true }));

// Serve local uploaded practical images
app.use(
  '/uploads/practicals',
  express.static(path.join(process.cwd(), 'uploads', 'practicals'), {
    maxAge: '7d',
  }),
);

// Serve chapter audio & video with byte-range streaming support
app.use(
  '/uploads/media',
  express.static(path.join(process.cwd(), 'uploads', 'media'), {
    acceptRanges: true,
    setHeaders: (res, filePath) => {
      if (filePath.endsWith('.m4a')) {
        res.setHeader('Content-Type', 'audio/mp4');
      } else if (filePath.endsWith('.mp4')) {
        res.setHeader('Content-Type', 'video/mp4');
      }
      res.setHeader('Accept-Ranges', 'bytes');
    },
  }),
);

app.get('/health', (_req: Request, res: Response) => {
  res.status(StatusCodes.OK).json({
    success: true,
    message: 'ExamPrep API is healthy',
  });
});

app.use('/api/v1', globalRouter);

app.use(notFound);
app.use(globalErrorHandler);

export default app;
