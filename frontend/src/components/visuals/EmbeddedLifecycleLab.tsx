'use client';

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

type TEmbTab = 'esdlc' | 'build' | 'tools';

const ESDLC_STEPS = [
  {
    num: 1,
    title: 'প্রয়োজনীয়তা বিশ্লেষণ',
    eng: 'Requirement Analysis',
    detail: 'সিস্টেম কী কাজ করবে, কত খরচ ও পাওয়ার বাজেট—সেসব চাহিদা নির্ধারণ।',
  },
  {
    num: 2,
    title: 'সিস্টেম ডিজাইন',
    eng: 'High-Level & Detailed Design',
    detail: 'উচ্চ স্তরের আর্কিটেকচার এবং প্রতিটি মডিউলের হার্ডওয়্যার ও সফটওয়্যার নকশা।',
  },
  {
    num: 3,
    title: 'হার্ডওয়্যার ডিজাইন',
    eng: 'Hardware Design & Dev',
    detail: 'মাইক্রোকন্ট্রোলার নির্বাচন, সার্কিট ও PCB ডিজাইন এবং প্রোটোটাইপ তৈরি।',
  },
  {
    num: 4,
    title: 'সফটওয়্যার ডিজাইন',
    eng: 'Software / Firmware Dev',
    detail: 'C/Assembly কোড লেখা, ড্রাইভার, OS নির্বাচন ও মডিউলভিত্তিক প্রোগ্রামিং।',
  },
  {
    num: 5,
    title: 'ইন্টিগ্রেশন ও টেস্টিং',
    eng: 'Integration & Testing',
    detail: 'হার্ডওয়্যারের সাথে ফার্মওয়্যার যুক্ত করে বাগ পরীক্ষা ও কর্মক্ষমতা যাচাই।',
  },
  {
    num: 6,
    title: 'ডেপ্লয়মেন্ট',
    eng: 'Deployment',
    detail: 'চূড়ান্ত ফার্মওয়্যার ফ্ল্যাশ করে বাস্তব পরিবেশে সিস্টেম চালু বা সরবরাহ করা।',
  },
  {
    num: 7,
    title: 'রক্ষণাবেক্ষণ ও আপডেট',
    eng: 'Maintenance & Update',
    detail: 'ব্যবহারকালে ধরা পড়া বাগ ঠিক করা ও নতুন ফিচারসহ ফার্মওয়্যার আপডেট।',
  },
];

const BUILD_STAGES = [
  {
    id: 'source',
    label: 'Source (.c/.asm)',
    tool: 'Code Editor / IDE',
    input: 'মানব-পাঠযোগ্য C বা Assembly কোড',
    output: 'main.c / app.asm',
    desc: 'ডেভেলপার পেরিফেরাল ও লজিক নিয়ন্ত্রণের জন্য মূল সোর্স কোড লেখেন।',
  },
  {
    id: 'compile',
    label: 'Compiler / Assembler',
    tool: 'GCC / XC8 / SDCC',
    input: 'main.c সোর্স ফাইল',
    output: 'main.o / main.obj (Object File)',
    desc: 'উচ্চ স্তরের কোডকে মেশিন-স্তরের অবজেক্ট ফাইলে অনুবাদ করে।',
  },
  {
    id: 'link',
    label: 'Linker + Relocater',
    tool: 'GNU Linker (ld)',
    input: 'অবজেক্ট ফাইল (.o) + লাইব্রেরি',
    output: 'app.elf / Executable Binary',
    desc: 'সব অবজেক্ট ফাইল জুড়ে মেমরি অ্যাড্রেস নির্ধারণ করে এক্সিকিউটেবল বানায়।',
  },
  {
    id: 'hex',
    label: 'HEX / BIN ফরম্যাট',
    tool: 'objcopy / HEX Converter',
    input: 'Executable Binary',
    output: 'firmware.hex / firmware.bin',
    desc: 'মাইক্রোকন্ট্রোলারের ফ্ল্যাশ মেমরিতে আপলোড উপযোগী Intel HEX ফরম্যাট তৈরি করে।',
  },
  {
    id: 'flash',
    label: 'Flasher → MCU',
    tool: 'ST-Link / PICkit / AVRDUDE',
    input: 'firmware.hex (JTAG/SWD/ICSP)',
    output: 'MCU Flash Memory-তে সঞ্চিত',
    desc: 'হার্ডওয়্যার প্রোগ্রামার দিয়ে কোড সরাসরি মাইক্রোকন্ট্রোলারে আপলোড ও ডিবাগ করা হয়।',
  },
];

