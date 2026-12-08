'use client';

import React, { useState } from 'react';

type TTopoName = 'bus' | 'star' | 'ring' | 'mesh';

const TOPOLOGY_DATA: Record<
  TTopoName,
  {
    title: string;
    desc: string;
    pros: string;
    cons: string;
    examLine: string;
    faultImpact: string;
  }
> = {
  bus: {
    title: 'বাস টপোলজি (Bus Topology)',
    desc: 'একটি মূল ব্যাকবোন ক্যাবলের সাথে সবগুলো কম্পিউটার যুক্ত থাকে এবং দুই প্রান্তে টার্মিনেটর থাকে।',
    pros: 'ক্যাবল কম লাগে, খরচ কম এবং নতুন পিসি যোগ করা সহজ।',
    cons: 'মূল ব্যাকবোন ক্যাবল নষ্ট হলে পুরো নেটওয়ার্ক অচল হয়ে পড়ে।',
    examLine: 'ব্যাকবোন ক্যাবলের দুই প্রান্তে Terminator থাকে যাতে সিগন্যাল ফিরে না আসে।',
    faultImpact:
      'ব্যাকবোন ক্যাবল ছিঁড়ে গেছে! টার্মিনেটর পর্যন্ত সিগন্যাল না পৌঁছানোয় পুরো বাস নেটওয়ার্কের সব পিসিই বিচ্ছিন্ন (DOWN)!',
  },
  star: {
    title: 'স্টার টপোলজি (Star Topology)',
    desc: 'সবগুলো কম্পিউটার একটি কেন্দ্রীয় ডিভাইস (Hub বা Switch)-এর সাথে আলাদা ক্যাবলে যুক্ত থাকে।',
    pros: 'একটি পিসির ক্যাবল নষ্ট হলে বাকি নেটওয়ার্ক সচল থাকে; ত্রুটি নির্ণয় সহজ।',
    cons: 'কেন্দ্রীয় হাব বা সুইচ নষ্ট হলে পুরো নেটওয়ার্ক বন্ধ হয়ে যায়।',
    examLine: 'বর্তমানে ল্যান (LAN)-এ সবচেয়ে বেশি ব্যবহৃত এবং নির্ভরযোগ্য টপোলজি।',
    faultImpact:
      'PC-2 এর ক্যাবল নষ্ট হয়েছে — শুধু PC-2 বিচ্ছিন্ন, কিন্তু Switch-এর মাধ্যমে PC-1, PC-3 ও PC-4 স্বাভাবিকভাবে কাজ করছে!',
  },
  ring: {
    title: 'রিং টপোলজি (Ring Topology)',
    desc: 'প্রতিটি কম্পিউটার বৃত্তাকারে পাশের দুটি কম্পিউটারের সাথে যুক্ত থাকে এবং ডাটা টোকেন আকারে ঘোরে।',
    pros: 'কেন্দ্রীয় সার্ভার লাগে না, প্রতিটি ডিভাইস সমান গুরুত্ব পায়।',
    cons: 'রিং-এর একটি ক্যাবল বা নোড নষ্ট হলে পুরো লুপ অচল হয়ে যায়।',
    examLine: 'সিগন্যাল একমুখী (Unidirectional) টোকেন পাসিং পদ্ধতিতে প্রবাহিত হয়।',
    faultImpact:
      'রিং-এর একটি লিংক ভেঙে গেছে! বৃত্তাকার লুপ সম্পূর্ণ না হওয়ায় টোকেন প্রবাহ বন্ধ — পুরো নেটওয়ার্ক অচল!',
  },
  mesh: {
    title: 'মেশ টপোলজি (Mesh Topology)',
    desc: 'প্রতিটি কম্পিউটার নেটওয়ার্কের অন্য সব কম্পিউটারের সাথে সরাসরি আলাদা ক্যাবলে যুক্ত থাকে।',
    pros: 'সর্বোচ্চ নির্ভরযোগ্য ও নিরাপদ; একটি লিংক নষ্ট হলেও বিকল্প পথে ডাটা পৌঁছে।',
    cons: 'ক্যাবল ও পোর্ট সংখ্যা অনেক বেশি লাগে, তাই খরচ বেশি।',
    examLine: 'N সংখ্যক নোডের জন্য N(N−1)/2 টি সংযোগ ক্যাবল প্রয়োজন হয়।',
    faultImpact:
      'PC-1 ↔ PC-2 সরাসরি লিংক নষ্ট হয়েছে — কোনো সমস্যা নেই! বিকল্প পথে (PC-3/PC-4 হয়ে) ডাটা ঠিকই পৌঁছে যাচ্ছে!',
  },
};

