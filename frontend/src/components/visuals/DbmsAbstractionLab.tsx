'use client';

import React, { useState } from 'react';

type TAbstractionLevel = 'view' | 'logical' | 'physical';
type TProblemKey = 'redundancy' | 'inconsistency' | 'atomicity';

const LEVELS: Record<
  TAbstractionLevel,
  { title: string; en: string; desc: string; example: string; audience: string }
> = {
  view: {
    title: '১। ভিউ লেভেল (View Level)',
    en: 'Highest Abstraction · User Views',
    desc: 'সিস্টেমের সর্বোচ্চ স্তর, যা একজন সাধারণ ব্যবহারকারীকে ডাটাবেসের শুধু দরকারি অংশটুকু দেখায় এবং গোপন বা জটিল তথ্য লুকিয়ে রাখে।',
    example: 'ব্যাংকের গ্রাহক শুধু নিজের ব্যালেন্স দেখতে পান, অন্যের তথ্য বা টেবিলের স্ট্রাকচার দেখেন না।',
    audience: 'সাধারণ ব্যবহারকারী (Naive / End Users)',
  },
  logical: {
    title: '২। লজিক্যাল লেভেল (Logical Level)',
    en: 'Middle Abstraction · Tables & Relationships',
    desc: 'ডাটাবেসে কী কী টেবিল আছে, কলামগুলোর নাম ও ডাটাটাইপ কী এবং তাদের মধ্যে কী সম্পর্ক রয়েছে তা বর্ণনা করে।',
    example: 'Student(id INT, name VARCHAR, dept VARCHAR) টেবিলের ডিজাইন নির্ধারণ।',
    audience: 'ডাটাবেস অ্যাডমিনিস্ট্রেটর (DBA) ও প্রোগ্রামার',
  },
  physical: {
    title: '৩। ফিজিক্যাল লেভেল (Physical Level)',
    en: 'Lowest Abstraction · Disk Storage',
    desc: 'সর্বনিম্ন স্তর, যা হার্ডডিস্ক বা SSD-তে বাইট ও ব্লক আকারে ডাটা কীভাবে সংরক্ষিত আছে তা নির্দেশ করে।',
    example: 'B-Tree ইনডেক্স, হ্যাশ ফাইল এবং মেমোরি ব্লকের ঠিকানা ব্যবস্থাপনা।',
    audience: 'সিস্টেম আর্কিটেক্ট ও DBMS স্টোরেজ ইঞ্জিন',
  },
};

const PROBLEMS: Record<
  TProblemKey,
  { title: string; fileProblem: string; dbmsSolution: string }
> = {
  redundancy: {
    title: 'ডাটা রিডানডেন্সি (Redundancy)',
    fileProblem: 'ফাইল সিস্টেমে একই ছাত্রের ঠিকানা ও ফোন নম্বর আলাদা ৩–৪টি ফাইলে বারবার কপি হয়ে জায়গা নষ্ট করে।',
    dbmsSolution: 'DBMS-এ মূল তথ্য ১টি টেবিলে (যেমন Students) রাখা হয় এবং অন্য টেবিলগুলো শুধু Foreign Key দিয়ে যুক্ত থাকে।',
  },
  inconsistency: {
    title: 'ডাটা ইনকনসিসটেন্সি (Inconsistency)',
    fileProblem: 'একটি অ্যাকাউন্ট থেকে ফোন নম্বর বদলালেও পুরনো অন্য ফাইলে আগের নম্বরই থেকে যায় — তথ্যে গরমিল হয়।',
    dbmsSolution: 'এক জায়গায় তথ্য আপডেট করলেই পুরো ডাটাবেসের সব ভিউ ও রিপোর্টে স্বয়ংক্রিয়ভাবে সঠিক তথ্য দেখায়।',
  },
  atomicity: {
    title: 'অটোমিসিটি (Atomicity Problem)',
    fileProblem: 'টাকা ট্রান্সফারের মাঝপথে বিদ্যুৎ চলে গেলে এক অ্যাকাউন্ট থেকে টাকা কাটলেও অন্যটিতে জমা না হয়ে ডাটা নষ্ট হয়।',
    dbmsSolution: 'DBMS-এর Transaction Manager নিশ্চিত করে কাজটি হয় ১০০% সম্পূর্ণ হবে (Commit), নয়তো পূর্বাবস্থায় ফিরে যাবে (Rollback)।',
  },
};