const HW_SW_TOOLS = [
  {
    id: 'flasher',
    name: 'ফ্ল্যাশার (Flasher)',
    role: 'কোড আপলোড করে (Upload)',
    desc: 'কম্পিউটার থেকে তৈরি হওয়া .hex/.bin ফার্মওয়্যার সরাসরি মাইক্রোকন্ট্রোলারের ফ্ল্যাশ মেমরিতে আপলোড করে।',
    examples: 'ST-Link Utility, AVRDUDE, Segger J-Flash',
    color: '#2dd4bf',
  },
  {
    id: 'debugger',
    name: 'ডিবাগার (Debugger)',
    role: 'চলন্ত কোডের ভুল ধরে (Debug)',
    desc: 'প্রোগ্রাম চলার সময় Breakpoint সেট করে, লাইন বাই লাইন চালিয়ে ভেরিয়েবল ও রেজিস্টার পরীক্ষা করে ত্রুটি সংশোধন করে।',
    examples: 'Segger J-Link, ST-Link, PICkit, JTAG/SWD',
    color: '#f6c64f',
  },
  {
    id: 'emulator',
    name: 'ইমুলেটর (Emulator)',
    role: 'ভার্চুয়াল হার্ডওয়্যার অনুকরণ করে',
    desc: 'আসল চিপ বা সার্কিট ছাড়াই হোস্ট কম্পিউটারে পুরো MCU পরিবেশের হুবহু অনুকরণ করে সফটওয়্যার টেস্ট ও প্রোফাইলিং করতে দেয়।',
    examples: 'QEMU, In-Circuit Emulator (ICE)',
    color: '#9fb0e3',
  },
];

