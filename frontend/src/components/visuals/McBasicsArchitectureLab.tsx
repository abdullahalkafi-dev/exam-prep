'use client';

import React, { useState } from 'react';

type TBasicsTab = 'up-vs-uc' | 'arch' | 'classify';
type TProcessorMode = 'up' | 'uc';
type TArchType = 'harvard' | 'von';
type TClassBasis = 'bit' | 'memory' | 'isa' | 'arch';

const CLASS_DATA: Record<
  TClassBasis,
  {
    title: string;
    subtitle: string;
    items: { name: string; detail: string; example: string }[];
  }
> = {
  bit: {
    title: '১। প্রসেসিং ওয়ার্ডের আকার (Bit Width) অনুযায়ী',
    subtitle: 'ALU এক নির্দেশনায় কত বিট ডাটা প্রক্রিয়া করতে পারে তার ওপর ভিত্তি করে শ্রেণিবিন্যাস।',
    items: [
      { name: '৪-বিট MCU', detail: 'সবচেয়ে ছোট ওয়ার্ড সাইজ ও সস্তা', example: 'ক্যালকুলেটর, খেলনা' },
      { name: '৮-বিট MCU', detail: 'এক নির্দেশে ১ বাইট (৮ বিট) কাজ', example: 'Intel 8051, PIC16F877A, ATmega328P' },
      { name: '১৬-বিট MCU', detail: 'বেশি নির্ভুল গণনা ও গতি', example: 'PIC24F, TI MSP430' },
      { name: '৩২-বিট MCU', detail: 'উচ্চ গতি ও জটিল অ্যালগরিদম', example: 'ARM Cortex-M (STM32), PIC32, ESP32' },
    ],
  },
  memory: {
    title: '২। মেমরি ডিভাইস (Memory Placement) অনুযায়ী',
    subtitle: 'প্রোগ্রাম ও ডাটা মেমরি চিপের ভেতরে নাকি বাইরে সংযুক্ত—তার ওপর ভিত্তি করে।',
    items: [
      {
        name: 'Embedded Memory',
        detail: 'RAM, ROM ও ফ্ল্যাশ সব চিপের ভেতরেই বিল্ট-ইন থাকে',
        example: 'PIC16F877A, 8051 (Internal ROM)',
      },
      {
        name: 'External Memory',
        detail: 'অতিরিক্ত প্রোগ্রাম বা ডাটার জন্য বাইরে থেকে মেমরি আইসি যুক্ত হয়',
        example: 'Intel 8031 (ROM বাইরে থাকে)',
      },
    ],
  },
  isa: {
    title: '৩। ইনস্ট্রাকশন সেট (Instruction Set) অনুযায়ী',
    subtitle: 'কমান্ডের জটিলতা ও এক্সিকিউশন সাইকেল অনুযায়ী দুই ধরন।',
    items: [
      {
        name: 'CISC (Complex Instruction Set)',
        detail: 'অনেক জটিল ইনস্ট্রাকশন; একটি কমান্ডে একাধিক কাজ করে',
        example: 'Intel x86, ক্লাসিক 8051-ধাঁচ',
      },
      {
        name: 'RISC (Reduced Instruction Set)',
        detail: 'কম ও সহজ ইনস্ট্রাকশন; সাধারণত ১ ক্লক সাইকেলে নির্বাহ হয়',
        example: 'PIC (৩৫টি), AVR, ARM Cortex-M',
      },
    ],
  },
  arch: {
    title: '৪। মেমরি গঠন (Memory Architecture) অনুযায়ী',
    subtitle: 'প্রোগ্রাম ও ডাটা মেমরি একই বাস নাকি আলাদা বাস ব্যবহার করে।',
    items: [
      {
        name: 'Von-Neumann (Princeton)',
        detail: 'প্রোগ্রাম ও ডাটা একই মেমরি ও একই বাস শেয়ার করে (তুলনামূলক ধীর)',
        example: 'সাধারণ ডেস্কটপ প্রসেসর, 68HC11',
      },
      {
        name: 'Harvard Architecture',
        detail: 'প্রোগ্রাম ও ডাটা মেমরি ও বাস সম্পূর্ণ আলাদা—একসাথে উভয়টি অ্যাক্সেস সম্ভব',
        example: 'PIC, AVR (ATmega), আধুনিক DSP/MCU',
      },
    ],
  },
};

