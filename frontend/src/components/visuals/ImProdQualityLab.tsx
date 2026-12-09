'use client';

import React, { useState } from 'react';

type TProdP = 'product' | 'price' | 'place' | 'promotion';
type TQualityMode = 'qc' | 'tqm';
type TLeanTool = 'lean' | 'kaizen' | 'jit' | 'kanban';

const P_DETAILS: Record<TProdP, { title: string; bangla: string; items: string }> = {
  product: {
    title: 'Product (পণ্য)',
    bangla: 'গুণগত মান, ডিজাইন ও প্যাকেজিং',
    items: 'ক্রেতার চাহিদা অনুযায়ী সঠিক মান, বৈশিষ্ট্য, ব্র্যান্ড নাম ও আকর্ষণীয় প্যাকেজিং নির্ধারণ।',
  },
  price: {
    title: 'Price (মূল্য)',
    bangla: 'ন্যায্য ও প্রতিযোগিতামূলক দাম',
    items: 'উৎপাদন ব্যয়, বাজারের চাহিদা, ছাড় ও পরিশোধের শর্ত মিলিয়ে সঠিক মূল্য নির্ধারণ।',
  },
  place: {
    title: 'Place (স্থান / বণ্টন)',
    bangla: 'সঠিক সময়ে ক্রেতার হাতে পৌঁছানো',
    items: 'গুদাম, পরিবহন, পাইকারি ও খুচরা বিক্রয়কেন্দ্রের মাধ্যমে সহজলভ্যতা নিশ্চিত করা।',
  },
  promotion: {
    title: 'Promotion (প্রসার)',
    bangla: 'বিজ্ঞাপন ও বিক্রয় প্রসার',
    items: 'বিজ্ঞাপন, ব্যক্তিগত বিক্রয়, ছাড় ও জনসংযোগের মাধ্যমে ক্রেতাকে আকৃষ্ট করা।',
  },
};

const LEAN_TOOLS: Record<TLeanTool, { title: string; rule: string; detail: string }> = {
  lean: {
    title: 'লিন ম্যানুফ্যাকচারিং (Lean)',
    rule: '৭ অপচয় (TIMWOOD) দূর করা',
    detail: 'অতিরিক্ত উৎপাদন, অপেক্ষা, পরিবহন, মজুদ, অযথা গতি, অতিরিক্ত প্রক্রিয়া ও ত্রুটি বাদ দিয়ে মূল্য সৃষ্টি।',
  },
  kaizen: {
    title: 'কাইজেন (Kaizen)',
    rule: 'প্রতিদিন ক্ষুদ্র ধারাবাহিক উন্নতি',
    detail: 'সব কর্মীর অংশগ্রহণে প্রতিদিন কর্মস্থল ও পদ্ধতি একটু একটু করে উন্নত করার জাপানি দর্শন।',
  },
  jit: {
    title: 'জাস্ট-ইন-টাইম (JIT)',
    rule: 'শূন্য মজুদ, ঠিক সময়ে সরবরাহ',
    detail: 'গুদামে মাল জমিয়ে না রেখে ঠিক উৎপাদনের মুহূর্তেই কাঁচামাল এনে খরচ কমানো।',
  },
  kanban: {
    title: 'কানবান (Kanban)',
    rule: 'ভিজ্যুয়াল কার্ড সংকেত',
    detail: 'ওয়ার্কস্টেশনে কার্ড বা বোর্ড দেখে কখন কত কাঁচামাল লাগবে তা জানিয়ে দেওয়া।',
  },
};