export function EmbeddedLifecycleLab() {
  const [tab, setTab] = useState<TEmbTab>('esdlc');
  const [stepIdx, setStepIdx] = useState(0);
  const [buildIdx, setBuildIdx] = useState(0);
  const [toolIdx, setToolIdx] = useState(0);

  const activeStep = ESDLC_STEPS[stepIdx];
  const activeBuild = BUILD_STAGES[buildIdx];
  const activeTool = HW_SW_TOOLS[toolIdx];

  return (
    <div className="figure-frame rounded-xl border border-border bg-card p-4 sm:p-7 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[15px] font-bold text-accent">অধ্যায় ৩ · ইন্টারেক্টিভ ডেভেলপমেন্ট ল্যাব</p>
          <h4 className="text-xl sm:text-2xl font-bold mt-0.5">
            ESDLC লাইফ সাইকেল · সফটওয়্যার বিল্ড পাইপলাইন ও টুলস
          </h4>
          <p className="text-base text-muted-foreground mt-0.5">
            সোর্স কোড থেকে কীভাবে ধাপে ধাপে .HEX তৈরি হয়ে চিপে ফ্ল্যাশ হয় এবং লাইফ সাইকেলের ৭টি ধাপ ক্লিক করে দেখো।
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'esdlc', label: 'ESDLC ৭ ধাপ' },
            { id: 'build', label: 'বিল্ড পাইপলাইন' },
            { id: 'tools', label: 'Flasher · Debugger · Emulator' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id as TEmbTab)}
              className={`rounded border px-3 py-1.5 text-[14px] font-semibold transition ${
                tab === t.id
                  ? 'border-accent bg-accent text-white'
                  : 'border-border bg-background text-foreground hover:bg-surface-inset'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab 1: ESDLC 7 Steps */}
      {tab === 'esdlc' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div
            className="lg:col-span-7 rounded-lg p-4 sm:p-5 flex flex-col justify-between text-[#f5efe2]"
            style={{ backgroundColor: 'var(--stage-bg)' }}
          >
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {ESDLC_STEPS.map((st, idx) => (
                <button
                  key={st.num}
                  type="button"
                  onClick={() => setStepIdx(idx)}
                  className={`rounded-lg border p-2.5 text-left transition ${
                    stepIdx === idx
                      ? 'border-[#f6c64f] bg-[#f6c64f] text-[#131a3a] font-bold shadow'
                      : idx < stepIdx
                        ? 'border-[#2dd4bf]/60 bg-[#0f766e]/25 text-[#f5efe2]'
                        : 'border-white/20 bg-white/5 text-[#f5efe2]/85 hover:bg-white/10'
                  }`}
                >
                  <span className="block font-mono text-[12px] opacity-80">ধাপ {st.num}</span>
                  <span className="block text-[13.5px] leading-snug">{st.title}</span>
                </button>
              ))}
            </div>

            <div className="mt-4 flex items-center justify-between gap-2 pt-3 border-t border-white/15">
              <button
                type="button"
                onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
                disabled={stepIdx === 0}
                className="inline-flex items-center gap-1 rounded border border-white/25 px-3 py-1.5 text-[13.5px] font-semibold disabled:opacity-40 hover:bg-white/10"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>পূর্ববর্তী</span>
              </button>
              <span className="font-mono text-[13px] text-[#f6c64f]">
                ধাপ {activeStep.num} / ৭
              </span>
              <button
                type="button"
                onClick={() => setStepIdx((i) => Math.min(ESDLC_STEPS.length - 1, i + 1))}
                disabled={stepIdx === ESDLC_STEPS.length - 1}
                className="inline-flex items-center gap-1 rounded bg-[#2dd4bf] px-3 py-1.5 text-[13.5px] font-bold text-[#131a3a] disabled:opacity-40"
              >
                <span>পরবর্তী</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-lg border border-border bg-background p-4 sm:p-5 space-y-2.5 text-[15px]">
            <p className="text-[13.5px] font-mono text-accent font-bold">{activeStep.eng}</p>
            <h5 className="text-lg font-bold">
              ধাপ {activeStep.num}: {activeStep.title}
            </h5>
            <p className="text-foreground/90 leading-relaxed">{activeStep.detail}</p>
            <div className="rounded-md bg-surface-inset p-3 text-[14px]">
              <strong>পরীক্ষার ক্রম টিপস:</strong> বইয়ের তালিকা অনুযায়ী ৩ নম্বর ধাপে হার্ডওয়্যার ডিজাইন ও ৪ নম্বর ধাপে সফটওয়্যার ডিজাইন লিখবে।
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Build Pipeline */}
      {tab === 'build' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            {BUILD_STAGES.map((st, idx) => (
              <React.Fragment key={st.id}>
                <button
                  type="button"
                  onClick={() => setBuildIdx(idx)}
                  className={`rounded-lg border px-3 py-2 text-[14px] font-semibold transition ${
                    buildIdx === idx
                      ? 'border-accent bg-accent text-white shadow-sm'
                      : 'border-border bg-background text-foreground hover:bg-surface-inset'
                  }`}
                >
                  {idx + 1}. {st.label}
                </button>
                {idx < BUILD_STAGES.length - 1 && (
                  <span className="text-muted-foreground font-bold">→</span>
                )}
              </React.Fragment>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 rounded-lg border border-border bg-background p-4 sm:p-5 text-[15px]">
            <div>
              <p className="text-[13px] font-bold text-muted-foreground">ব্যবহৃত টুল</p>
              <p className="font-bold text-foreground mt-0.5">{activeBuild.tool}</p>
              <p className="text-[14px] text-muted-foreground mt-2">{activeBuild.desc}</p>
            </div>
            <div className="rounded-md bg-surface-inset p-3">
              <p className="text-[13px] font-bold text-teal">ইনপুট</p>
              <p className="font-mono text-[14px] mt-1">{activeBuild.input}</p>
            </div>
            <div className="rounded-md bg-surface-inset p-3">
              <p className="text-[13px] font-bold text-accent">আউটপুট</p>
              <p className="font-mono text-[14px] mt-1">{activeBuild.output}</p>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Flasher vs Debugger vs Emulator */}
      {tab === 'tools' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-5 flex flex-col gap-2">
            {HW_SW_TOOLS.map((t, i) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setToolIdx(i)}
                className={`text-left rounded-lg border p-3.5 transition ${
                  toolIdx === i
                    ? 'border-accent bg-surface-inset font-semibold'
                    : 'border-border bg-background hover:bg-surface-inset/50'
                }`}
              >
                <p className="font-bold text-base">{t.name}</p>
                <p className="text-[13.5px] text-teal font-semibold">{t.role}</p>
              </button>
            ))}
          </div>

          <div
            className="lg:col-span-7 rounded-lg p-5 flex flex-col justify-between text-[#f5efe2] space-y-4"
            style={{ backgroundColor: 'var(--stage-bg)' }}
          >
            <svg viewBox="0 0 380 120" className="w-full h-28">
              <rect x="20" y="34" width="84" height="50" rx="8" fill="#1f2659" stroke="#9fb0e3" strokeWidth="1.8" />
              <text x="62" y="64" textAnchor="middle" fontSize="12" fill="#f5efe2" fontWeight="700">Host PC / IDE</text>

              <line x1="104" y1="59" x2="148" y2="59" stroke={activeTool.color} strokeWidth="2.5" className="signal-flow" />

              <rect x="148" y="30" width="94" height="58" rx="8" fill={activeTool.color} />
              <text x="195" y="57" textAnchor="middle" fontSize="11.5" fill="#131a3a" fontWeight="800">
                {activeTool.name.split(' ')[0]}
              </text>
              <text x="195" y="73" textAnchor="middle" fontSize="9.5" fill="#131a3a" fontWeight="700">
                {toolIdx === 2 ? 'Virtual CPU' : 'USB / Probe'}
              </text>

              <line x1="242" y1="59" x2="284" y2="59" stroke={activeTool.color} strokeWidth="2.5" className="signal-flow" />

              <rect
                x="284"
                y="34"
                width="82"
                height="50"
                rx="8"
                fill="#1f2659"
                stroke={activeTool.color}
                strokeDasharray={toolIdx === 2 ? '4 3' : undefined}
                strokeWidth="1.8"
              />
              <text x="325" y="57" textAnchor="middle" fontSize="11" fill="#f5efe2" fontWeight="700">
                {toolIdx === 2 ? 'Emulated MCU' : 'Target MCU'}
              </text>
              <text x="325" y="73" textAnchor="middle" fontSize="9" fill="#9fb0e3">
                {toolIdx === 0 ? 'Flash Write' : toolIdx === 1 ? 'Breakpoint' : 'No Hardware'}
              </text>
            </svg>

            <div className="space-y-1 text-[14.5px]">
              <p className="font-bold text-[#f6c64f]">{activeTool.name} — {activeTool.role}</p>
              <p>{activeTool.desc}</p>
              <p className="font-mono text-[13px] text-[#2dd4bf]">উদাহরণ: {activeTool.examples}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
