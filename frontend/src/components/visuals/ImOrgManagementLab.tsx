'use client';

import React, { useState } from 'react';

type TOrgType = 'line' | 'line-staff' | 'functional' | 'committee';
type TMgmtTab = '6m-posdcorb' | 'levels' | 'trio';

const ORG_INFO: Record<
  TOrgType,
  { shortLabel: string; name: string; subtitle: string; summary: string; bestFor: string }
> = {
  line: {
    shortLabel: 'সরলরৈখিক',
    name: 'সরলরৈখিক সংগঠন (Line)',
    subtitle: 'সোজা উপর-নিচ আদেশ প্রবাহ',
    summary:
      'সবচেয়ে প্রাচীন ও সরল কাঠামো—এখানে কেবল সরলরৈখিক নির্বাহী থাকেন এবং আদেশের ঐক্য কঠোরভাবে মানা হয়।',
    bestFor: 'ছোট ও মাঝারি প্রতিষ্ঠান',
  },
  'line-staff': {
    shortLabel: 'সরলরৈখিক ও উপদেষ্টা',
    name: 'সরলরৈখিক ও উপদেষ্টা (Line & Staff)',
    subtitle: 'নির্বাহী + বিশেষজ্ঞ উপদেষ্টা (ড্যাশড লাইন)',
    summary:
      'সরলরৈখিক নির্বাহীদের পাশাপাশি বিশেষজ্ঞ উপদেষ্টা থাকেন। উপদেষ্টারা পরামর্শ দেন এবং নির্বাহীরা তা বাস্তবায়ন করেন।',
    bestFor: 'বৃহদায়তন ও জটিল শিল্প প্রতিষ্ঠান',
  },
  functional: {
    shortLabel: 'কার্যভিত্তিক',
    name: 'কার্যভিত্তিক সংগঠন (Functional)',
    subtitle: 'F. W. Taylor প্রবর্তিত বিশেষায়িত কাঠামো',
    summary:
      'কাজকে ধরন অনুযায়ী আলাদা বিভাগে (উৎপাদন, হিসাব, HR) ভাগ করে বিশেষজ্ঞের হাতে দায়িত্ব দেওয়া হয়।',
    bestFor: 'বিশেষায়িত কারিগরি ও বৃহৎ উৎপাদন কেন্দ্র',
  },
  committee: {
    shortLabel: 'কমিটি',
    name: 'কমিটি সংগঠন (Committee)',
    subtitle: 'যৌথ সিদ্ধান্তের জন্য বিশেষ বোর্ড',
    summary:
      'গুরুত্বপূর্ণ নীতি বা সমস্যা সমাধানে একাধিক বিভাগীয় কর্মকর্তার সমন্বয়ে গঠিত বোর্ড মিলে যৌথ সিদ্ধান্ত নেয়।',
    bestFor: 'বৃহৎ প্রতিষ্ঠানের নীতি নির্ধারণ ও ক্রয় কমিটি',
  },
};

