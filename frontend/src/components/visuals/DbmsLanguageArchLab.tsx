'use client';

import React, { useState } from 'react';

type TComponentBlock = 'users' | 'query' | 'storage' | 'disk';

const BLOCKS: Record<
  TComponentBlock,
  {
    title: string;
    en: string;
    parts: { name: string; role: string }[];
  }
> = {
  users: {
    title: '১। ব্যবহারকারী ও অ্যাডমিন (Users & DBA)',
    en: 'Top Layer · System Interfaces',
    parts: [
      { name: 'Naive Users', role: 'অ্যাপ বা ফর্ম ব্যবহার করে (যেমন এটিএম বা ভর্তি ফর্ম)' },
      { name: 'Application Programmers', role: 'প্রোগ্রামিং কোড লিখে সিস্টেম তৈরি করে' },
      { name: 'Sophisticated Users', role: 'সরাসরি SQL কুয়েরি লিখে বিশ্লেষণ করে' },
      { name: 'Database Administrator (DBA)', role: 'DDL দিয়ে স্কিমা, নিরাপত্তা ও পারমিশন নিয়ন্ত্রণ করে' },
    ],
  },
  query: {
    title: '২। কুয়েরি প্রসেসর (Query Processor)',
    en: 'Middle Layer · Command Translation & Execution',
    parts: [
      { name: 'DDL Interpreter', role: 'DDL কমান্ড অনুবাদ করে ডাটা ডিকশনারিতে সংরক্ষণ করে' },
      { name: 'DML Compiler', role: 'SQL কুয়েরিকে নিম্নস্তরের অপটিমাইজড নির্দেশে রূপান্তর করে' },
      { name: 'Query Evaluation Engine', role: 'কম্পাইল হওয়া নির্দেশ চালিয়ে কাঙ্ক্ষিত ফলাফল বের করে' },
    ],
  },
  storage: {
    title: '৩। স্টোরেজ ম্যানেজার (Storage Manager)',
    en: 'Lower Layer · Memory, Integrity & Transactions',
    parts: [
      { name: 'Authorization & Integrity Manager', role: 'ইউজার পারমিশন ও ডাটার শর্ত যাচাই করে' },
      { name: 'Transaction Manager', role: 'ক্র্যাশ হলেও ট্রানজেকশন অটোমিক ও নিরাপদ রাখে' },
      { name: 'File Manager & Buffer Manager', role: 'ডিস্ক স্পেস বরাদ্দ ও RAM ক্যাশিং পরিচালনা করে' },
    ],
  },
  disk: {
    title: '৪। ডিস্ক স্টোরেজ (Disk Storage)',
    en: 'Bottom Layer · Persistent Files',
    parts: [
      { name: 'Data Files', role: 'ডাটাবেসের মূল টেবিল ও রেকর্ড সংরক্ষণ করে' },
      { name: 'Data Dictionary', role: 'স্কিমা ও মেটাডাটা (Data about data) জমা রাখে' },
      { name: 'Indices & Statistical Data', role: 'দ্রুত খোঁজার জন্য ইনডেক্স ও পরিসংখ্যান সংরক্ষণ করে' },
    ],
  },
};

export function DbmsLanguageArchLab() {
  const [selected, setSelected] = useState<TComponentBlock>('query');
  const active = BLOCKS[selected];

  return (
    <div className="figure-frame rounded-xl border border-border bg-card p-4 sm:p-7 space-y-5">
      <div>
        <p className="text-[15px] font-bold text-accent">চিত্র ২ · DBMS ওভারঅল সিস্টেম স্ট্রাকচার ল্যাব</p>
        <h4 className="text-xl sm:text-2xl font-bold mt-0.5">
          ডাটাবেস ফাংশনাল কম্পোনেন্টস (Query Processor &amp; Storage Manager)
        </h4>
        <p className="text-base text-muted-foreground mt-0.5">
          বামের যেকোনো ধাপে ক্লিক করে দেখো ইউজারের কমান্ড থেকে হার্ডডিস্ক পর্যন্ত কীভাবে কাজ হয়।
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div
          className="lg:col-span-5 rounded-lg p-4 sm:p-5 flex flex-col justify-center gap-2.5"
          style={{ backgroundColor: 'var(--stage-bg)' }}
        >
          {(['users', 'query', 'storage', 'disk'] as TComponentBlock[]).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setSelected(k)}
              className={`w-full text-left rounded-lg border p-3.5 transition ${
                selected === k
                  ? 'border-[#f6c64f] bg-white/15 text-white ring-1 ring-[#f6c64f]'
                  : 'border-white/15 bg-white/5 text-[#f5efe2]/85 hover:bg-white/10'
              }`}
            >
              <p className="font-bold text-base">{BLOCKS[k].title}</p>
              <p className="font-mono text-[12px] text-[#9fb0e3] mt-0.5">{BLOCKS[k].en}</p>
            </button>
          ))}
        </div>

        <div className="lg:col-span-7 rounded-lg border border-border bg-background p-4 sm:p-5 space-y-4">
          <div className="border-b border-border pb-2.5">
            <h5 className="text-xl font-bold">{active.title}</h5>
            <p className="en-sub text-muted-foreground">{active.en}</p>
          </div>

          <div className="space-y-3">
            {active.parts.map((pt) => (
              <div key={pt.name} className="rounded-lg border border-border bg-card p-3.5">
                <p className="font-mono text-[15px] font-bold text-teal">{pt.name}</p>
                <p className="text-[16px] mt-0.5">{pt.role}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
