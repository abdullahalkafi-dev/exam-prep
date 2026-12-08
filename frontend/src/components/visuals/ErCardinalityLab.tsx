'use client';

import React, { useState } from 'react';

type TCardType = '1-1' | '1-n' | 'n-1' | 'm-n';
type TAttrType = 'simple' | 'composite' | 'multivalued' | 'derived' | 'key';

const CARD_GRAPH: Record<
  TCardType,
  {
    aNodes: number[];
    bNodes: number[];
    edges: [number, number][];
  }
> = {
  '1-1': {
    aNodes: [48, 85, 122],
    bNodes: [48, 85, 122],
    edges: [
      [0, 0],
      [1, 1],
      [2, 2],
    ],
  },
  '1-n': {
    aNodes: [48, 85, 122],
    bNodes: [40, 70, 100, 130],
    edges: [
      [0, 0],
      [0, 1],
      [1, 2],
      [2, 3],
    ],
  },
  'n-1': {
    aNodes: [40, 70, 100, 130],
    bNodes: [48, 85, 122],
    edges: [
      [0, 0],
      [1, 0],
      [2, 1],
      [3, 2],
    ],
  },
  'm-n': {
    aNodes: [48, 85, 122],
    bNodes: [48, 85, 122],
    edges: [
      [0, 0],
      [0, 1],
      [1, 0],
      [1, 2],
      [2, 1],
    ],
  },
};

const CARD_INFO: Record<
  TCardType,
  { title: string; meaning: string; example: string; arrows: string }
> = {
  '1-1': {
    title: 'One-to-One (1 : 1)',
    meaning: 'A সেটের ১টি এনটিটি B সেটের সর্বোচ্চ ১টির সাথে এবং B-এর ১টি A-এর সর্বোচ্চ ১টির সাথে যুক্ত হয়।',
    example: 'একজন কর্মচারী ↔ একটি নির্দিষ্ট পার্কিং স্পট',
    arrows: 'উভয় দিকে তীর চিহ্ন (← →)',
  },
  '1-n': {
    title: 'One-to-Many (1 : N)',
    meaning: 'A-এর ১টি এনটিটি B-এর একাধিক এনটিটির সাথে যুক্ত হতে পারে, কিন্তু B-এর ১টি শুধু A-এর ১টির সাথে যুক্ত থাকে।',
    example: 'একজন কাস্টমার → একাধিক ব্যাংক অ্যাকাউন্ট',
    arrows: 'A-এর দিকে তীর (←), B-এর দিকে সাধারণ রেখা (—)',
  },
  'n-1': {
    title: 'Many-to-One (N : 1)',
    meaning: 'A-এর অনেকগুলো এনটিটি B-এর সর্বোচ্চ ১টি এনটিটির সাথে যুক্ত হয়।',
    example: 'অনেক শিক্ষার্থী → একটি ডিপার্টমেন্ট (CST)',
    arrows: 'A-এর দিকে সাধারণ রেখা (—), B-এর দিকে তীর (→)',
  },
  'm-n': {
    title: 'Many-to-Many (M : N)',
    meaning: 'A-এর একাধিক এনটিটি B-এর একাধিক এনটিটির সাথে যুক্ত হতে পারে এবং বিপরীতক্রমেও সত্য।',
    example: 'অনেক শিক্ষার্থী ↔ অনেক কোর্স',
    arrows: 'উভয় দিকেই তীরবিহীন সরল রেখা (—)',
  },
};

const ATTRS: Record<TAttrType, { title: string; symbol: string; desc: string; example: string }> = {
  simple: {
    title: 'সরল অ্যাট্রিবিউট (Simple)',
    symbol: 'একক উপবৃত্ত (Single Ellipse)',
    desc: 'যা আর ছোট অংশে বিভক্ত করা যায় না।',
    example: 'Roll, Age, Salary',
  },
  composite: {
    title: 'যৌগিক অ্যাট্রিবিউট (Composite)',
    symbol: 'শাখাযুক্ত উপবৃত্ত (Tree of Ellipses)',
    desc: 'যা একাধিক ছোট অ্যাট্রিবিউটে ভাগ করা যায়।',
    example: 'Name → (First_Name, Last_Name)',
  },
  multivalued: {
    title: 'বহুমান অ্যাট্রিবিউট (Multivalued)',
    symbol: 'ডাবল উপবৃত্ত (Double Ellipse)',
    desc: 'একটি এনটিটির জন্য একাধিক মান থাকতে পারে।',
    example: 'Phone_Numbers, Degrees',
  },
  derived: {
    title: 'ডিরাইভড অ্যাট্রিবিউট (Derived)',
    symbol: 'ড্যাশ উপবৃত্ত (Dashed Ellipse)',
    desc: 'অন্য সংরক্ষিত অ্যাট্রিবিউট থেকে হিসাব করে পাওয়া যায়।',
    example: 'Age (Date_of_Birth থেকে হিসাব হয়)',
  },
  key: {
    title: 'কী অ্যাট্রিবিউট (Key Attribute)',
    symbol: 'নিচে দাগ দেওয়া উপবৃত্ত (Underlined)',
    desc: 'প্রতিটি এনটিটিকে অদ্বিতীয়ভাবে চিহ্নিত করে।',
    example: 'Student_ID, Account_No',
  },
};

