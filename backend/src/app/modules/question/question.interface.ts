import { Types } from 'mongoose';

export type TQuestionCategory = 'small' | 'medium' | 'large';
export type TAnswerType = 'text' | 'table' | 'structured' | 'list';

export interface IAnswerTable {
  headers: string[];
  rows: string[][];
}

export interface IAnswerPoint {
  title?: string;
  text: string;
}

export interface IQuestion {
  _id?: Types.ObjectId;
  chapterId: Types.ObjectId;
  subjectId: Types.ObjectId;
  bookQuestionNo: string;
  category: TQuestionCategory;
  questionText: string;
  alternativeQuestions: string[];
  answerType: TAnswerType;
  answerText: string;
  answerTable?: IAnswerTable;
  answerPoints?: IAnswerPoint[];
  examTip?: string;
  diagramKey?: string;
  visualKey?: string;
  easySummary: string;
  keyLines: string[];
  isImportant: boolean;
  pageRef?: string;
  order: number;
  createdAt?: Date;
  updatedAt?: Date;
}
