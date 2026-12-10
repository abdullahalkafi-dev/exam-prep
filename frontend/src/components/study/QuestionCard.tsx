'use client';

import React, { useState } from 'react';
import { CheckSquare, Eye, Pencil, Square, Star, Trash2 } from 'lucide-react';
import { TextbookDiagram } from '@/components/visuals/TextbookDiagram';
import { VisualLabSwitch } from '@/components/visuals/VisualLabSwitch';
import { Badge } from '@/components/ui/badge';
import { toBanglaDigits } from '@/lib/utils';
import { IQuestion, TProgressStatus } from '@/types';

interface QuestionCardProps {
  question: IQuestion;
  displayIndex: number;
  revisionMode: boolean;
  isLoggedIn: boolean;
  isSuperAdmin: boolean;
  progressStatus: TProgressStatus;
  onToggleProgress: (questionId: string, nextStatus: TProgressStatus) => void;
  onToggleImportant: (questionId: string) => void;
  onEdit: (question: IQuestion) => void;
  onDelete: (questionId: string) => void;
}

// A title that is only a list marker — (i), (iv), (ক), ১।, 2., a) — belongs on the same line as its text.
const BARE_MARKER = /^(?:\(\s*(?:[ivxlcdm]+|[a-z]|[০-৯0-9]+|[ক-হ])\s*\)|(?:[ivxlcdm]+|[a-z]|[০-৯0-9]+|[ক-হ])\s*[).।])$/i;
function isBareMarker(title: string) {
  return BARE_MARKER.test(title.trim());
}

