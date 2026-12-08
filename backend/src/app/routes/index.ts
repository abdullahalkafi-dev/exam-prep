import { Router } from 'express';
import { authRouter } from '../modules/auth/auth.router.js';
import { chapterRouter } from '../modules/chapter/chapter.router.js';
import { noteRouter } from '../modules/note/note.router.js';
import { practicalRouter } from '../modules/practical/practical.router.js';
import { progressRouter } from '../modules/progress/progress.router.js';
import { questionRouter } from '../modules/question/question.router.js';
import { semesterRouter } from '../modules/semester/semester.router.js';
import { subjectRouter } from '../modules/subject/subject.router.js';
import { userRouter } from '../modules/user/user.router.js';

const router = Router();

const moduleRoutes = [
  { path: '/auth', route: authRouter },
  { path: '/users', route: userRouter },
  { path: '/semesters', route: semesterRouter },
  { path: '/subjects', route: subjectRouter },
  { path: '/chapters', route: chapterRouter },
  { path: '/questions', route: questionRouter },
  { path: '/notes', route: noteRouter },
  { path: '/practicals', route: practicalRouter },
  { path: '/progress', route: progressRouter },
];

moduleRoutes.forEach((r) => router.use(r.path, r.route));

export const globalRouter = router;
