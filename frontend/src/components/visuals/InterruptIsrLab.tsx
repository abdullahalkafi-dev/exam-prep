'use client';

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

type TIntSourceId = 'ext' | 'timer0' | 'uart';
type TCodeLang = 'avr' | 'arm' | 'pic';

const INT_SOURCES: Record<
  TIntSourceId,
  {
    name: string;
    flagBit: string;
    ieBit: string;
    needsPeie: boolean;
    triggerExample: string;
  }
> = {
  ext: {
    name: 'RB0/INT (External)',
    flagBit: 'INTF',
    ieBit: 'INTE',
    needsPeie: false,
    triggerExample: 'পুশ বাটন প্রেস (পিন ৩৩)',
  },
  timer0: {
    name: 'Timer0 Overflow',
    flagBit: 'T0IF',
    ieBit: 'T0IE',
    needsPeie: false,
    triggerExample: 'Timer0 255 → 0 ওভারফ্লো',
  },
  uart: {
    name: 'USART Rx (Serial)',
    flagBit: 'RCIF',
    ieBit: 'RCIE',
    needsPeie: true,
    triggerExample: 'সিরিয়াল ডাটা RCREG-এ গ্রহণ',
  },
};

const ISR_STEPS = [
  { step: 1, title: 'ইন্টারাপ্ট সংঘটন', desc: 'হার্ডওয়্যার ইভেন্ট (যেমন বাটন চাপা বা টাইমার ওভারফ্লো) ঘটে।' },
  { step: 2, title: 'সংকেত প্রেরণ (IRQ)', desc: 'ডিভাইস সিপিইউ-তে IRQ পাঠায় এবং সংশ্লিষ্ট Flag বিট ১ হয়ে যায়।' },
  { step: 3, title: 'ইন্টারাপ্ট চেকিং', desc: 'CPU যাচাই করে Flag = 1 এবং নির্ধারিত Enable, PEIE (প্রয়োজনে) ও GIE = 1 আছে কি না।' },
  { step: 4, title: 'বর্তমান কার্যক্রম সংরক্ষণ', desc: 'মূল প্রোগ্রামের ঠিকানা (PC) ও রেজিস্টারগুলো স্ট্যাকে নিরাপদে রাখা হয়।' },
  { step: 5, title: 'ভেক্টর টেবিল লুকআপ', desc: 'ভেক্টর টেবিল থেকে ISR-এর মেমরি ঠিকানায় (PIC16-তে 0004h) জাম্প করে।' },
  { step: 6, title: 'ISR সম্পাদন', desc: 'Interrupt Service Routine চালিয়ে জরুরি কাজ সম্পন্ন করা হয়।' },
  { step: 7, title: 'ফ্ল্যাগ ক্লিয়ার', desc: 'Flag বিট ০ করা হয় যাতে একই ইন্টারাপ্ট অকারণে বারবার না ঘটে।' },
  { step: 8, title: 'কার্যক্রম পুনরুদ্ধার', desc: 'স্ট্যাক থেকে আগের Program Counter (PC) ও রেজিস্টার ফেরত আনা হয়।' },
  { step: 9, title: 'মূল প্রোগ্রামে প্রত্যাবর্তন', desc: 'RETFIE/RETI নির্দেশে ঠিক যেখান থেকে থেমেছিল সেখান থেকে প্রোগ্রাম আবার চলে।' },
];

const CODE_EXAMPLES: Record<TCodeLang, { label: string; enable: string; disable: string }> = {
  avr: {
    label: 'AVR (ATmega)',
    enable: 'sei();                    // Global Enable\nTIMSK |= (1 << TOIE0);    // Timer0 Enable',
    disable: 'cli();                    // Global Disable\nTIMSK &= ~(1 << TOIE0);   // Timer0 Disable',
  },
  arm: {
    label: 'ARM Cortex-M',
    enable: '__enable_irq();                 // Global IRQ Enable\nNVIC_EnableIRQ(USART1_IRQn);    // USART1 Enable',
    disable: '__disable_irq();                // Global IRQ Disable\nNVIC_DisableIRQ(USART1_IRQn);   // USART1 Disable',
  },
  pic: {
    label: 'PIC16F877A',
    enable: 'GIE = 1;  PEIE = 1;       // Global + Peripheral\nTMR0IE = 1;               // Timer0 Enable',
    disable: 'GIE = 0;                  // Global Disable\nTMR0IE = 0;               // Timer0 Disable',
  },
};