export function QuestionCard({
  question,
  displayIndex,
  revisionMode,
  isLoggedIn,
  isSuperAdmin,
  progressStatus,
  onToggleProgress,
  onToggleImportant,
  onEdit,
  onDelete,
}: QuestionCardProps) {
  const [revealed, setRevealed] = useState(false);

  const showAnswer = !revisionMode || revealed;

  const categoryLabel =
    question.category === 'small'
      ? 'অতি সংক্ষিপ্ত'
      : question.category === 'medium'
        ? 'সংক্ষিপ্ত'
        : 'রচনামূলক';

  const categoryVariant =
    question.category === 'small'
      ? 'teal'
      : question.category === 'medium'
        ? 'ochre'
        : 'accent';

  const isStudied = progressStatus === 'studied';

  return (
    <article className="rounded-xl border border-border bg-card p-4 sm:p-8 space-y-5 sm:space-y-6">
      {/* Top Meta Row */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3 border-b border-border pb-3.5 sm:pb-4">
        <div className="flex flex-wrap items-center gap-3 text-[15px]">
          <Badge variant={categoryVariant}>{categoryLabel}</Badge>
          <span className="text-muted-foreground">
            বইয়ের প্রশ্ন #{question.bookQuestionNo}
          </span>
          {question.pageRef && (
            <span className="font-mono text-[13px] text-muted-foreground">
              ({question.pageRef})
            </span>
          )}
          {question.isImportant && (
            <span className="font-semibold text-ochre inline-flex items-center gap-1">
              ★ গুরুত্বপূর্ণ
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {isLoggedIn && (
            <button
              type="button"
              onClick={() =>
                onToggleProgress(question._id, isStudied ? 'unseen' : 'studied')
              }
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1 text-[14px] font-semibold transition ${
                isStudied
                  ? 'border-teal bg-surface-inset text-teal'
                  : 'border-border bg-background text-muted-foreground hover:text-foreground'
              }`}
            >
              {isStudied ? (
                <CheckSquare className="h-4 w-4" />
              ) : (
                <Square className="h-4 w-4" />
              )}
              <span>{isStudied ? 'পড়া শেষ ✓' : 'পড়া শেষ'}</span>
            </button>
          )}

          {isSuperAdmin && (
            <>
              <button
                type="button"
                onClick={() => onToggleImportant(question._id)}
                className={`inline-flex items-center gap-1 rounded-lg border px-3 py-1 text-[14px] font-semibold transition ${
                  question.isImportant
                    ? 'border-ochre bg-surface-inset text-ochre'
                    : 'border-border bg-background text-muted-foreground hover:text-foreground'
                }`}
                title="গুরুত্বপূর্ণ মার্ক পরিবর্তন"
              >
                <Star className="h-3.5 w-3.5" />
                <span>{question.isImportant ? 'মার্ক আছে' : 'মার্ক দিন'}</span>
              </button>
              <button
                type="button"
                onClick={() => onEdit(question)}
                className="inline-flex items-center gap-1 rounded-lg border border-border bg-background px-2.5 py-1 text-[14px] text-muted-foreground hover:text-foreground transition"
                title="প্রশ্ন এডিট করুন"
              >
                <Pencil className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onDelete(question._id)}
                className="inline-flex items-center gap-1 rounded-lg border border-border bg-background px-2.5 py-1 text-[14px] text-accent hover:bg-surface-inset transition"
                title="প্রশ্ন ডিলিট করুন"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </>
          )}
        </div>
      </div>

      {/* Question Title & Alternatives */}
      <div>
        <h3 className="text-[1.28rem] sm:text-[1.68rem] font-bold leading-[1.4]">
          {toBanglaDigits(displayIndex)}। {question.questionText}
        </h3>
        {question.alternativeQuestions && question.alternativeQuestions.length > 0 && (
          <div className="mt-2 space-y-0.5 text-[16px] text-muted-foreground">
            {question.alternativeQuestions.map((alt, idx) => (
              <p key={idx}>{alt}</p>
            ))}
          </div>
        )}
      </div>

      {/* Revision Reveal Button */}
      {!showAnswer && (
        <button
          type="button"
          onClick={() => setRevealed(true)}
          className="inline-flex items-center gap-2 rounded-lg bg-teal px-5 py-2.5 text-base font-semibold text-white hover:opacity-95 transition"
        >
          <Eye className="h-4 w-4" />
          <span>উত্তর দেখুন</span>
        </button>
      )}

      {/* Answer Body */}
      {showAnswer && (
        <div className="space-y-6">
          {/* Embedded Interactive Lab for Large Questions (when present) */}
          {question.category === 'large' && question.visualKey && (
            <VisualLabSwitch visualKey={question.visualKey} />
          )}

          {/* Inline Book Diagram */}
          {question.diagramKey && <TextbookDiagram diagramKey={question.diagramKey} />}

          {/* Main Book / Structured Answer */}
          <div className="book-answer-block pl-3.5 sm:pl-5 space-y-4 bangla-prose">
            <p className="text-[15px] font-bold text-muted-foreground">
              {question.category === 'large'
                ? 'পরীক্ষায় লেখার মতো সহজ ও গোছানো উত্তর'
                : 'বইয়ের মূল উত্তর'}
            </p>

            {question.answerText && (
              <p className="leading-[1.88] whitespace-pre-line">{question.answerText}</p>
            )}

            {question.answerPoints && question.answerPoints.length > 0 && (
              <div
                className={
                  question.category === 'large'
                    ? 'divide-y divide-border border-y border-border'
                    : 'space-y-2.5'
                }
              >
                {question.answerPoints.map((pt, i) => (
                  <div
                    key={i}
                    className={question.category === 'large' ? 'py-3.5' : 'leading-[1.82]'}
                  >
                    {pt.title && isBareMarker(pt.title) ? (
                      <p className="whitespace-pre-line">
                        <span className="font-bold text-foreground mr-1.5">{pt.title}</span>
                        {pt.text}
                      </p>
                    ) : pt.title ? (
                      <>
                        <p className="font-bold text-foreground">{pt.title}</p>
                        {/#include|void\s+main|sei\(\);|NVIC_EnableIRQ|OPTION_REG/.test(pt.text) ? (
                          <pre className="mt-2 overflow-x-auto rounded-lg border border-border bg-surface-inset p-3.5 font-mono text-[14px] leading-relaxed text-foreground">
                            {pt.text}
                          </pre>
                        ) : (
                          <p className="text-[18px] sm:text-[19px] text-foreground/90 whitespace-pre-line mt-0.5">
                            {pt.text}
                          </p>
                        )}
                      </>
                    ) : (
                      <p className="whitespace-pre-line">{pt.text}</p>
                    )}
                  </div>
                ))}
              </div>
            )}

            {question.answerTable && (
              <div className="overflow-x-auto rounded-lg border border-border">
                <table className="w-full text-left">
                  <thead className="bg-surface-inset border-b-2 border-[#1f2659] dark:border-[#6b82c9]">
                    <tr>
                      {question.answerTable.headers.map((h, i) => (
                        <th
                          key={i}
                          className="border-r last:border-r-0 border-border px-3 py-2.5 sm:px-4 sm:py-3 text-[15px] sm:text-[17px] font-bold"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border text-[16px] sm:text-[18px] leading-[1.78]">
                    {question.answerTable.rows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className="border-r last:border-r-0 border-border px-3 py-2.5 sm:px-4 sm:py-3 align-top"
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {question.examTip && (
              <p className="text-[16px] text-muted-foreground italic border-t border-border pt-2.5">
                <strong>নোট:</strong> {question.examTip}
              </p>
            )}
          </div>

          {/* Easy Summary & Key Lines */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="callout-summary rounded-lg p-4 sm:p-5 space-y-1.5">
              <p className="text-[15px] font-bold text-teal">সহজ সারসংক্ষেপ</p>
              <p className="text-[17px] sm:text-[18px] leading-[1.82]">{question.easySummary}</p>
            </div>
            <div className="callout-keylines rounded-lg p-4 sm:p-5 space-y-1.5">
              <p className="text-[15px] font-bold text-ochre">মনে রাখার মূল লাইন</p>
              <ul className="space-y-1.5 text-[17px] sm:text-[18px] leading-[1.75]">
                {question.keyLines.map((line, i) => (
                  <li key={i}>• {line}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </article>
  );
}
