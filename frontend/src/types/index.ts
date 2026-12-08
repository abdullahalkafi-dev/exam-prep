export type TUserRole = 'super_admin' | 'student';
export type TQuestionCategory = 'small' | 'medium' | 'large';
export type TAnswerType = 'text' | 'table' | 'structured' | 'list';
export type TProgressStatus = 'studied' | 'needs_revision' | 'unseen';

export interface IAuthUser {
  _id: string;
  username: string;
  role: TUserRole;
  displayName?: string;
  isActive?: boolean;
  createdAt?: string;
}

export interface ISemester {
  _id: string;
  number: number;
  name: string;
  englishName: string;
  department: string;
  slug: string;
  isActive: boolean;
  order: number;
  subjectCount?: number;
}

export interface ISubject {
  _id: string;
  semesterId: string | ISemester;
  code: string;
  name: string;
  englishName: string;
  slug: string;
  teacher?: string;
  theoryCredits: number;
  practicalCredits: number;
  description?: string;
  hasContent: boolean;
  order: number;
  chapterCount?: number;
  questionCount?: number;
  practicalCount?: number;
}

export interface IChapter {
  _id: string;
  subjectId: string;
  chapterNumber: number;
  title: string;
  englishTitle: string;
  summary?: string;
  audioUrl?: string;
  videoUrl?: string;
  mediaNote?: string;
  visualKey?: string;
  order: number;
  counts?: {
    small: number;
    medium: number;
    large: number;
    total: number;
  };
}

export interface IQuestion {
  _id: string;
  chapterId: string;
  subjectId: string;
  bookQuestionNo: string;
  category: TQuestionCategory;
  questionText: string;
  alternativeQuestions: string[];
  answerType: TAnswerType;
  answerText: string;
  answerTable?: {
    headers: string[];
    rows: string[][];
  };
  answerPoints?: {
    title?: string;
    text: string;
  }[];
  examTip?: string;
  diagramKey?: string;
  visualKey?: string;
  easySummary: string;
  keyLines: string[];
  isImportant: boolean;
  pageRef?: string;
  order: number;
}

export interface INote {
  _id: string;
  semesterId: string;
  subjectId?: string | null;
  title: string;
  content: string;
  isPinned: boolean;
  createdBy?: {
    _id: string;
    username: string;
    displayName?: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface IPracticalImage {
  filename: string;
  url: string;
  originalName: string;
}

export interface IPractical {
  _id: string;
  subjectId: string | ISubject;
  indexNumber: number;
  title: string;
  images: IPracticalImage[];
  createdAt: string;
  updatedAt: string;
}

export interface IProgress {
  _id: string;
  userId: string;
  questionId: string;
  subjectId: string;
  status: TProgressStatus;
  bookmarked: boolean;
}
