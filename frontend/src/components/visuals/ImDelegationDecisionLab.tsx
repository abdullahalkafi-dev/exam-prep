'use client';

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

type TLeadStyle = 'autocratic' | 'democratic' | 'freerein';

const STYLE_DATA: Record<
  TLeadStyle,
  { title: string; flow: string; delegation: string; suitable: string }
> = {
  autocratic: {
    title: 'স্বৈরতান্ত্রিক (Autocratic)',
    flow: 'একমুখী (নেতা → কর্মী)',
    delegation: 'কর্মীর মতামত ছাড়াই একতরফাভাবে কাজ চাপিয়ে দেওয়া হয়।',
    suitable: 'নতুন/অনভিজ্ঞ কর্মী ও জরুরি সংকটময় পরিস্থিতি',
  },
  democratic: {
    title: 'গণতান্ত্রিক (Democratic)',
    flow: 'দ্বিমুখী (নেতা ↔ কর্মী)',
    delegation: 'আলোচনা ও যোগ্যতা অনুযায়ী কাজ এবং সমান ক্ষমতা বণ্টন করা হয়।',
    suitable: 'অধিকাংশ আধুনিক শিল্প ও দলগত প্রজেক্ট',
  },
  freerein: {
    title: 'মুক্ত / অবাধ (Free-rein)',
    flow: 'পূর্ণ স্বাধীনতা (কর্মীর স্ব-নিয়ন্ত্রণ)',
    delegation: 'শুধু লক্ষ্য জানিয়ে কাজের পূর্ণ স্বাধীনতা কর্মীর হাতে ছেড়ে দেওয়া হয়।',
    suitable: 'গবেষণা, সফটওয়্যার ও অতি দক্ষ বিশেষজ্ঞ দল',
  },
};

const DECISION_STEPS = [
  { step: 1, title: 'সমস্যা শনাক্ত ও সংজ্ঞায়ন', desc: 'সঠিক সমস্যা কী ও এর মূল কারণ (Problem Point) চিহ্নিত করা।' },
  { step: 2, title: 'তথ্য-উপাত্ত সংগ্রহ ও বিশ্লেষণ', desc: 'সমস্যার সাথে জড়িত নির্ভরযোগ্য তথ্য ও পরিসংখ্যান জোগাড় করা।' },
  { step: 3, title: 'বিকল্প সমাধান উদ্ভাবন', desc: 'ব্রেইনস্টর্মিং বা অভিজ্ঞতার মাধ্যমে একাধিক সম্ভাব্য উপায় বের করা।' },
  { step: 4, title: 'বিকল্পসমূহের মূল্যায়ন', desc: 'প্রতিটি বিকল্পের খরচ, লাভ, ঝুঁকি ও সময় তুলনা করা।' },
  { step: 5, title: 'সর্বোত্তম বিকল্প নির্বাচন', desc: 'সবচেয়ে কার্যকর ও সাশ্রয়ী সমাধানটি চূড়ান্ত সিদ্ধান্ত হিসেবে বেছে নেওয়া।' },
  { step: 6, title: 'সিদ্ধান্ত বাস্তবায়ন ও ফলো-আপ', desc: 'সিদ্ধান্ত প্রয়োগ করে ঠিকমতো কাজ হচ্ছে কি না তা নিয়মিত তদারকি করা।' },
];