export function TopologyFaultLab() {
  const [topo, setTopo] = useState<TTopoName>('bus');
  const [fault, setFault] = useState(false);

  const d = TOPOLOGY_DATA[topo];

  return (
    <div className="figure-frame rounded-xl border border-border bg-card p-4 sm:p-7 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-[15px] font-bold text-accent">চিত্র ২ · ব্লুপ্রিন্ট টপোলজি ও ফল্ট ল্যাব</p>
          <h4 className="text-xl sm:text-2xl font-bold mt-0.5">নেটওয়ার্ক টপোলজি ও ক্যাবল ফল্ট সিমুলেটর</h4>
          <p className="text-base text-muted-foreground mt-0.5">
            টপোলজি নির্বাচন করে &quot;ক্যাবল নষ্ট করে দেখুন&quot; চাপলে কোন টপোলজিতে কী প্রভাব পড়ে তা সরাসরি দেখতে পাবে।
          </p>
        </div>

        <button
          type="button"
          onClick={() => setFault((f) => !f)}
          className="rounded-lg bg-accent px-4 py-2 text-[15px] font-semibold text-white hover:opacity-95 transition"
        >
          {fault ? '↺ ফল্ট ঠিক করুন' : '⚡ ক্যাবল নষ্ট করে দেখুন'}
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {(['bus', 'star', 'ring', 'mesh'] as TTopoName[]).map((name) => (
          <button
            key={name}
            type="button"
            onClick={() => {
              setTopo(name);
              setFault(false);
            }}
            className={`rounded border px-4 py-1.5 text-[15px] font-semibold transition ${
              topo === name
                ? 'border-accent bg-accent text-white'
                : 'border-border bg-background text-foreground hover:bg-surface-inset'
            }`}
          >
            {name === 'bus' && 'বাস (Bus)'}
            {name === 'star' && 'স্টার (Star)'}
            {name === 'ring' && 'রিং (Ring)'}
            {name === 'mesh' && 'মেশ (Mesh)'}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div
          className="lg:col-span-7 rounded-lg p-4 sm:p-5 flex items-center justify-center min-h-[250px] sm:min-h-[270px]"
          style={{ backgroundColor: 'var(--stage-bg)' }}
        >
          {topo === 'bus' && (
            <svg viewBox="0 0 420 220" className="w-full max-w-lg">
              <rect x="20" y="102" width="14" height="16" rx="2" fill="#f6c64f" />
              <rect x="386" y="102" width="14" height="16" rx="2" fill="#f6c64f" />
              {fault ? (
                <>
                  <line x1="34" y1="110" x2="195" y2="110" stroke="#e06055" strokeWidth="4" />
                  <line x1="225" y1="110" x2="386" y2="110" stroke="#e06055" strokeWidth="4" strokeDasharray="5 4" />
                  <text x="210" y="116" textAnchor="middle" fontSize="20" fill="#e06055" fontWeight="bold">✕</text>
                </>
              ) : (
                <>
                  <line x1="34" y1="110" x2="386" y2="110" stroke="#2dd4bf" strokeWidth="4" />
                  <line x1="34" y1="110" x2="386" y2="110" stroke="#f6c64f" strokeWidth="2" className="signal-flow" />
                </>
              )}
              {[80, 165, 255, 340].map((x, i) => (
                <g key={x}>
                  <line
                    x1={x}
                    y1={110}
                    x2={x}
                    y2={i % 2 === 0 ? 55 : 165}
                    stroke={fault ? '#e06055' : '#2dd4bf'}
                    strokeWidth="2"
                  />
                  <rect
                    x={x - 30}
                    y={i % 2 === 0 ? 23 : 165}
                    width="60"
                    height="32"
                    rx="4"
                    fill="#131a3a"
                    stroke={fault ? '#e06055' : '#2dd4bf'}
                    strokeWidth="2"
                  />
                  <text x={x} y={i % 2 === 0 ? 44 : 186} textAnchor="middle" fontSize="13" fill="#f5efe2" fontWeight="600">
                    PC-{i + 1}
                  </text>
                </g>
              ))}
            </svg>
          )}

          {topo === 'star' && (
            <svg viewBox="0 0 420 240" className="w-full max-w-lg">
              <line x1="210" y1="120" x2="80" y2="55" stroke="#2dd4bf" strokeWidth="2.5" />
              <line x1="210" y1="120" x2="80" y2="55" stroke="#f6c64f" strokeWidth="2" className="signal-flow" />
              <line
                x1="210"
                y1="120"
                x2="340"
                y2="55"
                stroke={fault ? '#e06055' : '#2dd4bf'}
                strokeWidth="2.5"
                strokeDasharray={fault ? '5 4' : undefined}
              />
              {!fault && <line x1="210" y1="120" x2="340" y2="55" stroke="#f6c64f" strokeWidth="2" className="signal-flow" />}
              <line x1="210" y1="120" x2="80" y2="185" stroke="#2dd4bf" strokeWidth="2.5" />
              <line x1="210" y1="120" x2="80" y2="185" stroke="#f6c64f" strokeWidth="2" className="signal-flow" />
              <line x1="210" y1="120" x2="340" y2="185" stroke="#2dd4bf" strokeWidth="2.5" />
              <line x1="210" y1="120" x2="340" y2="185" stroke="#f6c64f" strokeWidth="2" className="signal-flow" />
              {fault && <text x="275" y="92" textAnchor="middle" fontSize="20" fill="#e06055" fontWeight="bold">✕</text>}
              <rect x="160" y="98" width="100" height="44" rx="6" fill="#253375" stroke="#f6c64f" strokeWidth="2" />
              <text x="210" y="125" textAnchor="middle" fontSize="13" fill="#f6c64f" fontWeight="700">Switch / Hub</text>
              {[
                { x: 80, y: 40, name: 'PC-1', down: false },
                { x: 340, y: 40, name: 'PC-2', down: fault },
                { x: 80, y: 185, name: 'PC-3', down: false },
                { x: 340, y: 185, name: 'PC-4', down: false },
              ].map((n) => (
                <g key={n.name}>
                  <rect
                    x={n.x - 32}
                    y={n.y - 14}
                    width="64"
                    height="32"
                    rx="4"
                    fill="#131a3a"
                    stroke={n.down ? '#e06055' : '#2dd4bf'}
                    strokeWidth="2"
                  />
                  <text x={n.x} y={n.y + 7} textAnchor="middle" fontSize="13" fill="#f5efe2" fontWeight="600">
                    {n.name}
                  </text>
                </g>
              ))}
            </svg>
          )}

          {topo === 'ring' && (
            <svg viewBox="0 0 420 240" className="w-full max-w-lg">
              <circle
                cx="210"
                cy="120"
                r="76"
                fill="none"
                stroke={fault ? '#e06055' : '#2dd4bf'}
                strokeWidth="3"
                strokeDasharray={fault ? '8 6' : undefined}
              />
              {fault ? (
                <text x="264" y="66" textAnchor="middle" fontSize="22" fill="#e06055" fontWeight="bold">✕</text>
              ) : (
                <circle cx="210" cy="120" r="76" fill="none" stroke="#f6c64f" strokeWidth="2" className="signal-flow" />
              )}
              {[
                { x: 210, y: 38, name: 'PC-1' },
                { x: 295, y: 120, name: 'PC-2' },
                { x: 210, y: 202, name: 'PC-3' },
                { x: 125, y: 120, name: 'PC-4' },
              ].map((n) => (
                <g key={n.name}>
                  <rect
                    x={n.x - 32}
                    y={n.y - 16}
                    width="64"
                    height="32"
                    rx="4"
                    fill="#131a3a"
                    stroke={fault ? '#e06055' : '#2dd4bf'}
                    strokeWidth="2"
                  />
                  <text x={n.x} y={n.y + 5} textAnchor="middle" fontSize="13" fill="#f5efe2" fontWeight="600">
                    {n.name}
                  </text>
                </g>
              ))}
            </svg>
          )}

          {topo === 'mesh' && (
            <svg viewBox="0 0 420 240" className="w-full max-w-lg">
              <line
                x1="110"
                y1="50"
                x2="310"
                y2="50"
                stroke={fault ? '#e06055' : '#2dd4bf'}
                strokeWidth="2.5"
                strokeDasharray={fault ? '5 4' : undefined}
              />
              <line x1="110" y1="50" x2="110" y2="190" stroke="#2dd4bf" strokeWidth="2.5" />
              <line x1="110" y1="50" x2="310" y2="190" stroke="#2dd4bf" strokeWidth="2.5" />
              <line x1="310" y1="50" x2="110" y2="190" stroke="#2dd4bf" strokeWidth="2.5" />
              <line x1="310" y1="50" x2="310" y2="190" stroke="#2dd4bf" strokeWidth="2.5" />
              <line x1="110" y1="190" x2="310" y2="190" stroke="#2dd4bf" strokeWidth="2.5" />
              {fault ? (
                <>
                  <line x1="110" y1="50" x2="110" y2="190" stroke="#f6c64f" strokeWidth="2" className="signal-flow" />
                  <line x1="110" y1="190" x2="310" y2="50" stroke="#f6c64f" strokeWidth="2" className="signal-flow" />
                  <text x="210" y="45" textAnchor="middle" fontSize="20" fill="#e06055" fontWeight="bold">✕</text>
                </>
              ) : (
                <line x1="110" y1="50" x2="310" y2="50" stroke="#f6c64f" strokeWidth="2" className="signal-flow" />
              )}
              {[
                { x: 110, y: 50, name: 'PC-1' },
                { x: 310, y: 50, name: 'PC-2' },
                { x: 110, y: 190, name: 'PC-3' },
                { x: 310, y: 190, name: 'PC-4' },
              ].map((n) => (
                <g key={n.name}>
                  <rect x={n.x - 32} y={n.y - 16} width="64" height="32" rx="4" fill="#131a3a" stroke="#2dd4bf" strokeWidth="2" />
                  <text x={n.x} y={n.y + 5} textAnchor="middle" fontSize="13" fill="#f5efe2" fontWeight="600">
                    {n.name}
                  </text>
                </g>
              ))}
            </svg>
          )}
        </div>

        <div className="lg:col-span-5 rounded-lg border border-border bg-background p-4 sm:p-5 space-y-4">
          <div className="border-b border-border pb-3">
            <h5 className="text-[20px] font-bold">{d.title}</h5>
            <p className="mt-1 text-[16px] text-muted-foreground leading-relaxed">{d.desc}</p>
          </div>

          {fault && (
            <div className="rounded-lg border border-accent bg-surface-inset p-4 space-y-1">
              <p className="text-[14px] font-bold text-accent">ফল্ট ফলাফল (লাইভ)</p>
              <p className="text-[16px] leading-relaxed">{d.faultImpact}</p>
            </div>
          )}

          <dl className="space-y-3 text-[16px]">
            <div>
              <dt className="font-bold text-teal">সুবিধা</dt>
              <dd className="mt-0.5 leading-relaxed">{d.pros}</dd>
            </div>
            <div>
              <dt className="font-bold text-ochre">অসুবিধা</dt>
              <dd className="mt-0.5 leading-relaxed">{d.cons}</dd>
            </div>
            <div className="pt-2 border-t border-border">
              <dt className="font-bold text-muted-foreground">পরীক্ষার মূল কথা</dt>
              <dd className="mt-0.5 leading-relaxed">{d.examLine}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
}