export function McBasicsArchitectureLab() {
  const [tab, setTab] = useState<TBasicsTab>('up-vs-uc');
  const [procMode, setProcMode] = useState<TProcessorMode>('uc');
  const [archType, setArchType] = useState<TArchType>('harvard');
  const [classBasis, setClassBasis] = useState<TClassBasis>('bit');

  const cls = CLASS_DATA[classBasis];

  return (
    <div className="figure-frame rounded-xl border border-border bg-card p-4 sm:p-7 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[15px] font-bold text-accent">অধ্যায় ১ · ইন্টারেক্টিভ আর্কিটেকচার ল্যাব</p>
          <h4 className="text-xl sm:text-2xl font-bold mt-0.5">
            মাইক্রোপ্রসেসর বনাম মাইক্রোকন্ট্রোলার ও আর্কিটেকচার এক্সপ্লোরার
          </h4>
          <p className="text-base text-muted-foreground mt-0.5">
            ট্যাব ও মোড বদলে একক চিপের গঠন, হার্ভার্ড বনাম ভন-নিউম্যান বাস প্রবাহ এবং ৪ ভিত্তির শ্রেণিবিন্যাস দেখো।
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'up-vs-uc', label: 'μP বনাম μC' },
            { id: 'arch', label: 'Harvard বনাম Von-Neumann' },
            { id: 'classify', label: 'শ্রেণিবিভাগ (৪ ভিত্তি)' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id as TBasicsTab)}
              className={`rounded border px-3 py-1.5 text-[14px] font-semibold transition ${
                tab === item.id
                  ? 'border-accent bg-accent text-white'
                  : 'border-border bg-background text-foreground hover:bg-surface-inset'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab 1: Microprocessor vs Microcontroller */}
      {tab === 'up-vs-uc' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div
            className="lg:col-span-7 rounded-lg p-4 sm:p-5 flex flex-col justify-between text-[#f5efe2]"
            style={{ backgroundColor: 'var(--stage-bg)' }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span className="font-mono text-[#f6c64f] font-bold text-[14px]">
                {procMode === 'uc' ? 'Single-Chip Microcontroller' : 'Multi-Chip Microprocessor System'}
              </span>
              <div className="inline-flex rounded-lg border border-white/25 bg-black/25 p-0.5 text-[13px]">
                <button
                  type="button"
                  onClick={() => setProcMode('up')}
                  className={`rounded-md px-3 py-1 transition ${
                    procMode === 'up'
                      ? 'bg-[#f6c64f] text-[#1f2659] font-bold'
                      : 'text-[#f5efe2]/80 hover:bg-white/10'
                  }`}
                >
                  Microprocessor (μP)
                </button>
                <button
                  type="button"
                  onClick={() => setProcMode('uc')}
                  className={`rounded-md px-3 py-1 transition ${
                    procMode === 'uc'
                      ? 'bg-[#2dd4bf] text-[#131a3a] font-bold'
                      : 'text-[#f5efe2]/80 hover:bg-white/10'
                  }`}
                >
                  Microcontroller (μC)
                </button>
              </div>
            </div>

            <svg viewBox="0 0 420 225" className="w-full h-56">
              {procMode === 'up' ? (
                <>
                  {/* External Bus */}
                  <line x1="80" y1="62" x2="340" y2="62" stroke="#9fb0e3" strokeWidth="3" className="signal-flow" />
                  <line x1="80" y1="168" x2="340" y2="168" stroke="#f6c64f" strokeWidth="2.5" className="signal-flow" />
                  <line x1="210" y1="62" x2="210" y2="168" stroke="#9fb0e3" strokeWidth="2.5" />

                  {/* CPU Box */}
                  <rect x="145" y="88" width="130" height="52" rx="8" fill="#1f2659" stroke="#f6c64f" strokeWidth="2.5" />
                  <text x="210" y="112" textAnchor="middle" fontSize="13" fill="#f6c64f" fontWeight="800">
                    CPU (Microprocessor)
                  </text>
                  <text x="210" y="128" textAnchor="middle" fontSize="9.5" fill="#f5efe2">
                    শুধু প্রসেসিং কোর (যেমন 8086)
                  </text>

                  {/* External Chips */}
                  {[
                    { x: 40, y: 20, label: 'External RAM' },
                    { x: 280, y: 20, label: 'External ROM' },
                    { x: 40, y: 152, label: 'External I/O' },
                    { x: 280, y: 152, label: 'External Timer' },
                  ].map((chip) => (
                    <g key={chip.label}>
                      <rect
                        x={chip.x}
                        y={chip.y}
                        width="100"
                        height="34"
                        rx="6"
                        fill="#0f766e"
                        fillOpacity="0.28"
                        stroke="#2dd4bf"
                        strokeWidth="1.5"
                      />
                      <text x={chip.x + 50} y={chip.y + 21} textAnchor="middle" fontSize="10.5" fill="#2dd4bf" fontWeight="700">
                        {chip.label}
                      </text>
                    </g>
                  ))}

                  <text x="210" y="210" textAnchor="middle" fontSize="11" fill="#f6c64f">
                    বোর্ডের ওপর আলাদা আলাদা চিপ বাস দিয়ে যুক্ত — আকার বড় ও দাম বেশি
                  </text>
                </>
              ) : (
                <>
                  {/* Outer Single IC Package */}
                  <rect
                    x="48"
                    y="16"
                    width="324"
                    height="172"
                    rx="14"
                    fill="#0f766e"
                    fillOpacity="0.16"
                    stroke="#2dd4bf"
                    strokeWidth="2.5"
                  />
                  <text x="210" y="36" textAnchor="middle" fontSize="11.5" fill="#2dd4bf" fontWeight="800">
                    SINGLE VLSI CHIP (যেমন PIC16F877A / 8051)
                  </text>

                  {/* Internal Bus */}
                  <line x1="78" y1="104" x2="342" y2="104" stroke="#f6c64f" strokeWidth="2.5" className="signal-flow" />

                  <rect x="160" y="50" width="100" height="42" rx="7" fill="#f6c64f" />
                  <text x="210" y="75" textAnchor="middle" fontSize="12.5" fill="#131a3a" fontWeight="800">
                    CPU Core
                  </text>

                  {[
                    { x: 64, y: 50, title: 'ROM / Flash', sub: 'প্রোগ্রাম' },
                    { x: 276, y: 50, title: 'RAM', sub: 'চলতি ডাটা' },
                    { x: 64, y: 122, title: 'I/O & Serial', sub: 'পোর্ট' },
                    { x: 162, y: 122, title: 'Timer/Count', sub: 'সময় ও পালস' },
                    { x: 260, y: 122, title: 'ADC / INT', sub: 'সেন্সর ও ISR' },
                  ].map((b) => (
                    <g key={b.title}>
                      <rect x={b.x} y={b.y} width="92" height="44" rx="6" fill="#1f2659" stroke="#2dd4bf" strokeWidth="1.4" />
                      <text x={b.x + 46} y={b.y + 19} textAnchor="middle" fontSize="10.5" fill="#f5efe2" fontWeight="700">
                        {b.title}
                      </text>
                      <text x={b.x + 46} y={b.y + 34} textAnchor="middle" fontSize="9" fill="#9fb0e3">
                        {b.sub}
                      </text>
                    </g>
                  ))}

                  <text x="210" y="210" textAnchor="middle" fontSize="11" fill="#2dd4bf">
                    সব উপাদান একই চিপে বিল্ট-ইন — সস্তা, হালকা ও কম বিদ্যুৎ খরচ
                  </text>
                </>
              )}
            </svg>
          </div>

          <div className="lg:col-span-5 rounded-lg border border-border bg-background p-4 sm:p-5 space-y-3 text-[15px]">
            <h5 className="text-lg font-bold text-foreground">
              {procMode === 'uc' ? 'মাইক্রোকন্ট্রোলার (Embedded Controller)' : 'মাইক্রোপ্রসেসর (General Purpose)'}
            </h5>
            <dl className="space-y-2.5">
              <div>
                <dt className="text-[13px] font-bold text-muted-foreground">গঠন ধরন</dt>
                <dd>{procMode === 'uc' ? 'সিঙ্গেল চিপ মাইক্রোকম্পিউটার' : 'মাল্টিচিপ কম্পিউটারের মূল প্রসেসর'}</dd>
              </div>
              <div>
                <dt className="text-[13px] font-bold text-muted-foreground">RAM, ROM, I/O ও Timer</dt>
                <dd>
                  {procMode === 'uc'
                    ? 'সবগুলো চিপের ভেতরে বিল্ট-ইন থাকে; বাড়তি আইসি লাগে না'
                    : 'বাইরে থেকে আলাদাভাবে সার্কিট বোর্ডে যুক্ত করতে হয়'}
                </dd>
              </div>
              <div>
                <dt className="text-[13px] font-bold text-muted-foreground">আপগ্রেড সুবিধা</dt>
                <dd>{procMode === 'uc' ? 'মেমরি/পেরিফেরাল আপগ্রেড করা সম্ভব নয়' : 'RAM বা মেমরি সহজেই আপগ্রেড করা যায়'}</dd>
              </div>
              <div>
                <dt className="text-[13px] font-bold text-muted-foreground">খরচ ও উদাহরণ</dt>
                <dd>
                  {procMode === 'uc'
                    ? 'দাম সস্তা ও হালকা — TV Remote, Intel 8751, PIC16F877A'
                    : 'দাম বেশি ও ভারী — 8085, 8086, Pentium, Core i'}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      )}

      {/* Tab 2: Harvard vs Von-Neumann */}
      {tab === 'arch' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div
            className="lg:col-span-7 rounded-lg p-4 sm:p-5 flex flex-col justify-between text-[#f5efe2]"
            style={{ backgroundColor: 'var(--stage-bg)' }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span className="font-mono text-[#f6c64f] font-bold text-[14px]">
                {archType === 'harvard' ? 'Harvard Architecture (PIC / AVR)' : 'Von-Neumann Architecture (Princeton)'}
              </span>
              <div className="inline-flex rounded-lg border border-white/25 bg-black/25 p-0.5 text-[13px]">
                <button
                  type="button"
                  onClick={() => setArchType('harvard')}
                  className={`rounded-md px-3 py-1 transition ${
                    archType === 'harvard'
                      ? 'bg-[#2dd4bf] text-[#131a3a] font-bold'
                      : 'text-[#f5efe2]/80 hover:bg-white/10'
                  }`}
                >
                  Harvard (আলাদা বাস)
                </button>
                <button
                  type="button"
                  onClick={() => setArchType('von')}
                  className={`rounded-md px-3 py-1 transition ${
                    archType === 'von'
                      ? 'bg-[#f6c64f] text-[#1f2659] font-bold'
                      : 'text-[#f5efe2]/80 hover:bg-white/10'
                  }`}
                >
                  Von-Neumann (এক বাস)
                </button>
              </div>
            </div>

            <svg viewBox="0 0 420 215" className="w-full h-52">
              {archType === 'harvard' ? (
                <>
                  <rect x="26" y="42" width="112" height="106" rx="8" fill="#1f2659" stroke="#2dd4bf" strokeWidth="2" />
                  <text x="82" y="88" textAnchor="middle" fontSize="12" fill="#2dd4bf" fontWeight="800">Program Memory</text>
                  <text x="82" y="106" textAnchor="middle" fontSize="10" fill="#f5efe2">(ROM / Flash)</text>

                  <rect x="164" y="54" width="92" height="82" rx="10" fill="#f6c64f" />
                  <text x="210" y="92" textAnchor="middle" fontSize="14" fill="#131a3a" fontWeight="800">CPU</text>
                  <text x="210" y="110" textAnchor="middle" fontSize="9.5" fill="#131a3a" fontWeight="700">Fetch + Data একসাথে</text>

                  <rect x="282" y="42" width="112" height="106" rx="8" fill="#1f2659" stroke="#9fb0e3" strokeWidth="2" />
                  <text x="338" y="88" textAnchor="middle" fontSize="12" fill="#9fb0e3" fontWeight="800">Data Memory</text>
                  <text x="338" y="106" textAnchor="middle" fontSize="10" fill="#f5efe2">(RAM)</text>

                  <line x1="138" y1="80" x2="164" y2="80" stroke="#2dd4bf" strokeWidth="3" className="signal-flow" />
                  <line x1="138" y1="112" x2="164" y2="112" stroke="#2dd4bf" strokeWidth="3" className="signal-flow" />
                  <line x1="256" y1="80" x2="282" y2="80" stroke="#9fb0e3" strokeWidth="3" className="signal-flow" />
                  <line x1="256" y1="112" x2="282" y2="112" stroke="#9fb0e3" strokeWidth="3" className="signal-flow" />

                  <text x="210" y="188" textAnchor="middle" fontSize="11.5" fill="#2dd4bf">
                    দুইটি পৃথক বাস থাকায় একই ক্লক সাইকেলে Instruction ও Data একসাথে অ্যাক্সেস হয় (দ্রুত)
                  </text>
                </>
              ) : (
                <>
                  <rect x="44" y="48" width="110" height="96" rx="10" fill="#f6c64f" />
                  <text x="99" y="92" textAnchor="middle" fontSize="14" fill="#131a3a" fontWeight="800">CPU</text>
                  <text x="99" y="110" textAnchor="middle" fontSize="9.5" fill="#131a3a" fontWeight="700">পালাক্রমে অ্যাক্সেস</text>

                  <rect x="242" y="34" width="142" height="124" rx="8" fill="#1f2659" stroke="#f6c64f" strokeWidth="2" />
                  <text x="313" y="62" textAnchor="middle" fontSize="12" fill="#f6c64f" fontWeight="800">Shared Memory</text>
                  <rect x="258" y="74" width="110" height="30" rx="4" fill="#0f766e" fillOpacity="0.35" stroke="#2dd4bf" />
                  <text x="313" y="93" textAnchor="middle" fontSize="10.5" fill="#f5efe2">Program Code</text>
                  <rect x="258" y="112" width="110" height="30" rx="4" fill="#b3322b" fillOpacity="0.35" stroke="#fca5a5" />
                  <text x="313" y="131" textAnchor="middle" fontSize="10.5" fill="#f5efe2">Program Data</text>

                  <line x1="154" y1="84" x2="242" y2="84" stroke="#f6c64f" strokeWidth="3" className="signal-flow" />
                  <line x1="154" y1="112" x2="242" y2="112" stroke="#fca5a5" strokeWidth="2.5" strokeDasharray="5 3" />
                  <text x="198" y="74" textAnchor="middle" fontSize="10" fill="#f6c64f" fontWeight="700">একই Common Bus</text>

                  <text x="210" y="188" textAnchor="middle" fontSize="11.5" fill="#f6c64f">
                    প্রোগ্রাম ও ডাটা একই মেমরি ও বাস শেয়ার করে — আগে নির্দেশ আনা, পরে ডাটা (Bottleneck)
                  </text>
                </>
              )}
            </svg>
          </div>

          <div className="lg:col-span-5 rounded-lg border border-border bg-background p-4 sm:p-5 space-y-3 text-[15px]">
            <h5 className="text-lg font-bold">
              {archType === 'harvard' ? 'Harvard Architecture-এর সুবিধা' : 'Von-Neumann Architecture-এর বৈশিষ্ট্য'}
            </h5>
            <p className="text-muted-foreground leading-relaxed">
              {archType === 'harvard'
                ? 'অধিকাংশ আধুনিক মাইক্রোকন্ট্রোলার (PIC, AVR) Harvard আর্কিটেকচারে চলে। প্রোগ্রাম মেমরি (Flash) ও ডাটা মেমরি (RAM) আলাদা হওয়ায় CPU একদিকে পরের ইনস্ট্রাকশন পড়ে, অন্যদিকে চলতি ডাটা প্রসেস করে।'
                : 'Von-Neumann আর্কিটেকচারে প্রোগ্রাম ও ডাটা একই মেমরিতে থাকে। সার্কিট ডিজাইন সহজ হলেও একই সময় Instruction ও Data আনা যায় না বলে গতি তুলনামূলক কম (Von-Neumann Bottleneck)।'}
            </p>
            <div className="rounded-md bg-surface-inset p-3 text-[14px]">
              <strong>মনে রাখার সূত্র:</strong> Harvard = <strong>H</strong>igh speed (আলাদা মেমরি ও বাস); Von-Neumann = একসাথে (Shared মেমরি ও বাস)।
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Classification 4 Bases */}
      {tab === 'classify' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'bit', label: '১। ওয়ার্ড সাইজ (Bit)' },
                { id: 'memory', label: '২। মেমরি ডিভাইস' },
                { id: 'isa', label: '৩। ইনস্ট্রাকশন সেট' },
                { id: 'arch', label: '৪। মেমরি আর্কিটেকচার' },
              ] as { id: TClassBasis; label: string }[]
            ).map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setClassBasis(b.id)}
                className={`rounded-lg border px-3.5 py-1.5 text-[14px] font-semibold transition ${
                  classBasis === b.id
                    ? 'border-teal bg-teal text-white'
                    : 'border-border bg-background text-foreground hover:bg-surface-inset'
                }`}
              >
                {b.label}
              </button>
            ))}
          </div>

          <div className="rounded-lg border border-border bg-background p-4 sm:p-5 space-y-3">
            <div>
              <h5 className="text-lg font-bold">{cls.title}</h5>
              <p className="text-[15px] text-muted-foreground">{cls.subtitle}</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {cls.items.map((item) => (
                <div key={item.name} className="rounded-lg border border-border bg-card p-3.5 space-y-1">
                  <p className="font-bold text-foreground">{item.name}</p>
                  <p className="text-[15px] text-foreground/90">{item.detail}</p>
                  <p className="text-[13.5px] font-mono text-teal font-semibold">উদাহরণ: {item.example}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
