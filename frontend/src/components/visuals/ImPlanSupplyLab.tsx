'use client';

import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';

type TPlanTerm = 'short' | 'mid' | 'long';
type TSmartKey = 'S' | 'M' | 'A' | 'R' | 'T';

const SMART_MAP: Record<TSmartKey, { word: string; bangla: string; example: string }> = {
  S: { word: 'Specific', bangla: 'সুনির্দিষ্ট', example: '“উৎপাদন বাড়াতে হবে” নয়, “ইউনিট-২ এ উৎপাদন বাড়াতে হবে”।' },
  M: { word: 'Measurable', bangla: 'পরিমাপযোগ্য', example: '“মাসে ৫,০০০ ইউনিট তৈরি ও ত্রুটি ১%-এর নিচে নামানো”।' },
  A: { word: 'Achievable', bangla: 'অর্জনযোগ্য', example: 'বর্তমান মেশিন ও কর্মী দিয়ে বাস্তবসম্মতভাবে পূরণযোগ্য লক্ষ্য।' },
  R: { word: 'Relevant', bangla: 'প্রাসঙ্গিক', example: 'কোম্পানির বার্ষিক মুনাফা ও মানোন্নয়ন লক্ষ্যের সাথে যুক্ত।' },
  T: { word: 'Time-bound', bangla: 'সময়নির্দিষ্ট', example: '“আগামী ৩ মাস বা ৩০ জুনের মধ্যে সম্পন্ন করা”।' },
};

const SC_NODES = [
  { id: 0, label: 'সরবরাহকারী', eng: 'Supplier', desc: 'সঠিক মান ও দামে কাঁচামাল সরবরাহ করে (Sourcing)।' },
  { id: 1, label: 'গুদাম/ইনবাউন্ড', eng: 'Inbound', desc: 'কাঁচামাল মান যাচাই করে উৎপাদন লাইনে পাঠায়।' },
  { id: 2, label: 'কারখানা', eng: 'Make / Factory', desc: 'কাঁচামাল প্রক্রিয়াজাত করে মানসম্মত পণ্য তৈরি করে।' },
  { id: 3, label: 'লজিস্টিক', eng: 'Warehouse & Logistics', desc: 'তৈরি পণ্য সংরক্ষণ ও সঠিক পরিবহনে বণ্টন করে।' },
  { id: 4, label: 'পরিবেশক/দোকান', eng: 'Distributor / Retail', desc: 'পাইকারি ও খুচরা বিক্রেতার কাছে পণ্য পৌঁছে দেয়।' },
  { id: 5, label: 'চূড়ান্ত ভোক্তা', eng: 'End Customer', desc: 'সঠিক সময়ে মানসম্মত পণ্য কিনে সন্তুষ্ট হয়।' },
];

