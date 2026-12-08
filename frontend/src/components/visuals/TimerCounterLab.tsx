'use client';

import React, { useState } from 'react';
import { Plus, RotateCcw } from 'lucide-react';

type TTimerId = 'timer0' | 'timer1' | 'timer2';
type TTimerMode = 'timer' | 'counter';

const TIMERS: Record<
  TTimerId,
  {
    name: string;
    bits: number;
    maxCount: number;
    maxHex: string;
    flag: string;
    prescalerNote: string;
  }
> = {
  timer0: {
    name: 'Timer0 (TMR0)',
    bits: 8,
    maxCount: 256,
    maxHex: 'FFh (255)',
    flag: 'TMR0IF (T0IF)',
    prescalerNote: '৮-বিট প্রোগ্রামেবল (OPTION_REG)',
  },
  timer1: {
    name: 'Timer1 (TMR1H:TMR1L)',
    bits: 16,
    maxCount: 65536,
    maxHex: 'FFFFh (65535)',
    flag: 'TMR1IF',
    prescalerNote: 'সর্বোচ্চ ১:৮ প্রিস্কেলার',
  },
  timer2: {
    name: 'Timer2 (TMR2)',
    bits: 8,
    maxCount: 256,
    maxHex: 'FFh (255)',
    flag: 'TMR2IF',
    prescalerNote: 'প্রিস্কেলার/পোস্টস্কেলার ১:১৬ পর্যন্ত',
  },
};