export function InterruptIsrLab() {
  const [sourceId, setSourceId] = useState<TIntSourceId>('ext');
  const [gie, setGie] = useState(true);
  const [peie, setPeie] = useState(true);
  const [localIe, setLocalIe] = useState(true);
  const [simStep, setSimStep] = useState(3);
  const [codeLang, setCodeLang] = useState<TCodeLang>('avr');

  const src = INT_SOURCES[sourceId];
  const canExecuteIsr = localIe && gie && (!src.needsPeie || peie);
  const isBlockedAtCheck = simStep >= 3 && !canExecuteIsr;
  const activeStepObj = ISR_STEPS[simStep - 1];

  return (
    <div className="figure-frame rounded-xl border border-border bg-card p-4 sm:p-7 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[15px] font-bold text-accent">অধ্যায় ৫ · ইন্টারেক্টিভ ইন্টারাপ্ট ও ISR ল্যাব</p>
          <h4 className="text-xl sm:text-2xl font-bold mt-0.5">
            Interrupt Gate (GIE · PEIE · IE) ও ৯-ধাপের ISR সিমুলেটর
          </h4>
          <p className="text-base text-muted-foreground mt-0.5">
            GIE বা নির্দিষ্ট IE বিট অন/অফ করে দেখো কীভাবে হার্ডওয়্যার গেট ইন্টারাপ্টকে ভেক্টর 0004h-এ যেতে দেয় বা আটকে দেয়।
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(['ext', 'timer0', 'uart'] as TIntSourceId[]).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => setSourceId(id)}
              className={`rounded border px-3 py-1.5 text-[14px] font-semibold transition ${
                sourceId === id
                  ? 'border-accent bg-accent text-white'
                  : 'border-border bg-background text-foreground hover:bg-surface-inset'
              }`}
            >
              {INT_SOURCES[id].name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Gate & Control Stage */}
        <div
          className="lg:col-span-7 rounded-lg p-4 sm:p-5 flex flex-col justify-between text-[#f5efe2] space-y-4"
          style={{ backgroundColor: 'var(--stage-bg)' }}
        >
          {/* Toggle switches */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setLocalIe((v) => !v)}
              className={`rounded-md border px-3 py-1.5 text-[13px] font-bold transition ${
                localIe
                  ? 'border-[#2dd4bf] bg-[#2dd4bf] text-[#131a3a]'
                  : 'border-[#fca5a5]/60 bg-[#7f1d1d]/60 text-[#fca5a5]'
              }`}
            >
              {src.ieBit} = {localIe ? '1 (Enable)' : '0 (Mask)'}
            </button>

            {src.needsPeie && (
              <button
                type="button"
                onClick={() => setPeie((v) => !v)}
                className={`rounded-md border px-3 py-1.5 text-[13px] font-bold transition ${
                  peie
                    ? 'border-[#2dd4bf] bg-[#2dd4bf] text-[#131a3a]'
                    : 'border-[#fca5a5]/60 bg-[#7f1d1d]/60 text-[#fca5a5]'
                }`}
              >
                PEIE = {peie ? '1 (Enable)' : '0 (Off)'}
              </button>
            )}

            <button
              type="button"
              onClick={() => setGie((v) => !v)}
              className={`rounded-md border px-3 py-1.5 text-[13px] font-bold transition ${
                gie
                  ? 'border-[#f6c64f] bg-[#f6c64f] text-[#131a3a]'
                  : 'border-[#fca5a5]/60 bg-[#7f1d1d]/60 text-[#fca5a5]'
              }`}
            >
              GIE = {gie ? '1 (Global On)' : '0 (Global Off)'}
            </button>
          </div>

          {/* Gate SVG */}
          <svg viewBox="0 0 420 135" className="w-full h-36">
            <rect x="12" y="20" width="94" height="36" rx="6" fill="#1f2659" stroke="#2dd4bf" strokeWidth="1.6" />
            <text x="59" y="36" textAnchor="middle" fontSize="10" fill="#2dd4bf" fontWeight="700">{src.flagBit} = 1</text>
            <text x="59" y="49" textAnchor="middle" fontSize="8.5" fill="#f5efe2">{src.triggerExample}</text>

            <rect
              x="12"
              y="74"
              width="94"
              height="36"
              rx="6"
              fill={localIe ? '#0f766e' : '#7f1d1d'}
              fillOpacity="0.45"
              stroke={localIe ? '#2dd4bf' : '#fca5a5'}
              strokeWidth="1.6"
            />
            <text x="59" y="96" textAnchor="middle" fontSize="11" fill="#f5efe2" fontWeight="700">
              {src.ieBit} = {localIe ? '1' : '0'}
            </text>

            <line x1="106" y1="38" x2="146" y2="56" stroke="#2dd4bf" strokeWidth="2" />
            <line x1="106" y1="92" x2="146" y2="74" stroke={localIe ? '#2dd4bf' : '#fca5a5'} strokeWidth="2" />

            {/* AND Gate 1 */}
            <rect x="146" y="44" width="56" height="42" rx="6" fill="#1f2659" stroke="#f6c64f" strokeWidth="1.6" />
            <text x="174" y="69" textAnchor="middle" fontSize="11" fill="#f6c64f" fontWeight="800">AND</text>

            <line
              x1="202"
              y1="65"
              x2="246"
              y2="65"
              stroke={localIe && (!src.needsPeie || peie) ? '#2dd4bf' : '#fca5a5'}
              strokeWidth="2.4"
              className={localIe && (!src.needsPeie || peie) ? 'signal-flow' : ''}
            />

            {/* Global Gate (GIE) */}
            <rect
              x="246"
              y="40"
              width="72"
              height="50"
              rx="8"
              fill={canExecuteIsr ? '#0f766e' : '#7f1d1d'}
              fillOpacity="0.45"
              stroke={canExecuteIsr ? '#2dd4bf' : '#fca5a5'}
              strokeWidth="2"
            />
            <text x="282" y="61" textAnchor="middle" fontSize="10" fill="#f6c64f" fontWeight="800">GIE Gate</text>
            <text x="282" y="77" textAnchor="middle" fontSize="10" fill="#f5efe2">
              {src.needsPeie ? `PEIE=${peie ? 1 : 0}, GIE=${gie ? 1 : 0}` : `GIE=${gie ? 1 : 0}`}
            </text>

            <line
              x1="318"
              y1="65"
              x2="348"
              y2="65"
              stroke={canExecuteIsr ? '#2dd4bf' : '#fca5a5'}
              strokeWidth="2.8"
              className={canExecuteIsr ? 'signal-flow' : ''}
            />

            {/* Vector Target */}
            <rect
              x="348"
              y="38"
              width="62"
              height="54"
              rx="8"
              fill={canExecuteIsr ? '#2dd4bf' : '#1f2659'}
              stroke={canExecuteIsr ? '#2dd4bf' : '#fca5a5'}
              strokeWidth="1.8"
            />
            <text x="379" y="61" textAnchor="middle" fontSize="11" fill={canExecuteIsr ? '#131a3a' : '#fca5a5'} fontWeight="800">
              {canExecuteIsr ? '0004h' : 'BLOCKED'}
            </text>
            <text x="379" y="77" textAnchor="middle" fontSize="9" fill={canExecuteIsr ? '#131a3a' : '#f5efe2'}>
              {canExecuteIsr ? 'ISR Run' : 'ISR স্থগিত'}
            </text>
          </svg>

          {/* 9-Step Stepper Controls */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/15">
            <button
              type="button"
              onClick={() => setSimStep((s) => Math.max(1, s - 1))}
              disabled={simStep === 1}
              className="inline-flex items-center gap-1 rounded border border-white/25 px-3 py-1.5 text-[13.5px] disabled:opacity-40 hover:bg-white/10"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>ধাপ পিছনে</span>
            </button>
            <span className="font-mono text-[13px] text-[#f6c64f]">
              ধাপ {simStep} / ৯ — {activeStepObj.title}
            </span>
            <button
              type="button"
              onClick={() => setSimStep((s) => Math.min(9, s + 1))}
              disabled={simStep === 9 || (simStep === 3 && !canExecuteIsr)}
              className="inline-flex items-center gap-1 rounded bg-[#2dd4bf] px-3 py-1.5 text-[13.5px] font-bold text-[#131a3a] disabled:opacity-40"
            >
              <span>পরবর্তী ধাপ</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Right Inspector & Code Switcher */}
        <div className="lg:col-span-5 rounded-lg border border-border bg-background p-4 sm:p-5 space-y-4 text-[15px]">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-bold text-accent">ধাপ {activeStepObj.step} / ৯</span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[12px] font-bold ${
                  canExecuteIsr ? 'bg-teal text-white' : 'bg-accent text-white'
                }`}
              >
                {canExecuteIsr ? 'ISR অনুমোদিত' : 'মাস্ক/ব্লক করা আছে'}
              </span>
            </div>
            <h5 className="text-lg font-bold">{activeStepObj.title}</h5>
            <p className="text-foreground/90 leading-relaxed">{activeStepObj.desc}</p>
            {isBlockedAtCheck && (
              <p className="rounded-md border border-accent/40 bg-surface-inset p-2.5 text-[13.5px] text-accent font-semibold">
                সতর্কতা: { !gie ? 'GIE = 0' : !localIe ? `${src.ieBit} = 0` : 'PEIE = 0' } থাকায় CPU ধাপ ৩-এ আটকে আছে! বামের সুইচ অন করে পরের ধাপে যাও।
              </p>
            )}
          </div>

          <div className="border-t border-border pt-3 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[13.5px] font-bold text-muted-foreground">Enable / Disable কোড</span>
              <div className="flex gap-1">
                {(['avr', 'arm', 'pic'] as TCodeLang[]).map((l) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => setCodeLang(l)}
                    className={`rounded border px-2 py-0.5 text-[12px] font-semibold ${
                      codeLang === l ? 'border-teal bg-teal text-white' : 'border-border bg-card'
                    }`}
                  >
                    {CODE_EXAMPLES[l].label}
                  </button>
                ))}
              </div>
            </div>
            <pre className="overflow-x-auto rounded-md border border-border bg-surface-inset p-2.5 font-mono text-[12.5px] leading-relaxed">
              {CODE_EXAMPLES[codeLang].enable}
            </pre>
            <pre className="overflow-x-auto rounded-md border border-border bg-surface-inset p-2.5 font-mono text-[12.5px] leading-relaxed">
              {CODE_EXAMPLES[codeLang].disable}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