export function ImPlanSupplyLab({ chapter }: { chapter: 5 | 6 }) {
  const [term, setTerm] = useState<TPlanTerm>('mid');
  const [smartKey, setSmartKey] = useState<TSmartKey>('S');
  const [selectedNode, setSelectedNode] = useState<number>(2);
  const [disrupted, setDisrupted] = useState<boolean>(false);

  if (chapter === 5) {
    const sItem = SMART_MAP[smartKey];
    return (
      <div className="figure-frame rounded-xl border border-border bg-card p-4 sm:p-7 space-y-5">
        <div>
          <p className="text-[15px] font-bold text-accent">অধ্যায় ৫ · ইন্টারেক্টিভ পরিকল্পনা ল্যাব</p>
          <h4 className="text-xl sm:text-2xl font-bold mt-0.5">
            পরিকল্পনার মেয়াদকাল ও SMART লক্ষ্য এক্সপ্লোরার
          </h4>
          <p className="text-base text-muted-foreground mt-0.5">
            সময়ের মেয়াদ (স্বল্প/মধ্য/দীর্ঘ) এবং S-M-A-R-T প্রতিটি অক্ষর ক্লিক করে উদাহরণসহ দেখে নাও।
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-6 rounded-lg border border-border bg-background p-4 sm:p-5 space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'short' as const, label: 'স্বল্পমেয়াদি (≤ ১ বছর)' },
                { id: 'mid' as const, label: 'মধ্যমেয়াদি (১–৫ বছর)' },
                { id: 'long' as const, label: 'দীর্ঘমেয়াদি (৫+ বছর)' },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTerm(t.id)}
                  className={`rounded border px-3 py-1.5 text-[13.5px] font-semibold transition ${
                    term === t.id
                      ? 'border-accent bg-accent text-white'
                      : 'border-border bg-card hover:bg-surface-inset'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <div className="rounded-md bg-surface-inset p-4 space-y-1.5 text-[15px]">
              <p className="font-bold text-foreground">
                {term === 'short'
                  ? 'স্বল্পমেয়াদি পরিকল্পনা (১ বছর বা কম)'
                  : term === 'mid'
                    ? 'মধ্যমেয়াদি পরিকল্পনা (১ থেকে ৫ বছর)'
                    : 'দীর্ঘমেয়াদি পরিকল্পনা (৫ বছরের বেশি)'}
              </p>
              <p className="text-foreground/90">
                {term === 'short'
                  ? 'দৈনিক উৎপাদন রুটিন, সাপ্তাহিক শিফট ও মাসিক বাজেট পরিচালনার জন্য নিম্ন ও মধ্য স্তরে প্রণীত হয়।'
                  : term === 'mid'
                    ? 'নতুন যন্ত্র কেনা, শাখা সম্প্রসারণ বা বিক্রয় লক্ষ্য বৃদ্ধিতে মধ্যম ও উচ্চ স্তরের সমন্বয়ে তৈরি হয়।'
                    : 'নতুন কারখানা স্থাপন, বড় প্রযুক্তি পরিবর্তন ও বাজার নেতৃত্বের জন্য শীর্ষ ব্যবস্থাপনা (Top Level) তৈরি করে।'}
              </p>
            </div>
          </div>

          <div
            className="lg:col-span-6 rounded-lg p-4 sm:p-5 flex flex-col justify-between text-[#f5efe2] space-y-3"
            style={{ backgroundColor: 'var(--stage-bg)' }}
          >
            <div className="flex flex-wrap gap-2">
              {(['S', 'M', 'A', 'R', 'T'] as TSmartKey[]).map((letter) => (
                <button
                  key={letter}
                  type="button"
                  onClick={() => setSmartKey(letter)}
                  className={`h-10 w-10 rounded-lg font-mono text-base font-extrabold transition ${
                    smartKey === letter
                      ? 'bg-[#f6c64f] text-[#131a3a] scale-105'
                      : 'bg-white/10 text-[#f5efe2] hover:bg-white/20'
                  }`}
                >
                  {letter}
                </button>
              ))}
            </div>
            <div className="rounded-md bg-black/25 p-3.5 space-y-1 text-[14.5px]">
              <p className="font-bold text-[#2dd4bf]">
                {smartKey} = {sItem.word} ({sItem.bangla})
              </p>
              <p>{sItem.example}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Chapter 6: Supply Chain Visualizer
  const activeNode = SC_NODES[selectedNode];
  return (
    <div className="figure-frame rounded-xl border border-border bg-card p-4 sm:p-7 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[15px] font-bold text-accent">অধ্যায় ৬ · ইন্টারেক্টিভ সাপ্লাই চেইন ল্যাব</p>
          <h4 className="text-xl sm:text-2xl font-bold mt-0.5">
            ৬-ধাপের সাপ্লাই চেইন প্রবাহ ও ব্যাঘাত (Disruption) সিমুলেটর
          </h4>
          <p className="text-base text-muted-foreground mt-0.5">
            যেকোনো ধাপ ক্লিক করে ভূমিকা দেখো এবং “সরবরাহ বাধা” টগল করে সাপ্লাই চেইনের প্রভাব পর্যবেক্ষণ করো।
          </p>
        </div>

        <button
          type="button"
          onClick={() => setDisrupted((d) => !d)}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-[14px] font-bold transition ${
            disrupted
              ? 'border-accent bg-accent text-white'
              : 'border-teal bg-teal text-white'
          }`}
        >
          {disrupted ? <AlertTriangle className="h-4 w-4" /> : <CheckCircle2 className="h-4 w-4" />}
          <span>{disrupted ? 'সাপ্লাই বাধা: সক্রিয় (লজিস্টিক আটকে আছে)' : 'স্বাভাবিক সাপ্লাই প্রবাহ'}</span>
        </button>
      </div>

      <div
        className="rounded-lg p-4 sm:p-5 text-[#f5efe2] space-y-4"
        style={{ backgroundColor: 'var(--stage-bg)' }}
      >
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {SC_NODES.map((node, i) => {
            const blocked = disrupted && i >= 3;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setSelectedNode(node.id)}
                className={`rounded-lg border p-2.5 text-left transition ${
                  selectedNode === node.id
                    ? 'border-[#f6c64f] bg-[#f6c64f] text-[#131a3a] font-bold'
                    : blocked
                      ? 'border-[#fca5a5]/70 bg-[#7f1d1d]/50 text-[#fca5a5]'
                      : 'border-white/20 bg-white/10 hover:bg-white/15'
                }`}
              >
                <span className="block font-mono text-[11.5px] opacity-80">ধাপ {i + 1}</span>
                <span className="block text-[13.5px] leading-snug">{node.label}</span>
              </button>
            );
          })}
        </div>

        <div className="rounded-md bg-black/25 p-3.5 flex flex-wrap items-center justify-between gap-2 text-[14.5px]">
          <div>
            <p className="font-bold text-[#2dd4bf]">
              {activeNode.label} ({activeNode.eng})
            </p>
            <p>{activeNode.desc}</p>
          </div>
          {disrupted && (
            <span className="text-[#fca5a5] font-semibold text-[13.5px]">
              সতর্কতা: লজিস্টিক বন্ধ থাকায় পরিবেশক ও ভোক্তার কাছে পণ্য পৌঁছানো ব্যাহত হয়েছে!
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
