import { Schema, model } from 'mongoose';
import { IQuestion } from './question.interface.js';

const answerTableSchema = new Schema(
  {
    headers: [{ type: String, required: true }],
    rows: [[{ type: String }]],
  },
  { _id: false },
);

const answerPointSchema = new Schema(
  {
    title: { type: String, trim: true },
    text: { type: String, required: true, trim: true },
  },
  { _id: false },
);

const questionSchema = new Schema<IQuestion>(
  {
    chapterId: {
      type: Schema.Types.ObjectId,
      ref: 'Chapter',
      required: true,
      index: true,
    },
    subjectId: {
      type: Schema.Types.ObjectId,
      ref: 'Subject',
      required: true,
      index: true,
    },
    bookQuestionNo: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: ['small', 'medium', 'large'],
      required: true,
      index: true,
    },
    questionText: { type: String, required: true, trim: true },
    alternativeQuestions: [{ type: String, trim: true }],
    answerType: {
      type: String,
      enum: ['text', 'table', 'structured', 'list'],
      default: 'text',
    },
    answerText: { type: String, required: true, trim: true },
    answerTable: { type: answerTableSchema, required: false },
    answerPoints: { type: [answerPointSchema], required: false },
    examTip: { type: String, trim: true },
    diagramKey: { type: String, trim: true },
    visualKey: { type: String, trim: true },
    easySummary: { type: String, required: true, trim: true },
    keyLines: [{ type: String, trim: true }],
    isImportant: { type: Boolean, default: true, index: true },
    pageRef: { type: String, trim: true },
    order: { type: Number, default: 1 },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

questionSchema.index({ chapterId: 1, category: 1, order: 1 });

export const Question = model<IQuestion>('Question', questionSchema);