export function ImDelegationDecisionLab({ chapter }: { chapter: 9 | 10 }) {
  const [style, setStyle] = useState<TLeadStyle>('democratic');
  const [decStep, setDecStep] = useState<number>(1);
  const [decMode, setDecMode] = useState<'single' | 'group'>('group');

  if (chapter === 9) {
    const info = STYLE_DATA[style];
    return (
      <div className="figure-frame rounded-xl border border-border bg-card p-4 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-[15px] font-bold text-accent">অধ্যায় ৯ · ইন্টারেক্টিভ কর্ম বণ্টন ল্যাব</p>
            <h4 className="text-xl sm:text-2xl font-bold mt-0.5">
              নেতৃত্বের ধরন অনুযায়ী কর্ম বণ্টন ও যোগাযোগ প্রবাহ
            </h4>
            <p className="text-base text-muted-foreground mt-0.5">
              তিন ধরনের নেতৃত্ব বদলে দেখো কীভাবে কর্ম বণ্টন ও আদেশের দিক পরিবর্তিত হয়।
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(['autocratic', 'democratic', 'freerein'] as TLeadStyle[]).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setStyle(s)}
                className={`rounded border px-3 py-1.5 text-[13.5px] font-semibold transition ${
                  style === s
                    ? 'border-accent bg-accent text-white'
                    : 'border-border bg-background hover:bg-surface-inset'
                }`}
              >
                {STYLE_DATA[s].title.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div
            className="lg:col-span-6 rounded-lg p-4 sm:p-5 flex flex-col justify-center text-[#f5efe2]"
            style={{ backgroundColor: 'var(--stage-bg)' }}
          >
            <svg viewBox="0 0 360 155" className="w-full h-40">
              <circle cx="180" cy="30" r="20" fill="#f6c64f" />
              <text x="180" y="34" textAnchor="middle" fontSize="11" fill="#131a3a" fontWeight="800">Leader</text>

              {[80, 180, 280].map((cx, i) => (
                <g key={cx}>
                  <line
                    x1="180"
                    y1="50"
                    x2={cx}
                    y2="108"
                    stroke={style === 'autocratic' ? '#fca5a5' : style === 'democratic' ? '#2dd4bf' : '#9fb0e3'}
                    strokeWidth={style === 'freerein' ? '1.4' : '2.4'}
                    strokeDasharray={style === 'freerein' ? '4 4' : undefined}
                    className={style !== 'freerein' ? 'signal-flow' : ''}
                  />
                  {style === 'democratic' && (
                    <line x1={cx + 5} y1="108" x2="185" y2="50" stroke="#f6c64f" strokeWidth="1.5" strokeDasharray="3 3" />
                  )}
                  <rect x={cx - 32} y="108" width="64" height="28" rx="6" fill="#1f2659" stroke="#2dd4bf" />
                  <text x={cx} y="126" textAnchor="middle" fontSize="10.5" fill="#f5efe2" fontWeight="700">
                    কর্মী {i + 1}
                  </text>
                </g>
              ))}

              {style === 'freerein' && (
                <>
                  <line x1="112" y1="122" x2="148" y2="122" stroke="#2dd4bf" strokeWidth="2" />
                  <line x1="212" y1="122" x2="248" y2="122" stroke="#2dd4bf" strokeWidth="2" />
                </>
              )}
            </svg>
          </div>

          <div className="lg:col-span-6 rounded-lg border border-border bg-background p-4 sm:p-5 space-y-2.5 text-[15px]">
            <h5 className="text-lg font-bold">{info.title}</h5>
            <p><strong className="text-teal">যোগাযোগ প্রবাহ:</strong> {info.flow}</p>
            <p><strong className="text-accent">কর্ম বণ্টন পদ্ধতি:</strong> {info.delegation}</p>
            <div className="rounded-md bg-surface-inset p-3 text-[14px]">
              <strong>কখন সেরা?</strong> {info.suitable}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Chapter 10: 6-step Decision Making + Single vs Group
  const activeStep = DECISION_STEPS[decStep - 1];
  return (
    <div className="figure-frame rounded-xl border border-border bg-card p-4 sm:p-7 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[15px] font-bold text-accent">অধ্যায় ১০ · ইন্টারেক্টিভ সিদ্ধান্ত গ্রহণ ল্যাব</p>
          <h4 className="text-xl sm:text-2xl font-bold mt-0.5">
            ৬-ধাপের সিদ্ধান্ত গ্রহণ প্রক্রিয়া ও একক বনাম যৌথ সিদ্ধান্ত
          </h4>
          <p className="text-base text-muted-foreground mt-0.5">
            সমস্যা চিহ্নিত করা থেকে ফলো-আপ পর্যন্ত ৬টি ধাপ স্টেপ-বাই-স্টেপ অনুসরণ করে দেখো।
          </p>
        </div>

        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setDecMode('single')}
            className={`rounded border px-3 py-1.5 text-[13.5px] font-semibold ${
              decMode === 'single' ? 'border-accent bg-accent text-white' : 'border-border bg-background'
            }`}
          >
            একক সিদ্ধান্ত
          </button>
          <button
            type="button"
            onClick={() => setDecMode('group')}
            className={`rounded border px-3 py-1.5 text-[13.5px] font-semibold ${
              decMode === 'group' ? 'border-teal bg-teal text-white' : 'border-border bg-background'
            }`}
          >
            যৌথ সিদ্ধান্ত
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div
          className="lg:col-span-7 rounded-lg p-4 sm:p-5 flex flex-col justify-between text-[#f5efe2] space-y-3"
          style={{ backgroundColor: 'var(--stage-bg)' }}
        >
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {DECISION_STEPS.map((st) => (
              <button
                key={st.step}
                type="button"
                onClick={() => setDecStep(st.step)}
                className={`rounded-lg border p-2.5 text-left transition ${
                  decStep === st.step
                    ? 'border-[#f6c64f] bg-[#f6c64f] text-[#131a3a] font-bold'
                    : st.step < decStep
                      ? 'border-[#2dd4bf]/60 bg-[#0f766e]/25 text-[#f5efe2]'
                      : 'border-white/20 bg-white/5 text-[#f5efe2]/85'
                }`}
              >
                <span className="block font-mono text-[11.5px] opacity-80">ধাপ {st.step}</span>
                <span className="block text-[13px] leading-snug">{st.title}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-white/15">
            <button
              type="button"
              onClick={() => setDecStep((s) => Math.max(1, s - 1))}
              disabled={decStep === 1}
              className="inline-flex items-center gap-1 rounded border border-white/25 px-3 py-1 text-[13px] disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" /> পূর্ববর্তী
            </button>
            <span className="font-mono text-[13px] text-[#f6c64f]">ধাপ {decStep} / ৬</span>
            <button
              type="button"
              onClick={() => setDecStep((s) => Math.min(6, s + 1))}
              disabled={decStep === 6}
              className="inline-flex items-center gap-1 rounded bg-[#2dd4bf] px-3 py-1 text-[13px] font-bold text-[#131a3a] disabled:opacity-40"
            >
              পরবর্তী <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-lg border border-border bg-background p-4 sm:p-5 space-y-3 text-[15px]">
          <p className="text-[13.5px] font-bold text-accent">ধাপ {activeStep.step}: {activeStep.title}</p>
          <p className="text-foreground/90 leading-relaxed">{activeStep.desc}</p>
          <div className="rounded-md bg-surface-inset p-3.5 text-[14px]">
            <strong>{decMode === 'single' ? 'একক সিদ্ধান্ত:' : 'যৌথ সিদ্ধান্ত (ব্রেইনস্টর্মিং):'}</strong>{' '}
            {decMode === 'single'
              ? 'জরুরি অবস্থায় দ্রুত সিদ্ধান্ত নেওয়া যায়, তবে ভুলের ঝুঁকি তুলনামূলক বেশি থাকে।'
              : 'বহু ব্যক্তির জ্ঞান ও মতামত থাকায় সিদ্ধান্ত নির্ভুল হয় এবং সবাই আন্তরিকভাবে পালন করে।'}
          </div>
        </div>
      </div>
    </div>
  );
}