export function DbmsAbstractionLab() {
  const [level, setLevel] = useState<TAbstractionLevel>('view');
  const [problem, setProblem] = useState<TProblemKey>('redundancy');
  const active = LEVELS[level];
  const activeProb = PROBLEMS[problem];

  return (
    <div className="figure-frame rounded-xl border border-border bg-card p-4 sm:p-7 space-y-6">
      <div>
        <p className="text-[15px] font-bold text-accent">চিত্র ১ · ইন্টারেক্টিভ DBMS আর্কিটেকচার ল্যাব</p>
        <h4 className="text-xl sm:text-2xl font-bold mt-0.5">
          ডাটা অ্যাবস্ট্রাকশনের ৩টি স্তর ও ফাইল সিস্টেম বনাম DBMS
        </h4>
        <p className="text-base text-muted-foreground mt-0.5">
          যেকোনো স্তরে ক্লিক করে দেখো ব্যবহারকারী থেকে হার্ডডিস্ক পর্যন্ত ডাটা কীভাবে সহজ হয়।
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div
          className="lg:col-span-6 rounded-lg p-4 sm:p-5 flex flex-col justify-center gap-3"
          style={{ backgroundColor: 'var(--stage-bg)' }}
        >
          <p className="text-[14px] font-bold text-[#f6c64f]">3 Levels of Data Abstraction</p>
          {(['view', 'logical', 'physical'] as TAbstractionLevel[]).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setLevel(lvl)}
              className={`w-full text-left rounded-lg border p-3.5 transition ${
                level === lvl
                  ? 'border-[#f6c64f] bg-white/15 text-white ring-1 ring-[#f6c64f]'
                  : 'border-white/15 bg-white/5 text-[#f5efe2]/85 hover:bg-white/10'
              }`}
            >
              <p className="font-bold text-base">{LEVELS[lvl].title}</p>
              <p className="font-mono text-[12px] text-[#9fb0e3] mt-0.5">{LEVELS[lvl].en}</p>
            </button>
          ))}
        </div>

        <div className="lg:col-span-6 rounded-lg border border-border bg-background p-4 sm:p-5 space-y-3">
          <div className="border-b border-border pb-2.5">
            <h5 className="text-xl font-bold">{active.title}</h5>
            <p className="en-sub text-muted-foreground">{active.en}</p>
          </div>
          <dl className="space-y-2.5 text-[16px]">
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-2">
              <dt className="sm:col-span-4 font-bold text-muted-foreground">কারা দেখে</dt>
              <dd className="sm:col-span-8 font-semibold text-teal">{active.audience}</dd>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-2">
              <dt className="sm:col-span-4 font-bold text-muted-foreground">কাজ</dt>
              <dd className="sm:col-span-8 leading-relaxed">{active.desc}</dd>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-2">
              <dt className="sm:col-span-4 font-bold text-muted-foreground">উদাহরণ</dt>
              <dd className="sm:col-span-8 leading-relaxed">{active.example}</dd>
            </div>
          </dl>
        </div>
      </div>

      {/* File System Problem vs DBMS Solution Comparator */}
      <div className="rounded-lg border border-border bg-surface-inset p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-base font-bold">ফাইল সিস্টেমের সমস্যা বনাম DBMS সমাধান:</p>
          <div className="flex flex-wrap gap-1.5">
            {(['redundancy', 'inconsistency', 'atomicity'] as TProblemKey[]).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setProblem(k)}
                className={`rounded border px-3 py-1 text-[14px] font-semibold transition ${
                  problem === k
                    ? 'border-accent bg-accent text-white'
                    : 'border-border bg-card hover:bg-background'
                }`}
              >
                {k === 'redundancy' && 'Redundancy'}
                {k === 'inconsistency' && 'Inconsistency'}
                {k === 'atomicity' && 'Atomicity'}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[15px]">
          <div className="rounded-lg border border-border bg-card p-3.5">
            <p className="font-bold text-accent mb-1">ফাইল সিস্টেমের সমস্যা ({activeProb.title})</p>
            <p>{activeProb.fileProblem}</p>
          </div>
          <div className="rounded-lg border border-border bg-card p-3.5">
            <p className="font-bold text-teal mb-1">DBMS-এর সমাধান</p>
            <p>{activeProb.dbmsSolution}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