export function ImOrgManagementLab({ chapter }: { chapter: 1 | 2 }) {
  const [orgType, setOrgType] = useState<TOrgType>('line-staff');
  const [span, setSpan] = useState<number>(6);
  const [mgmtTab, setMgmtTab] = useState<TMgmtTab>('6m-posdcorb');
  const [activeLevel, setActiveLevel] = useState<'top' | 'middle' | 'lower'>('top');

  if (chapter === 1) {
    const info = ORG_INFO[orgType];
    return (
      <div className="figure-frame rounded-xl border border-border bg-card p-4 sm:p-7 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-[15px] font-bold text-accent">অধ্যায় ১ · ইন্টারেক্টিভ সংগঠন ল্যাব</p>
            <h4 className="text-xl sm:text-2xl font-bold mt-0.5">
              সংগঠন কাঠামো ও তত্ত্বাবধান পরিসর (Span of Control) এক্সপ্লোরার
            </h4>
            <p className="text-base text-muted-foreground mt-0.5">
              সংগঠনের ধরন বদলে দেখো কীভাবে কর্তৃত্ব ও উপদেষ্টা রেখা বদলায় এবং নিচে সুপারভাইজারের কর্মী সংখ্যা স্লাইড করে দেখো।
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(Object.keys(ORG_INFO) as TOrgType[]).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setOrgType(k)}
                className={`rounded border px-3 py-1.5 text-[13.5px] font-semibold transition ${
                  orgType === k
                    ? 'border-accent bg-accent text-white'
                    : 'border-border bg-background text-foreground hover:bg-surface-inset'
                }`}
              >
                {ORG_INFO[k].shortLabel}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div
            className="lg:col-span-7 rounded-lg p-4 sm:p-5 flex flex-col justify-between text-[#f5efe2] space-y-3"
            style={{ backgroundColor: 'var(--stage-bg)' }}
          >
            <svg viewBox="0 0 420 205" className="w-full h-52">
              <rect x="145" y="10" width="130" height="32" rx="6" fill="#f6c64f" />
              <text x="210" y="30" textAnchor="middle" fontSize="11.5" fill="#131a3a" fontWeight="800">
                General Manager
              </text>

              {orgType === 'line' && (
                <>
                  <line x1="210" y1="42" x2="115" y2="95" stroke="#2dd4bf" strokeWidth="2.5" className="signal-flow" />
                  <line x1="210" y1="42" x2="305" y2="95" stroke="#2dd4bf" strokeWidth="2.5" className="signal-flow" />
                  <rect x="55" y="95" width="120" height="32" rx="6" fill="#1f2659" stroke="#2dd4bf" strokeWidth="1.8" />
                  <text x="115" y="115" textAnchor="middle" fontSize="11" fill="#f5efe2" fontWeight="700">Production Mgr</text>
                  <rect x="245" y="95" width="120" height="32" rx="6" fill="#1f2659" stroke="#2dd4bf" strokeWidth="1.8" />
                  <text x="305" y="115" textAnchor="middle" fontSize="11" fill="#f5efe2" fontWeight="700">Sales Mgr</text>
                  <line x1="115" y1="127" x2="115" y2="156" stroke="#2dd4bf" strokeWidth="2" />
                  <line x1="305" y1="127" x2="305" y2="156" stroke="#2dd4bf" strokeWidth="2" />
                  <rect x="65" y="156" width="100" height="28" rx="5" fill="#0f766e" fillOpacity="0.4" stroke="#2dd4bf" />
                  <text x="115" y="174" textAnchor="middle" fontSize="10" fill="#f5efe2">Workers (Line)</text>
                  <rect x="255" y="156" width="100" height="28" rx="5" fill="#0f766e" fillOpacity="0.4" stroke="#2dd4bf" />
                  <text x="305" y="174" textAnchor="middle" fontSize="10" fill="#f5efe2">Staff (Sales)</text>
                </>
              )}

              {orgType === 'line-staff' && (
                <>
                  {/* Advisory dashed lines */}
                  <line x1="210" y1="56" x2="90" y2="56" stroke="#f6c64f" strokeWidth="2" strokeDasharray="5 4" />
                  <line x1="210" y1="56" x2="330" y2="56" stroke="#f6c64f" strokeWidth="2" strokeDasharray="5 4" />
                  <rect x="16" y="42" width="102" height="28" rx="5" fill="#b07806" fillOpacity="0.35" stroke="#f6c64f" strokeDasharray="4 3" />
                  <text x="67" y="60" textAnchor="middle" fontSize="10" fill="#f6c64f" fontWeight="700">Legal Advisor</text>
                  <rect x="302" y="42" width="102" height="28" rx="5" fill="#b07806" fillOpacity="0.35" stroke="#f6c64f" strokeDasharray="4 3" />
                  <text x="353" y="60" textAnchor="middle" fontSize="10" fill="#f6c64f" fontWeight="700">R&amp;D Specialist</text>

                  {/* Line solid paths */}
                  <line x1="210" y1="42" x2="210" y2="88" stroke="#2dd4bf" strokeWidth="2.5" className="signal-flow" />
                  <line x1="120" y1="88" x2="300" y2="88" stroke="#2dd4bf" strokeWidth="2" />
                  <line x1="120" y1="88" x2="120" y2="108" stroke="#2dd4bf" strokeWidth="2" />
                  <line x1="300" y1="88" x2="300" y2="108" stroke="#2dd4bf" strokeWidth="2" />
                  <rect x="60" y="108" width="120" height="32" rx="6" fill="#1f2659" stroke="#2dd4bf" strokeWidth="1.8" />
                  <text x="120" y="128" textAnchor="middle" fontSize="11" fill="#f5efe2" fontWeight="700">Factory Line Mgr</text>
                  <rect x="240" y="108" width="120" height="32" rx="6" fill="#1f2659" stroke="#2dd4bf" strokeWidth="1.8" />
                  <text x="300" y="128" textAnchor="middle" fontSize="11" fill="#f5efe2" fontWeight="700">Marketing Line Mgr</text>
                  <text x="210" y="180" textAnchor="middle" fontSize="10.5" fill="#f6c64f">
                    ড্যাশড লাইন = পরামর্শ (Staff) · সলিড লাইন = সরাসরি আদেশ (Line)
                  </text>
                </>
              )}

              {orgType === 'functional' && (
                <>
                  {['Quality', 'Speed', 'Maintenance', 'Route'].map((fn, idx) => {
                    const cx = 58 + idx * 101;
                    return (
                      <g key={fn}>
                        <line x1="210" y1="42" x2={cx} y2="82" stroke="#2dd4bf" strokeWidth="1.8" />
                        <rect x={cx - 44} y="82" width="88" height="30" rx="5" fill="#1f2659" stroke="#2dd4bf" />
                        <text x={cx} y="101" textAnchor="middle" fontSize="10" fill="#2dd4bf" fontWeight="700">
                          {fn} Boss
                        </text>
                        <line x1={cx} y1="112" x2="210" y2="152" stroke="#f6c64f" strokeWidth="1.5" strokeDasharray="4 3" />
                      </g>
                    );
                  })}
                  <rect x="130" y="152" width="160" height="32" rx="6" fill="#0f766e" fillOpacity="0.45" stroke="#f6c64f" strokeWidth="1.8" />
                  <text x="210" y="172" textAnchor="middle" fontSize="11" fill="#ffffff" fontWeight="700">
                    Worker (একাধিক বসের আদেশ)
                  </text>
                </>
              )}

              {orgType === 'committee' && (
                <>
                  <line x1="210" y1="42" x2="210" y2="70" stroke="#f6c64f" strokeWidth="2.5" />
                  <rect x="95" y="70" width="230" height="44" rx="10" fill="#0f766e" fillOpacity="0.35" stroke="#f6c64f" strokeWidth="2" />
                  <text x="210" y="96" textAnchor="middle" fontSize="12" fill="#f6c64f" fontWeight="800">
                    Executive / Purchase Committee
                  </text>
                  {['Production', 'Finance', 'HR'].map((m, idx) => {
                    const cx = 85 + idx * 125;
                    return (
                      <g key={m}>
                        <line x1="210" y1="114" x2={cx} y2="148" stroke="#2dd4bf" strokeWidth="1.8" />
                        <rect x={cx - 46} y="148" width="92" height="30" rx="5" fill="#1f2659" stroke="#2dd4bf" />
                        <text x={cx} y="167" textAnchor="middle" fontSize="10.5" fill="#f5efe2" fontWeight="700">{m}</text>
                      </g>
                    );
                  })}
                </>
              )}
            </svg>

            {/* Span of control slider */}
            <div className="rounded-md bg-black/25 p-3 space-y-2 text-[13.5px]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span>
                  তত্ত্বাবধান পরিসর (Span of Control):{' '}
                  <strong className="text-[#f6c64f]">{span} জন কর্মী</strong>
                </span>
                <span
                  className={`rounded px-2 py-0.5 text-[12px] font-bold ${
                    span <= 6
                      ? 'bg-[#2dd4bf] text-[#131a3a]'
                      : span <= 9
                        ? 'bg-[#f6c64f] text-[#131a3a]'
                        : 'bg-[#fca5a5] text-[#450a0a]'
                  }`}
                >
                  {span <= 6 ? 'সঙ্কীর্ণ ও নিবিড় তদারকি' : span <= 9 ? 'ভারসাম্যপূর্ণ পরিসর' : 'প্রশস্ত (চাপ বেশি)'}
                </span>
              </div>
              <input
                type="range"
                min={3}
                max={12}
                value={span}
                onChange={(e) => setSpan(Number(e.target.value))}
                className="w-full accent-[#2dd4bf] cursor-pointer"
                aria-label="তত্ত্বাবধান পরিসর স্লাইডার"
              />
            </div>
          </div>

          <div className="lg:col-span-5 rounded-lg border border-border bg-background p-4 sm:p-5 space-y-3 text-[15px]">
            <p className="text-[13.5px] font-bold text-teal">{info.subtitle}</p>
            <h5 className="text-lg font-bold">{info.name}</h5>
            <p className="text-foreground/90 leading-relaxed">{info.summary}</p>
            <div className="rounded-md bg-surface-inset p-3 text-[14px]">
              <strong>উপযুক্ত ক্ষেত্র:</strong> {info.bestFor}
            </div>
            <div className="rounded-md border border-border p-3 text-[14px]">
              <strong>কাম্য পরিসর নোট:</strong> কাজ জটিল হলে পরিসর ছোট (৩–৬ জন) এবং সহজ রুটিন কাজে পরিসর বড় (৮–১২ জন) রাখা হয়।
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Chapter 2: 6M + POSDCORB + Levels
  const levelInfo =
    activeLevel === 'top'
      ? {
          title: 'উচ্চ স্তর (Top Level)',
          people: 'চেয়ারম্যান, বোর্ড অব ডাইরেক্টরস, MD, GM',
          work: 'লক্ষ্য নির্ধারণ, দীর্ঘমেয়াদি নীতি ও বাজেট অনুমোদন (চিন্তামূলক কাজ বেশি)',
        }
      : activeLevel === 'middle'
        ? {
            title: 'মধ্য স্তর (Middle Level)',
            people: 'উৎপাদন, বিক্রয়, HR ও হিসাব ব্যবস্থাপক',
            work: 'নীতি ব্যাখ্যা, বিভাগীয় পরিকল্পনা ও উচ্চ-নিম্ন স্তরের মধ্যে সেতুবন্ধন',
          }
        : {
            title: 'নিম্ন স্তর (Lower / Supervisory Level)',
            people: 'ফোরম্যান, সুপারভাইজার ও সেকশন ইনচার্জ',
            work: 'মাঠে কর্মীদের দৈনন্দিন কাজ তদারকি ও শৃঙ্খলা রক্ষা (বাস্তবায়ন বেশি)',
          };

  return (
    <div className="figure-frame rounded-xl border border-border bg-card p-4 sm:p-7 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[15px] font-bold text-accent">অধ্যায় ২ · ইন্টারেক্টিভ ব্যবস্থাপনা ল্যাব</p>
          <h4 className="text-xl sm:text-2xl font-bold mt-0.5">
            6M → POSDCORB প্রক্রিয়া ও ব্যবস্থাপনার ৩ স্তর
          </h4>
          <p className="text-base text-muted-foreground mt-0.5">
            ব্যবস্থাপনার ৬টি উপাদান, লুথার গুলিকের POSDCORB এবং ৩ স্তরের পিরামিড ক্লিক করে দেখো।
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[
            { id: '6m-posdcorb', label: '6M ও POSDCORB' },
            { id: 'levels', label: 'ব্যবস্থাপনার ৩ স্তর' },
            { id: 'trio', label: 'প্রশাসন · ব্যবস্থাপনা · সংগঠন' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setMgmtTab(t.id as TMgmtTab)}
              className={`rounded border px-3 py-1.5 text-[13.5px] font-semibold transition ${
                mgmtTab === t.id
                  ? 'border-accent bg-accent text-white'
                  : 'border-border bg-background text-foreground hover:bg-surface-inset'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {mgmtTab === '6m-posdcorb' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-lg border border-border bg-background p-4 space-y-2.5">
            <p className="font-bold text-teal text-[15px]">উপকরণসমূহ: ব্যবস্থাপনার 6M</p>
            <div className="grid grid-cols-2 gap-2 text-[14px]">
              {[
                ['Men', 'মানুষ (সক্রিয়)'],
                ['Machines', 'যন্ত্রপাতি'],
                ['Materials', 'কাঁচামাল'],
                ['Money', 'মূলধন'],
                ['Methods', 'পদ্ধতি'],
                ['Market', 'বাজার'],
              ].map(([m, label]) => (
                <div key={m} className="rounded bg-surface-inset px-3 py-2">
                  <strong className="text-foreground">{m}</strong>
                  <span className="block text-[13px] text-muted-foreground">{label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-border bg-background p-4 space-y-2.5">
            <p className="font-bold text-accent text-[15px]">কার্যাবলি: POSDCORB সূত্র</p>
            <div className="grid grid-cols-2 gap-2 text-[14px]">
              {[
                ['P', 'Planning (পরিকল্পনা)'],
                ['O', 'Organizing (সংগঠন)'],
                ['S', 'Staffing (কর্মীসংস্থান)'],
                ['D', 'Directing (নির্দেশনা)'],
                ['Co', 'Coordinating (সমন্বয়)'],
                ['R / B', 'Reporting & Budgeting'],
              ].map(([k, v]) => (
                <div key={k} className="rounded border border-border bg-card px-3 py-2">
                  <strong className="font-mono text-accent">{k}:</strong>{' '}
                  <span className="text-[13.5px]">{v}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {mgmtTab === 'levels' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-6 flex flex-col items-center gap-2">
            {[
              { id: 'top' as const, w: 'w-44', label: 'উচ্চ স্তর (Top)', bg: 'bg-[#1f2659] text-white' },
              { id: 'middle' as const, w: 'w-64', label: 'মধ্য স্তর (Middle)', bg: 'bg-teal text-white' },
              { id: 'lower' as const, w: 'w-80 max-w-full', label: 'নিম্ন স্তর (Lower)', bg: 'bg-ochre text-white' },
            ].map((tier) => (
              <button
                key={tier.id}
                type="button"
                onClick={() => setActiveLevel(tier.id)}
                className={`${tier.w} ${tier.bg} rounded-lg py-3 px-4 font-bold text-center transition ${
                  activeLevel === tier.id ? 'ring-4 ring-accent/35 scale-[1.02]' : 'opacity-80 hover:opacity-100'
                }`}
              >
                {tier.label}
              </button>
            ))}
          </div>

          <div className="lg:col-span-6 rounded-lg border border-border bg-background p-4 sm:p-5 space-y-2 text-[15px]">
            <h5 className="text-lg font-bold text-foreground">{levelInfo.title}</h5>
            <p><strong className="text-teal">কারা থাকেন:</strong> {levelInfo.people}</p>
            <p><strong className="text-accent">মূল কাজ:</strong> {levelInfo.work}</p>
          </div>
        </div>
      )}

      {mgmtTab === 'trio' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-[15px]">
          <div className="rounded-lg border border-border bg-background p-4 space-y-1.5">
            <p className="font-bold text-accent">১। প্রশাসন (Administration)</p>
            <p className="text-[13.5px] font-semibold text-muted-foreground">উপমা: মস্তিষ্ক</p>
            <p>লক্ষ্য, নীতি ও মূল সিদ্ধান্ত প্রণয়নকারী শীর্ষ কর্তৃপক্ষ।</p>
          </div>
          <div className="rounded-lg border border-border bg-background p-4 space-y-1.5">
            <p className="font-bold text-teal">২। ব্যবস্থাপনা (Management)</p>
            <p className="text-[13.5px] font-semibold text-muted-foreground">উপমা: চোখ ও হাত / চালিকা শক্তি</p>
            <p>প্রশাসনের নির্ধারিত নীতিকে কর্মীদের দিয়ে বাস্তবায়ন করায়।</p>
          </div>
          <div className="rounded-lg border border-border bg-background p-4 space-y-1.5">
            <p className="font-bold text-ochre">৩। সংগঠন (Organization)</p>
            <p className="text-[13.5px] font-semibold text-muted-foreground">উপমা: সম্পূর্ণ দেহ কাঠামো</p>
            <p>কাজ, পদ ও দায়িত্ব ভাগ করে কাজের ভিত্তি তৈরি করে দেয়।</p>
          </div>
        </div>
      )}
    </div>
  );
}