function AttributeSymbolPreview({ attr }: { attr: TAttrType }) {
  return (
    <div
      className="rounded-lg border border-border p-2.5 flex items-center justify-center shrink-0"
      style={{ backgroundColor: 'var(--stage-bg)' }}
    >
      <svg viewBox="0 0 220 82" className="w-48 sm:w-52 h-20" aria-label={ATTRS[attr].symbol}>
        {attr === 'simple' && (
          <>
            <ellipse cx="110" cy="41" rx="64" ry="24" fill="#131a3a" stroke="#2dd4bf" strokeWidth="2.2" />
            <text x="110" y="46" textAnchor="middle" fontSize="14" fill="#f5efe2" fontWeight="700">
              Roll
            </text>
          </>
        )}

        {attr === 'composite' && (
          <>
            <line x1="110" y1="30" x2="54" y2="54" stroke="#f6c64f" strokeWidth="1.8" />
            <line x1="110" y1="30" x2="166" y2="54" stroke="#f6c64f" strokeWidth="1.8" />
            <ellipse cx="110" cy="20" rx="46" ry="15" fill="#131a3a" stroke="#f6c64f" strokeWidth="2" />
            <text x="110" y="24" textAnchor="middle" fontSize="12" fill="#f6c64f" fontWeight="700">
              Name
            </text>
            <ellipse cx="52" cy="60" rx="42" ry="15" fill="#131a3a" stroke="#2dd4bf" strokeWidth="1.8" />
            <text x="52" y="64" textAnchor="middle" fontSize="11.5" fill="#f5efe2" fontWeight="600">
              First_Name
            </text>
            <ellipse cx="168" cy="60" rx="42" ry="15" fill="#131a3a" stroke="#2dd4bf" strokeWidth="1.8" />
            <text x="168" y="64" textAnchor="middle" fontSize="11.5" fill="#f5efe2" fontWeight="600">
              Last_Name
            </text>
          </>
        )}

        {attr === 'multivalued' && (
          <>
            <ellipse cx="110" cy="41" rx="74" ry="27" fill="#131a3a" stroke="#2dd4bf" strokeWidth="2" />
            <ellipse cx="110" cy="41" rx="65" ry="20" fill="none" stroke="#f6c64f" strokeWidth="1.8" />
            <text x="110" y="45" textAnchor="middle" fontSize="13" fill="#f5efe2" fontWeight="700">
              Phone_No
            </text>
          </>
        )}

        {attr === 'derived' && (
          <>
            <ellipse
              cx="110"
              cy="41"
              rx="66"
              ry="24"
              fill="#131a3a"
              stroke="#f6c64f"
              strokeWidth="2.2"
              strokeDasharray="6 4"
            />
            <text x="110" y="46" textAnchor="middle" fontSize="14" fill="#f6c64f" fontWeight="700">
              Age (DOB)
            </text>
          </>
        )}

        {attr === 'key' && (
          <>
            <ellipse cx="110" cy="41" rx="70" ry="24" fill="#131a3a" stroke="#2dd4bf" strokeWidth="2.2" />
            <text
              x="110"
              y="45"
              textAnchor="middle"
              fontSize="13.5"
              fill="#f6c64f"
              fontWeight="700"
              textDecoration="underline"
            >
              Student_ID
            </text>
          </>
        )}
      </svg>
    </div>
  );
}