export function ImProdQualityLab({ chapter }: { chapter: 3 | 4 }) {
  const [activeP, setActiveP] = useState<TProdP>('product');
  const [qMode, setQMode] = useState<TQualityMode>('tqm');
  const [outputUnits, setOutputUnits] = useState<number>(480);
  const [inputCost, setInputCost] = useState<number>(240);
  const [leanTool, setLeanTool] = useState<TLeanTool>('lean');

  if (chapter === 3) {
    const pData = P_DETAILS[activeP];
    return (
      <div className="figure-frame rounded-xl border border-border bg-card p-4 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-[15px] font-bold text-accent">অধ্যায় ৩ · ইন্টারেক্টিভ উৎপাদন ও মান ল্যাব</p>
            <h4 className="text-xl sm:text-2xl font-bold mt-0.5">
              QC বনাম TQM তুলনা ও বিপণন মিশ্রণের 4P এক্সপ্লোরার
            </h4>
            <p className="text-base text-muted-foreground mt-0.5">
              মান ব্যবস্থাপনা মোড (QC/TQM) এবং 4P-এর যেকোনো উপাদান ক্লিক করে উৎপাদন থেকে বাজার প্রবাহ দেখো।
            </p>
          </div>
          <div className="inline-flex rounded-lg border border-border bg-background p-0.5 text-[13.5px]">
            <button
              type="button"
              onClick={() => setQMode('qc')}
              className={`rounded-md px-3 py-1 font-semibold transition ${
                qMode === 'qc' ? 'bg-ochre text-white' : 'text-foreground hover:bg-surface-inset'
              }`}
            >
              QC (মান নিয়ন্ত্রণ)
            </button>
            <button
              type="button"
              onClick={() => setQMode('tqm')}
              className={`rounded-md px-3 py-1 font-semibold transition ${
                qMode === 'tqm' ? 'bg-teal text-white' : 'text-foreground hover:bg-surface-inset'
              }`}
            >
              TQM (মোট মান ব্যবস্থাপনা)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div
            className="lg:col-span-6 rounded-lg p-4 sm:p-5 flex flex-col justify-between text-[#f5efe2] space-y-3"
            style={{ backgroundColor: 'var(--stage-bg)' }}
          >
            <p className="font-mono text-[13.5px] text-[#f6c64f] font-bold">
              {qMode === 'qc'
                ? 'QC: তৈরি শেষে ত্রুটি খুঁজে বাদ দেওয়া (Inspection)'
                : 'TQM: প্রতিটি ধাপে সবার অংশগ্রহণে ত্রুটিহীন উৎপাদন'}
            </p>
            <svg viewBox="0 0 380 120" className="w-full h-32">
              {['কাঁচামাল', 'প্রক্রিয়াকরণ', 'চূড়ান্ত পণ্য', 'ভোক্তা'].map((st, idx) => {
                const x = 14 + idx * 92;
                const highlight = qMode === 'tqm' || idx === 2;
                return (
                  <g key={st}>
                    <rect
                      x={x}
                      y="36"
                      width="78"
                      height="42"
                      rx="6"
                      fill={highlight ? '#0f766e' : '#1f2659'}
                      stroke={highlight ? '#2dd4bf' : '#64748b'}
                      strokeWidth="1.8"
                    />
                    <text x={x + 39} y="61" textAnchor="middle" fontSize="11" fill="#f5efe2" fontWeight="700">
                      {st}
                    </text>
                    {idx < 3 && (
                      <line x1={x + 78} y1="57" x2={x + 92} y2="57" stroke="#f6c64f" strokeWidth="2.2" />
                    )}
                  </g>
                );
              })}
              <text x="190" y="104" textAnchor="middle" fontSize="10.5" fill={qMode === 'tqm' ? '#2dd4bf' : '#f6c64f'}>
                {qMode === 'tqm'
                  ? 'সবগুলো ধাপেই TQM মানোন্নয়ন (Kaizen + Customer Focus) সক্রিয়'
                  : 'শুধুমাত্র চূড়ান্ত পণ্যের ধাপে QC পরিদর্শন করা হয়'}
              </text>
            </svg>
          </div>

          <div className="lg:col-span-6 rounded-lg border border-border bg-background p-4 sm:p-5 space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {(Object.keys(P_DETAILS) as TProdP[]).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setActiveP(p)}
                  className={`rounded border px-3 py-1 text-[13.5px] font-bold transition ${
                    activeP === p
                      ? 'border-accent bg-accent text-white'
                      : 'border-border bg-card hover:bg-surface-inset'
                  }`}
                >
                  {P_DETAILS[p].title}
                </button>
              ))}
            </div>
            <div className="rounded-md bg-surface-inset p-3.5 space-y-1 text-[15px]">
              <p className="font-bold text-foreground">
                {pData.title} — <span className="text-teal">{pData.bangla}</span>
              </p>
              <p className="text-foreground/90">{pData.items}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Chapter 4: Productivity Calculator + Lean/Kaizen/JIT/Kanban
  const ratio = inputCost > 0 ? (outputUnits / inputCost).toFixed(2) : '0.00';
  const lt = LEAN_TOOLS[leanTool];

  return (
    <div className="figure-frame rounded-xl border border-border bg-card p-4 sm:p-7 space-y-5">
      <div>
        <p className="text-[15px] font-bold text-accent">অধ্যায় ৪ · ইন্টারেক্টিভ উৎপাদনশীলতা ল্যাব</p>
        <h4 className="text-xl sm:text-2xl font-bold mt-0.5">
          লাইভ Productivity ক্যালকুলেটর ও লিন/কাইজেন/JIT এক্সপ্লোরার
        </h4>
        <p className="text-base text-muted-foreground mt-0.5">
          Output ও Input পরিবর্তন করে দেখো কীভাবে উৎপাদনশীলতা (Output ÷ Input) বাড়ে বা কমে।
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div
          className="lg:col-span-6 rounded-lg p-4 sm:p-5 flex flex-col justify-between text-[#f5efe2] space-y-3"
          style={{ backgroundColor: 'var(--stage-bg)' }}
        >
          <div className="flex items-center justify-between">
            <span className="text-[14px] text-[#f5efe2]/85">সূত্র: Output ÷ Input</span>
            <span className="font-mono text-2xl font-extrabold text-[#2dd4bf]">{ratio}x</span>
          </div>

          <div className="space-y-2.5 text-[14px]">
            <div>
              <div className="flex justify-between">
                <span>মোট উৎপাদন (Output):</span>
                <strong className="font-mono text-[#f6c64f]">{outputUnits} একক</strong>
              </div>
              <input
                type="range"
                min={100}
                max={800}
                step={20}
                value={outputUnits}
                onChange={(e) => setOutputUnits(Number(e.target.value))}
                className="w-full accent-[#2dd4bf] cursor-pointer"
                aria-label="Output পরিমাণ"
              />
            </div>

            <div>
              <div className="flex justify-between">
                <span>ব্যবহৃত উপকরণ (Input):</span>
                <strong className="font-mono text-[#f6c64f]">{inputCost} একক</strong>
              </div>
              <input
                type="range"
                min={100}
                max={500}
                step={20}
                value={inputCost}
                onChange={(e) => setInputCost(Number(e.target.value))}
                className="w-full accent-[#f6c64f] cursor-pointer"
                aria-label="Input পরিমাণ"
              />
            </div>
          </div>

          <p className="text-[13.5px] rounded bg-black/25 px-3 py-2">
            {Number(ratio) >= 2
              ? '✓ চমৎকার দক্ষতা! কম ইনপুটে দ্বিগুণ বা বেশি আউটপুট পাওয়া যাচ্ছে।'
              : Number(ratio) >= 1.2
                ? 'মাঝারি উৎপাদনশীলতা — ৭টি অপচয় (TIMWOOD) কমালে আরও বাড়বে।'
                : 'সতর্কতা: উৎপাদনশীলতা কম — অপচয় দূর ও যন্ত্রপাতি আধুনিকায়ন প্রয়োজন।'}
          </p>
        </div>

        <div className="lg:col-span-6 rounded-lg border border-border bg-background p-4 sm:p-5 space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {(Object.keys(LEAN_TOOLS) as TLeanTool[]).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setLeanTool(k)}
                className={`rounded border px-3 py-1 text-[13.5px] font-bold transition ${
                  leanTool === k
                    ? 'border-teal bg-teal text-white'
                    : 'border-border bg-card hover:bg-surface-inset'
                }`}
              >
                {k.toUpperCase()}
              </button>
            ))}
          </div>
          <div className="rounded-md bg-surface-inset p-3.5 space-y-1 text-[15px]">
            <h5 className="font-bold text-foreground">{lt.title}</h5>
            <p className="text-[13.5px] font-bold text-accent">{lt.rule}</p>
            <p className="text-foreground/90">{lt.detail}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
