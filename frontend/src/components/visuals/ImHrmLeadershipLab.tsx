'use client';

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

type TMotTab = 'maslow' | 'herzberg' | 'xy';

const SELECTION_STEPS = [
  '১। আবেদনপত্র গ্রহণ ও প্রাথমিক বাছাই',
  '২। প্রাথমিক সাক্ষাৎকার',
  '৩। লিখিত ও কারিগরি পরীক্ষা',
  '৪। চূড়ান্ত মৌখিক সাক্ষাৎকার',
  '৫। পূর্বপরিচয় (Reference) যাচাই',
  '৬। শারীরিক ও স্বাস্থ্য পরীক্ষা',
  '৭। চূড়ান্ত নিয়োগপত্র প্রদান',
  '৮। কর্মস্থলে সংস্থাপন ও পরিচিতি',
];

const MASLOW_TIERS = [
  {
    tier: 5,
    name: '৫। আত্ম-প্রতিষ্ঠা (Self-Actualization)',
    desc: 'নিজের সর্বোচ্চ সৃজনশীলতা, প্রতিভা ও লক্ষ্য পূরণের আকাঙ্ক্ষা (যেমন উদ্ভাবন, নেতৃত্ব)।',
    color: 'bg-[#1f2659] text-white',
    width: 'w-44',
  },
  {
    tier: 4,
    name: '৪। আত্ম-সম্মান (Esteem)',
    desc: 'পদমর্যাদা, কাজের স্বীকৃতি, প্রশংসা ও আত্মবিশ্বাস লাভের চাহিদা।',
    color: 'bg-[#0f766e] text-white',
    width: 'w-56',
  },
  {
    tier: 3,
    name: '৩। সামাজিক / ভালোবাসা (Social)',
    desc: 'সহকর্মীদের সাথে বন্ধুত্ব, দলগত সম্প্রীতি ও আন্তঃব্যক্তিক সম্পর্ক।',
    color: 'bg-[#b07806] text-white',
    width: 'w-64',
  },
  {
    tier: 2,
    name: '২। নিরাপত্তা (Safety & Security)',
    desc: 'চাকরির স্থায়িত্ব, কর্মস্থলে সুরক্ষা, বীমা ও অবসরকালীন নিরাপত্তা।',
    color: 'bg-[#b3322b] text-white',
    width: 'w-72',
  },
  {
    tier: 1,
    name: '১। জৈবিক চাহিদা (Physiological)',
    desc: 'খাদ্য, বস্ত্র, বাসস্থান, পানি—যা ন্যায্য বেতন ও মজুরির মাধ্যমে পূরণ হয়।',
    color: 'bg-[#334155] text-white',
    width: 'w-80 max-w-full',
  },
];