export function ErCardinalityLab() {
  const [card, setCard] = useState<TCardType>('1-n');
  const [attr, setAttr] = useState<TAttrType>('composite');
  const activeCard = CARD_INFO[card];
  const activeGraph = CARD_GRAPH[card];
  const activeAttr = ATTRS[attr];

  return (
    <div className="figure-frame rounded-xl border border-border bg-card p-4 sm:p-7 space-y-6">
      <div>
        <p className="text-[15px] font-bold text-accent">চিত্র ৩ · E-R ডায়াগ্রাম ও ম্যাপিং কার্ডিনালিটি ল্যাব</p>
        <h4 className="text-xl sm:text-2xl font-bold mt-0.5">
          ম্যাপিং কনস্ট্রেইন্টস (1:1, 1:N, N:1, M:N) ও অ্যাট্রিবিউট এক্সপ্লোরার
        </h4>
      </div>

      <div className="flex flex-wrap gap-2">
        {(['1-1', '1-n', 'n-1', 'm-n'] as TCardType[]).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setCard(k)}
            className={`rounded border px-3.5 py-1.5 text-[15px] font-semibold transition ${
              card === k
                ? 'border-accent bg-accent text-white'
                : 'border-border bg-background hover:bg-surface-inset'
            }`}
          >
            {CARD_INFO[k].title}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div
          className="lg:col-span-6 rounded-lg p-4 sm:p-5 flex items-center justify-center"
          style={{ backgroundColor: 'var(--stage-bg)' }}
        >
          <svg viewBox="0 0 340 165" className="w-full max-w-md">
            <ellipse cx="75" cy="85" rx="45" ry="62" fill="none" stroke="#2dd4bf" strokeWidth="2" />
            <ellipse cx="265" cy="85" rx="45" ry="62" fill="none" stroke="#f6c64f" strokeWidth="2" />
            <text x="75" y="16" textAnchor="middle" fontSize="13" fill="#2dd4bf" fontWeight="700">Entity Set A</text>
            <text x="265" y="16" textAnchor="middle" fontSize="13" fill="#f6c64f" fontWeight="700">Entity Set B</text>

            {/* Exact center-to-center mapping edges */}
            {activeGraph.edges.map(([ai, bi], idx) => (
              <line
                key={`${card}-${idx}`}
                x1={75}
                y1={activeGraph.aNodes[ai]}
                x2={265}
                y2={activeGraph.bNodes[bi]}
                stroke="#f5efe2"
                strokeWidth="2"
                className="signal-flow"
              />
            ))}

            {/* Entity A nodes */}
            {activeGraph.aNodes.map((y, idx) => (
              <g key={`a-${idx}`}>
                <circle cx="75" cy={y} r="9" fill="#0f766e" stroke="#f5efe2" strokeWidth="1.2" />
                <text x="75" y={y + 3.5} textAnchor="middle" fontSize="10" fill="#fff" fontWeight="700">
                  a{idx + 1}
                </text>
              </g>
            ))}

            {/* Entity B nodes */}
            {activeGraph.bNodes.map((y, idx) => (
              <g key={`b-${idx}`}>
                <circle cx="265" cy={y} r="9" fill="#b3322b" stroke="#f5efe2" strokeWidth="1.2" />
                <text x="265" y={y + 3.5} textAnchor="middle" fontSize="10" fill="#fff" fontWeight="700">
                  b{idx + 1}
                </text>
              </g>
            ))}
          </svg>
        </div>

        <div className="lg:col-span-6 rounded-lg border border-border bg-background p-4 sm:p-5 space-y-3">
          <h5 className="text-xl font-bold">{activeCard.title}</h5>
          <p className="text-[16px] leading-relaxed">{activeCard.meaning}</p>
          <div className="rounded-lg border border-border bg-card p-3.5 text-[15px] space-y-1">
            <p><strong className="text-teal">বাস্তব উদাহরণ:</strong> {activeCard.example}</p>
            <p><strong className="text-ochre">E-R প্রতীক:</strong> {activeCard.arrows}</p>
          </div>
        </div>
      </div>

      {/* Attribute Types Explorer with Live E-R SVG Symbol */}
      <div className="rounded-lg border border-border bg-surface-inset p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-base font-bold">অ্যাট্রিবিউটের ধরন ও E-R প্রতীক:</p>
          <div className="flex flex-wrap gap-1.5">
            {(['simple', 'composite', 'multivalued', 'derived', 'key'] as TAttrType[]).map((a) => (
              <button
                key={a}
                type="button"
                onClick={() => setAttr(a)}
                className={`rounded border px-3 py-1 text-[14px] font-semibold capitalize transition ${
                  attr === a
                    ? 'border-accent bg-accent text-white'
                    : 'border-border bg-card hover:bg-background'
                }`}
              >
                {a}
              </button>
            ))}
          </div>
        </div>
        <div className="rounded-lg border border-border bg-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="text-[16px] space-y-1 min-w-0">
            <p className="font-bold text-teal">{activeAttr.title}</p>
            <p><strong>প্রতীক:</strong> {activeAttr.symbol}</p>
            <p>{activeAttr.desc} (উদাহরণ: <span className="font-mono text-[14px]">{activeAttr.example}</span>)</p>
          </div>
          <AttributeSymbolPreview attr={attr} />
        </div>
      </div>
    </div>
  );
}