export function TimerCounterLab() {
  const [timerId, setTimerId] = useState<TTimerId>('timer0');
  const [mode, setMode] = useState<TTimerMode>('timer');
  const [foscMhz, setFoscMhz] = useState<number>(11.0592);
  const [prescaler, setPrescaler] = useState<number>(256);
  const [pulseCount, setPulseCount] = useState<number>(192);

  const spec = TIMERS[timerId];
  const fTimerMhz = foscMhz / 4; // PIC instruction clock Fosc/4
  const overflowMs = (spec.maxCount * prescaler) / (fTimerMhz * 1000);
  const loopsFor1Sec = Math.max(1, Math.round(1000 / overflowMs));

  const currentRegVal =
    timerId === 'timer1'
      ? Math.round((pulseCount / 256) * 65535)
      : Math.min(255, pulseCount);
  const isOverflow = pulseCount >= 256;
  const fillPercent = Math.min(100, Math.round((pulseCount / 256) * 100));

  return (
    <div className="figure-frame rounded-xl border border-border bg-card p-4 sm:p-7 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[15px] font-bold text-accent">অধ্যায় ৪ · ইন্টারেক্টিভ টাইমার ও কাউন্টার ল্যাব</p>
          <h4 className="text-xl sm:text-2xl font-bold mt-0.5">
            PIC16F877A Timer/Counter · Prescaler ও ১ সেকেন্ড ডিলে ক্যালকুলেটর
          </h4>
          <p className="text-base text-muted-foreground mt-0.5">
            টাইমার মোড (অভ্যন্তরীণ ক্লক) বনাম কাউন্টার মোড (বাহ্যিক পিন পালস) এবং Prescaler বদলে ওভারফ্লো সময় দেখো।
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(['timer0', 'timer1', 'timer2'] as TTimerId[]).map((id) => (
            <button
              key={id}
              type="button"
              onClick={() => {
                setTimerId(id);
                if (id === 'timer1' && prescaler > 8) setPrescaler(8);
              }}
              className={`rounded border px-3 py-1.5 text-[14px] font-semibold transition ${
                timerId === id
                  ? 'border-accent bg-accent text-white'
                  : 'border-border bg-background text-foreground hover:bg-surface-inset'
              }`}
            >
              {TIMERS[id].name.split(' ')[0]} ({TIMERS[id].bits}-bit)
            </button>
          ))}
        </div>
      </div>

      {/* Controls Bar */}
      <div className="flex flex-wrap items-center gap-3 rounded-lg border border-border bg-background p-3.5 text-[14px]">
        <div className="flex items-center gap-1.5">
          <span className="font-bold text-muted-foreground">মোড:</span>
          <button
            type="button"
            onClick={() => setMode('timer')}
            className={`rounded px-2.5 py-1 font-semibold transition ${
              mode === 'timer' ? 'bg-teal text-white' : 'bg-surface-inset text-foreground'
            }`}
          >
            Timer (অভ্যন্তরীণ ক্লক)
          </button>
          <button
            type="button"
            onClick={() => setMode('counter')}
            className={`rounded px-2.5 py-1 font-semibold transition ${
              mode === 'counter' ? 'bg-ochre text-white' : 'bg-surface-inset text-foreground'
            }`}
          >
            Counter (বাহ্যিক পিন)
          </button>
        </div>

        {mode === 'timer' && (
          <div className="flex items-center gap-1.5">
            <span className="font-bold text-muted-foreground">Crystal Fosc:</span>
            {[4, 8, 11.0592, 20].map((mhz) => (
              <button
                key={mhz}
                type="button"
                onClick={() => setFoscMhz(mhz)}
                className={`rounded border px-2 py-0.5 font-mono text-[13px] ${
                  foscMhz === mhz
                    ? 'border-accent bg-accent text-white font-bold'
                    : 'border-border bg-card'
                }`}
              >
                {mhz}M
              </button>
            ))}
          </div>
        )}

        <div className="flex items-center gap-1.5">
          <span className="font-bold text-muted-foreground">Prescaler:</span>
          {[2, 8, 64, 256]
            .filter((p) => (timerId === 'timer1' ? p <= 8 : true))
            .map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPrescaler(p)}
                className={`rounded border px-2 py-0.5 font-mono text-[13px] ${
                  prescaler === p
                    ? 'border-teal bg-teal text-white font-bold'
                    : 'border-border bg-card'
                }`}
              >
                1:{p}
              </button>
            ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* SVG Pipeline */}
        <div
          className="lg:col-span-7 rounded-lg p-4 sm:p-5 flex flex-col justify-between text-[#f5efe2] space-y-3"
          style={{ backgroundColor: 'var(--stage-bg)' }}
        >
          <svg viewBox="0 0 420 175" className="w-full h-44">
            {/* Two clock inputs into MUX */}
            <rect
              x="14"
              y="24"
              width="98"
              height="38"
              rx="6"
              fill={mode === 'timer' ? '#0f766e' : '#1f2659'}
              stroke={mode === 'timer' ? '#2dd4bf' : '#64748b'}
              strokeWidth="1.8"
            />
            <text x="63" y="42" textAnchor="middle" fontSize="10" fill="#f5efe2" fontWeight="700">Internal Clock</text>
            <text x="63" y="55" textAnchor="middle" fontSize="9.5" fill="#2dd4bf">Fosc/4 = {fTimerMhz.toFixed(2)} MHz</text>

            <rect
              x="14"
              y="98"
              width="98"
              height="38"
              rx="6"
              fill={mode === 'counter' ? '#b07806' : '#1f2659'}
              stroke={mode === 'counter' ? '#f6c64f' : '#64748b'}
              strokeWidth="1.8"
            />
            <text x="63" y="116" textAnchor="middle" fontSize="10" fill="#f5efe2" fontWeight="700">External Pin</text>
            <text x="63" y="129" textAnchor="middle" fontSize="9.5" fill="#f6c64f">T0CKI / RC0 পালস</text>

            {/* MUX lines */}
            <line
              x1="112"
              y1="43"
              x2="146"
              y2="72"
              stroke={mode === 'timer' ? '#2dd4bf' : '#475569'}
              strokeWidth={mode === 'timer' ? '2.8' : '1.5'}
              className={mode === 'timer' ? 'signal-flow' : ''}
            />
            <line
              x1="112"
              y1="117"
              x2="146"
              y2="88"
              stroke={mode === 'counter' ? '#f6c64f' : '#475569'}
              strokeWidth={mode === 'counter' ? '2.8' : '1.5'}
              className={mode === 'counter' ? 'signal-flow' : ''}
            />

            {/* MUX Box */}
            <polygon points="146,56 178,66 178,94 146,104" fill="#1f2659" stroke="#f6c64f" strokeWidth="1.8" />
            <text x="162" y="84" textAnchor="middle" fontSize="10" fill="#f6c64f" fontWeight="800">MUX</text>

            <line x1="178" y1="80" x2="202" y2="80" stroke="#f6c64f" strokeWidth="2.5" className="signal-flow" />

            {/* Prescaler */}
            <rect x="202" y="54" width="78" height="52" rx="6" fill="#1f2659" stroke="#2dd4bf" strokeWidth="1.8" />
            <text x="241" y="75" textAnchor="middle" fontSize="10" fill="#2dd4bf" fontWeight="700">Prescaler</text>
            <text x="241" y="93" textAnchor="middle" fontSize="12" fill="#f5efe2" fontWeight="800">÷ {prescaler}</text>

            <line x1="280" y1="80" x2="306" y2="80" stroke="#2dd4bf" strokeWidth="2.5" className="signal-flow" />

            {/* Main Counter Register */}
            <rect
              x="306"
              y="46"
              width="102"
              height="68"
              rx="8"
              fill={isOverflow ? '#b3322b' : '#1f2659'}
              stroke={isOverflow ? '#fca5a5' : '#f6c64f'}
              strokeWidth="2"
            />
            <text x="357" y="68" textAnchor="middle" fontSize="10.5" fill="#f6c64f" fontWeight="700">
              {spec.name.split(' ')[0]} ({spec.bits}-bit)
            </text>
            <text x="357" y="87" textAnchor="middle" fontSize="13" fill="#ffffff" fontWeight="800">
              {isOverflow ? 'OVERFLOW!' : `${currentRegVal}`}
            </text>
            <text x="357" y="104" textAnchor="middle" fontSize="9.5" fill={isOverflow ? '#fca5a5' : '#2dd4bf'}>
              {spec.flag} = {isOverflow ? '1' : '0'}
            </text>

            <text x="210" y="160" textAnchor="middle" fontSize="11" fill="#f5efe2">
              {mode === 'timer'
                ? `টাইমার মোড: অভ্যন্তরীণ ক্লক ÷ ${prescaler} হয়ে রেজিস্টারে গণনা চলছে`
                : 'কাউন্টার মোড: বাইরের পিন (বাটন/সেন্সর) থেকে পালস এলে রেজিস্টার বাড়ছে'}
            </text>
          </svg>

          {/* Interactive Register Fill Bar */}
          <div className="space-y-2 rounded-md bg-black/25 p-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-[13.5px]">
              <span>
                রেজিস্টার গণনা ({currentRegVal} / {spec.maxCount - 1}) · ফ্ল্যাগ:{' '}
                <strong className={isOverflow ? 'text-[#fca5a5]' : 'text-[#2dd4bf]'}>
                  {spec.flag} = {isOverflow ? '1' : '0'}
                </strong>
              </span>
              <div className="flex gap-1.5">
                <button
                  type="button"
                  onClick={() => setPulseCount((c) => Math.min(256, c + 32))}
                  className="inline-flex items-center gap-1 rounded bg-[#2dd4bf] px-2.5 py-1 text-[12.5px] font-bold text-[#131a3a]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  <span>{mode === 'timer' ? '+৩২ ক্লক পালস' : '+৩২ বাটন পালস'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPulseCount(0)}
                  className="inline-flex items-center gap-1 rounded border border-white/25 px-2.5 py-1 text-[12.5px] hover:bg-white/10"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>ক্লিয়ার</span>
                </button>
              </div>
            </div>
            <div className="h-3 w-full rounded-full bg-white/15 overflow-hidden">
              <div
                className={`h-full transition-all duration-300 ${isOverflow ? 'bg-[#fca5a5]' : 'bg-[#2dd4bf]'}`}
                style={{ width: `${fillPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Live Specs & Book Math */}
        <div className="lg:col-span-5 rounded-lg border border-border bg-background p-4 sm:p-5 space-y-3 text-[15px]">
          <h5 className="text-lg font-bold">{spec.name}-এর লাইভ হিসাব</h5>
          <dl className="space-y-2">
            <div>
              <dt className="text-[13px] font-bold text-muted-foreground">সর্বোচ্চ গণনা ও প্রিস্কেলার</dt>
              <dd>00h থেকে {spec.maxHex} · {spec.prescalerNote}</dd>
            </div>
            {mode === 'timer' ? (
              <>
                <div>
                  <dt className="text-[13px] font-bold text-muted-foreground">১টি ওভারফ্লো হতে সময়</dt>
                  <dd className="font-mono font-bold text-teal text-lg">
                    {overflowMs.toFixed(2)} ms
                  </dd>
                </div>
                <div className="rounded-md bg-surface-inset p-3 text-[14px]">
                  <strong>১ সেকেন্ড ডিলে তৈরি করতে:</strong> এই সেটিংসে প্রায়{' '}
                  <strong className="text-accent font-mono">{loopsFor1Sec} বার</strong> ওভারফ্লো লুপ চালাতে হবে।
                  {timerId === 'timer0' && foscMhz === 11.0592 && prescaler === 256 && (
                    <span className="block mt-1 text-teal font-semibold">
                      ✓ এটিই বইয়ের ৪.৪ প্রোগ্রামের আসল হিসাব (for i &lt; 42 ≈ 1 sec)!
                    </span>
                  )}
                </div>
              </>
            ) : (
              <div className="rounded-md bg-surface-inset p-3 text-[14px]">
                <strong>Counter মোড:</strong> বাইরের পিনের প্রতিটি পালসে রেজিস্টার +১ বাড়ে। যেমন পুশ বাটন, সেন্সর বা এনকোডার পালস গোনার জন্য ব্যবহৃত হয়।
              </div>
            )}
          </dl>
        </div>
      </div>
    </div>
  );
}