export function ImHrmLeadershipLab({ chapter }: { chapter: 7 | 8 }) {
  const [selIdx, setSelIdx] = useState(0);
  const [trainMode, setTrainMode] = useState<'on' | 'off'>('on');
  const [motTab, setMotTab] = useState<TMotTab>('maslow');
  const [activeTier, setActiveTier] = useState<number>(1);
  const [xyChoice, setXyChoice] = useState<'X' | 'Y'>('Y');

  if (chapter === 7) {
    return (
      <div className="figure-frame rounded-xl border border-border bg-card p-4 sm:p-7 space-y-5">
        <div>
          <p className="text-[15px] font-bold text-accent">অধ্যায় ৭ · ইন্টারেক্টিভ HRM ও নির্বাচন ল্যাব</p>
          <h4 className="text-xl sm:text-2xl font-bold mt-0.5">
            কর্মী নির্বাচনের ৮টি ধাপ ও প্রশিক্ষণ পদ্ধতি এক্সপ্লোরার
          </h4>
          <p className="text-base text-muted-foreground mt-0.5">
            কর্মী নির্বাচনের ধারাবাহিক ধাপগুলো সামনে-পেছনে নিয়ে দেখো এবং কাজকালীন বনাম কাজের বাইরের প্রশিক্ষণ তুলনা করো।
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div
            className="lg:col-span-7 rounded-lg p-4 sm:p-5 flex flex-col justify-between text-[#f5efe2] space-y-3"
            style={{ backgroundColor: 'var(--stage-bg)' }}
          >
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {SELECTION_STEPS.map((st, idx) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setSelIdx(idx)}
                  className={`rounded-lg border p-2 text-left text-[12.5px] transition ${
                    selIdx === idx
                      ? 'border-[#f6c64f] bg-[#f6c64f] text-[#131a3a] font-bold'
                      : idx < selIdx
                        ? 'border-[#2dd4bf]/60 bg-[#0f766e]/25 text-[#f5efe2]'
                        : 'border-white/20 bg-white/5 text-[#f5efe2]/85'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-white/15">
              <button
                type="button"
                onClick={() => setSelIdx((s) => Math.max(0, s - 1))}
                disabled={selIdx === 0}
                className="inline-flex items-center gap-1 rounded border border-white/25 px-3 py-1 text-[13px] disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" /> পূর্ববর্তী
              </button>
              <span className="font-mono text-[13px] text-[#f6c64f]">ধাপ {selIdx + 1} / ৮</span>
              <button
                type="button"
                onClick={() => setSelIdx((s) => Math.min(SELECTION_STEPS.length - 1, s + 1))}
                disabled={selIdx === SELECTION_STEPS.length - 1}
                className="inline-flex items-center gap-1 rounded bg-[#2dd4bf] px-3 py-1 text-[13px] font-bold text-[#131a3a] disabled:opacity-40"
              >
                পরবর্তী <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-lg border border-border bg-background p-4 sm:p-5 space-y-3">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setTrainMode('on')}
                className={`flex-1 rounded border py-1.5 text-[13.5px] font-semibold ${
                  trainMode === 'on' ? 'border-teal bg-teal text-white' : 'border-border bg-card'
                }`}
              >
                কাজকালীন (On-the-Job)
              </button>
              <button
                type="button"
                onClick={() => setTrainMode('off')}
                className={`flex-1 rounded border py-1.5 text-[13.5px] font-semibold ${
                  trainMode === 'off' ? 'border-accent bg-accent text-white' : 'border-border bg-card'
                }`}
              >
                কাজের বাইরে (Off-the-Job)
              </button>
            </div>
            <div className="rounded-md bg-surface-inset p-3.5 space-y-1 text-[14.5px]">
              <p className="font-bold">
                {trainMode === 'on' ? 'কর্মস্থলে হাতে-কলমে শিক্ষা' : 'কর্মস্থলের বাইরে প্রশিক্ষণ'}
              </p>
              <p>
                {trainMode === 'on'
                  ? '• শিক্ষানবিশি (Apprenticeship)\n• কোচিং ও নির্দেশনা\n• কাজ পরিবর্তন (Job Rotation)\n• সহকারী নিয়োগ (Understudy)'
                  : '• ভেস্টিবিউল ট্রেনিং (নকল যন্ত্র)\n• শ্রেণিকক্ষ বক্তৃতা ও সেমিনার\n• কেস স্টাডি ও রোল প্লেয়িং\n• ওয়ার্কশপ ও সিমুলেশন'}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Chapter 8: Maslow + Herzberg + Theory X/Y
  const tierObj = MASLOW_TIERS.find((t) => t.tier === activeTier) || MASLOW_TIERS[4];

  return (
    <div className="figure-frame rounded-xl border border-border bg-card p-4 sm:p-7 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[15px] font-bold text-accent">অধ্যায় ৮ · ইন্টারেক্টিভ নেতৃত্ব ও প্রেষণা ল্যাব</p>
          <h4 className="text-xl sm:text-2xl font-bold mt-0.5">
            মাসলোর পিরামিড · হার্জবার্গের দ্বি-উপাদান ও X-Y তত্ত্ব এক্সপ্লোরার
          </h4>
          <p className="text-base text-muted-foreground mt-0.5">
            চাহিদা পিরামিডের যেকোনো ধাপে ক্লিক করে দেখো কোন ধাপ কীভাবে কর্মীদের প্রেষণা জোগায়।
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'maslow', label: 'মাসলোর চাহিদা সোপান' },
            { id: 'herzberg', label: 'হার্জবার্গের ২ উপাদান' },
            { id: 'xy', label: 'X বনাম Y তত্ত্ব' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setMotTab(t.id as TMotTab)}
              className={`rounded border px-3 py-1.5 text-[13.5px] font-semibold transition ${
                motTab === t.id
                  ? 'border-accent bg-accent text-white'
                  : 'border-border bg-background hover:bg-surface-inset'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {motTab === 'maslow' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-6 flex flex-col items-center gap-1.5">
            {MASLOW_TIERS.map((t) => (
              <button
                key={t.tier}
                type="button"
                onClick={() => setActiveTier(t.tier)}
                className={`${t.width} ${t.color} rounded-md py-2 px-3 text-[13px] font-bold text-center transition ${
                  activeTier === t.tier ? 'ring-4 ring-[#f6c64f] scale-[1.03]' : 'opacity-85 hover:opacity-100'
                }`}
              >
                {t.name}
              </button>
            ))}
          </div>

          <div className="lg:col-span-6 rounded-lg border border-border bg-background p-4 sm:p-5 space-y-2 text-[15px]">
            <p className="text-[13.5px] font-bold text-teal">ধাপ {tierObj.tier} / ৫</p>
            <h5 className="text-lg font-bold">{tierObj.name}</h5>
            <p className="text-foreground/90 leading-relaxed">{tierObj.desc}</p>
            <div className="rounded-md bg-surface-inset p-3 text-[14px]">
              <strong>মূল কথা:</strong> নিচের স্তরের চাহিদা মোটামুটি পূরণ হওয়ার পরই কেবল মানুষ ওপরের স্তরের চাহিদার প্রতি আগ্রহী হয়।
            </div>
          </div>
        </div>
      )}

      {motTab === 'herzberg' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[15px]">
          <div className="rounded-lg border border-border bg-background p-4 space-y-1.5">
            <p className="font-bold text-ochre">১। রক্ষণাবেক্ষণ উপাদান (Hygiene Factors)</p>
            <p className="text-[13.5px] font-semibold text-muted-foreground">না থাকলে অসন্তুষ্টি হয়, থাকলে অসন্তোষ কমে</p>
            <p>বেতন-ভাতা, চাকরির নিরাপত্তা, কোম্পানির নীতি, কর্মপরিবেশ ও সহকর্মী সম্পর্ক।</p>
          </div>
          <div className="rounded-lg border border-border bg-background p-4 space-y-1.5">
            <p className="font-bold text-teal">২। প্রেষণামূলক উপাদান (Motivators)</p>
            <p className="text-[13.5px] font-semibold text-muted-foreground">থাকলে সরাসরি প্রবল উৎসাহ ও সন্তুষ্টি আসে</p>
            <p>কাজের সাফল্য, প্রশংসা ও স্বীকৃতি, দায়িত্বপূর্ণ কাজ ও পদোন্নতির সুযোগ।</p>
          </div>
        </div>
      )}

      {motTab === 'xy' && (
        <div className="space-y-3">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setXyChoice('X')}
              className={`rounded border px-4 py-1.5 text-[14px] font-bold ${
                xyChoice === 'X' ? 'border-accent bg-accent text-white' : 'border-border bg-background'
              }`}
            >
              Theory X (নেতিবাচক)
            </button>
            <button
              type="button"
              onClick={() => setXyChoice('Y')}
              className={`rounded border px-4 py-1.5 text-[14px] font-bold ${
                xyChoice === 'Y' ? 'border-teal bg-teal text-white' : 'border-border bg-background'
              }`}
            >
              Theory Y (ইতিবাচক)
            </button>
          </div>
          <div className="rounded-lg border border-border bg-background p-4 text-[15px]">
            {xyChoice === 'X'
              ? 'X তত্ত্ব: কর্মীরা কাজ অপছন্দ করে ও দায়িত্ব এড়ায় — তাই কঠোর নিয়ন্ত্রণ, স্বৈরতান্ত্রিক নেতৃত্ব ও শাস্তির মাধ্যমে কাজ আদায় করতে হয়।'
              : 'Y তত্ত্ব: কর্মীরা কাজকে স্বাভাবিক মনে করে ও স্বেচ্ছায় দায়িত্ব নেয় — তাই প্রশংসা, স্ব-নিয়ন্ত্রণ ও গণতান্ত্রিক নেতৃত্বই সেরা ফল দেয়।'}
          </div>
        </div>
      )}
    </div>
  );
}
