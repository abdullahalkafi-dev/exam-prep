'use client';

import React, { useEffect, useState } from 'react';
import { RotateCcw, Play, AlertTriangle } from 'lucide-react';

type TPicTab = 'wdt' | 'pwrt' | 'families';
type TWdtScenario = 'normal' | 'hang';
type TTimeoutAction = 'reset' | 'interrupt';

const PIC_FAMILIES = [
  {
    name: 'Baseline PIC',
    width: '12-bit Instruction',
    series: 'PIC10F / PIC12F / কিছু PIC16',
    desc: 'সহজ ও ছোট কাজ, স্বল্প পিন (৬–২৮ পিন), কম দাম, সেন্সর ও সাধারণ কন্ট্রোল।',
  },
  {
    name: 'Mid-range PIC',
    width: '14-bit Instruction · ৩৫টি কমান্ড',
    series: 'PIC12F / PIC16F (যেমন PIC16F877A)',
    desc: 'সর্বাধিক জনপ্রিয়: ৩৬৮ বাইট পর্যন্ত RAM, ৮-লেভেল স্ট্যাক, ADC, Timer0/1/2 ও USART/SPI/I2C।',
  },
  {
    name: 'Enhanced Mid-range',
    width: '14-bit Enhanced (৪৯টি কমান্ড)',
    series: 'PIC16F1xxx',
    desc: 'অতিরিক্ত পেরিফেরাল, বেশি মেমরি, কম বিদ্যুৎ খরচ ও উন্নত সি কম্পাইলার সাপোর্ট।',
  },
  {
    name: 'PIC 18 সিরিজ',
    width: '16-bit Instruction (৮-বিট ডাটা)',
    series: 'PIC18F452 / PIC18F4550',
    desc: 'উচ্চ গতি (৮০ MHz পর্যন্ত), বড় প্রোগ্রাম মেমরি, High/Low ইন্টারাপ্ট প্রায়োরিটি এবং USB/CAN।',
  },
];

export function PicMcuExplorerLab() {
  const [tab, setTab] = useState<TPicTab>('wdt');
  const [scenario, setScenario] = useState<TWdtScenario>('normal');
  const [timeoutAction, setTimeoutAction] = useState<TTimeoutAction>('reset');
  const [counter, setCounter] = useState<number>(18);
  const [eventLog, setEventLog] = useState<string>(
    'সিস্টেম সচল — সফটওয়্যার নিয়মিত CLRWDT পাঠিয়ে WDT রিস্টার্ট করছে।',
  );
  const [resetFlash, setResetFlash] = useState(false);

  const [pwrtStage, setPwrtStage] = useState<number>(1);
  const [familyIdx, setFamilyIdx] = useState<number>(1);

  useEffect(() => {
    if (tab !== 'wdt') return;
    const timer = setInterval(() => {
      setCounter((prev) => {
        const next = prev - 3;
        if (scenario === 'normal' && next <= 6) {
          setEventLog('CLRWDT কার্যকর! কাউন্টার শূন্যে নামার আগেই ১৮ ms-এ রিস্টার্ট হয়েছে।');
          setResetFlash(false);
          return 18;
        }
        if (next <= 0) {
          setResetFlash(true);
          setEventLog(
            timeoutAction === 'reset'
              ? 'Timeout (0 ms)! সফটওয়্যার হ্যাং শনাক্ত → Watchdog System Reset প্রসেসর চালু করছে!'
              : 'Timeout (0 ms)! Watchdog Interrupt ট্রিগার → ত্রুটি রিকভারি ISR চলছে!',
          );
          return 18;
        }
        setResetFlash(false);
        return next;
      });
    }, 850);
    return () => clearInterval(timer);
  }, [tab, scenario, timeoutAction]);

  const manualKick = () => {
    setCounter(18);
    setResetFlash(false);
    setEventLog('ম্যানুয়াল CLRWDT পাঠানো হয়েছে — WDT কাউন্টার আবার ১৮ ms থেকে গণনা শুরু করেছে।');
  };

  return (
    <div className="figure-frame rounded-xl border border-border bg-card p-4 sm:p-7 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[15px] font-bold text-accent">অধ্যায় ২ · ইন্টারেক্টিভ PIC ও সুরক্ষা ল্যাব</p>
          <h4 className="text-xl sm:text-2xl font-bold mt-0.5">
            Watchdog Timer (WDT) · PWRT/OST ও PIC পরিবার এক্সপ্লোরার
          </h4>
          <p className="text-base text-muted-foreground mt-0.5">
            সফটওয়্যার হ্যাং হলে Watchdog Timer কীভাবে ০-তে নেমে প্রসেসর রিসেট করে তা সরাসরি পর্যবেক্ষণ করো।
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'wdt', label: 'Watchdog Timer ল্যাব' },
            { id: 'pwrt', label: 'PWRT → OST টাইমলাইন' },
            { id: 'families', label: 'PIC ৪ প্রকার' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id as TPicTab)}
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

      {/* Tab 1: Watchdog Timer */}
      {tab === 'wdt' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div
            className="lg:col-span-7 rounded-lg p-4 sm:p-5 flex flex-col justify-between text-[#f5efe2] space-y-3"
            style={{ backgroundColor: 'var(--stage-bg)' }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex rounded-lg border border-white/25 bg-black/25 p-0.5 text-[13px]">
                <button
                  type="button"
                  onClick={() => {
                    setScenario('normal');
                    setCounter(18);
                    setResetFlash(false);
                    setEventLog('স্বাভাবিক প্রোগ্রাম: CLRWDT নিয়মিত সচল আছে।');
                  }}
                  className={`rounded-md px-2.5 py-1 transition ${
                    scenario === 'normal'
                      ? 'bg-[#2dd4bf] text-[#131a3a] font-bold'
                      : 'text-[#f5efe2]/80 hover:bg-white/10'
                  }`}
                >
                  স্বাভাবিক প্রোগ্রাম (CLRWDT)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setScenario('hang');
                    setCounter(15);
                    setResetFlash(false);
                    setEventLog('সফটওয়্যার হ্যাং! অসীম লুপে আটকে যাওয়ায় CLRWDT বন্ধ হয়ে গেছে...');
                  }}
                  className={`rounded-md px-2.5 py-1 transition ${
                    scenario === 'hang'
                      ? 'bg-[#fca5a5] text-[#450a0a] font-bold'
                      : 'text-[#f5efe2]/80 hover:bg-white/10'
                  }`}
                >
                  সফটওয়্যার হ্যাং (অসীম লুপ)
                </button>
              </div>

              <div className="inline-flex rounded-lg border border-white/25 bg-black/25 p-0.5 text-[12px]">
                <button
                  type="button"
                  onClick={() => setTimeoutAction('reset')}
                  className={`rounded-md px-2 py-1 transition ${
                    timeoutAction === 'reset' ? 'bg-[#f6c64f] text-[#1f2659] font-bold' : 'text-[#f5efe2]/80'
                  }`}
                >
                  System Reset
                </button>
                <button
                  type="button"
                  onClick={() => setTimeoutAction('interrupt')}
                  className={`rounded-md px-2 py-1 transition ${
                    timeoutAction === 'interrupt' ? 'bg-[#f6c64f] text-[#1f2659] font-bold' : 'text-[#f5efe2]/80'
                  }`}
                >
                  WDT Interrupt
                </button>
              </div>
            </div>

            <svg viewBox="0 0 420 180" className="w-full h-44">
              {/* Clock */}
              <rect x="16" y="42" width="76" height="44" rx="6" fill="#1f2659" stroke="#9fb0e3" strokeWidth="1.5" />
              <text x="54" y="62" textAnchor="middle" fontSize="11" fill="#9fb0e3" fontWeight="700">WDT Clock</text>
              <text x="54" y="77" textAnchor="middle" fontSize="9.5" fill="#f5efe2">RC ~31 kHz</text>

              <line x1="92" y1="64" x2="128" y2="64" stroke="#9fb0e3" strokeWidth="2.5" className="signal-flow" />

              {/* WDT Counter */}
              <rect
                x="128"
                y="34"
                width="126"
                height="62"
                rx="8"
                fill={resetFlash ? '#b3322b' : '#0f766e'}
                fillOpacity="0.35"
                stroke={resetFlash ? '#fca5a5' : '#2dd4bf'}
                strokeWidth="2.2"
              />
              <text x="191" y="56" textAnchor="middle" fontSize="11" fill="#f5efe2" fontWeight="700">
                WDT Counter
              </text>
              <text x="191" y="79" textAnchor="middle" fontSize="17" fill="#f6c64f" fontWeight="800">
                {counter} ms
              </text>

              {/* Timeout Output */}
              <line
                x1="254"
                y1="64"
                x2="302"
                y2="64"
                stroke={resetFlash ? '#fca5a5' : '#9fb0e3'}
                strokeWidth={resetFlash ? '3.5' : '2'}
                className={resetFlash ? 'signal-flow' : ''}
              />
              <text x="278" y="54" textAnchor="middle" fontSize="9.5" fill={resetFlash ? '#fca5a5' : '#9fb0e3'} fontWeight="700">
                {timeoutAction === 'reset' ? 'RESET' : 'IRQ'}
              </text>

              {/* Processor */}
              <rect
                x="302"
                y="38"
                width="102"
                height="54"
                rx="8"
                fill={scenario === 'hang' && !resetFlash ? '#7f1d1d' : '#1f2659'}
                stroke={resetFlash ? '#fca5a5' : '#f6c64f'}
                strokeWidth="2"
              />
              <text x="353" y="61" textAnchor="middle" fontSize="11.5" fill="#f6c64f" fontWeight="800">
                Processor
              </text>
              <text x="353" y="78" textAnchor="middle" fontSize="9.5" fill="#f5efe2">
                {resetFlash ? 'পুনরায় চালু হচ্ছে!' : scenario === 'hang' ? 'হ্যাং অবস্থা!' : 'স্বাভাবিক কাজ'}
              </text>

              {/* Feedback CLRWDT Line */}
              <path
                d="M 353 92 L 353 136 L 191 136 L 191 96"
                fill="none"
                stroke={scenario === 'normal' ? '#2dd4bf' : '#64748b'}
                strokeWidth="2.5"
                strokeDasharray={scenario === 'normal' ? '6 4' : '3 5'}
                className={scenario === 'normal' ? 'signal-flow' : ''}
              />
              <text x="272" y="154" textAnchor="middle" fontSize="10.5" fill={scenario === 'normal' ? '#2dd4bf' : '#fca5a5'} fontWeight="700">
                {scenario === 'normal'
                  ? 'Software Restart Feedback (CLRWDT সচল)'
                  : 'CLRWDT বন্ধ — কাউন্টার শূন্যে নামলে Timeout!'}
              </text>
            </svg>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-md bg-black/25 px-3 py-2 text-[13.5px]">
              <span className="flex items-center gap-1.5">
                {resetFlash ? <AlertTriangle className="h-4 w-4 text-[#fca5a5]" /> : null}
                <span>{eventLog}</span>
              </span>
              <button
                type="button"
                onClick={manualKick}
                className="inline-flex items-center gap-1 rounded bg-[#2dd4bf] px-2.5 py-1 text-[12.5px] font-bold text-[#131a3a] hover:opacity-90"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>এখনই CLRWDT দিন</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 rounded-lg border border-border bg-background p-4 sm:p-5 space-y-3 text-[15px]">
            <h5 className="text-lg font-bold">Watchdog Timer-এর ৫টি ধাপ</h5>
            <ol className="space-y-2 text-[14.5px]">
              <li><strong>১. Configuration:</strong> প্রোগ্রাম শুরুর আগেই WDT ও Timeout সময় সেট করা।</li>
              <li><strong>২. WDT Reset (CLRWDT):</strong> কোড সুস্থ থাকলে নির্দিষ্ট সময়ের আগে কাউন্টার রিস্টার্ট করা।</li>
              <li><strong>৩. Timeout শনাক্তকরণ:</strong> হ্যাং হলে রিস্টার্ট না হওয়ায় কাউন্টার ০-তে নেমে যাওয়া।</li>
              <li>
                <strong>৪. Timeout Action:</strong> কাউন্টার ০ হলে{' '}
                {timeoutAction === 'reset' ? 'System Reset দিয়ে প্রোগ্রাম নতুন করে শুরু হয়।' : 'Interrupt/ISR চালিয়ে ত্রুটি লগ বা রিকভারি হয়।'}
              </li>
              <li><strong>৫. Periodic Reset:</strong> পুরো অপারেশন জুড়ে নিয়মিত WDT রিসেট চালু রাখা।</li>
            </ol>
          </div>
        </div>
      )}

      {/* Tab 2: PWRT & OST Timeline */}
      {tab === 'pwrt' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 1, title: '১. POR (পাওয়ার অন)' },
              { id: 2, title: '২. PWRT (~৭২ ms অপেক্ষা)' },
              { id: 3, title: '৩. OST (ক্লক স্থিরকরণ)' },
              { id: 4, title: '৪. Normal Execution শুরু' },
            ].map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => setPwrtStage(st.id)}
                className={`rounded-lg border px-3 py-1.5 text-[14px] font-semibold transition ${
                  pwrtStage === st.id
                    ? 'border-teal bg-teal text-white'
                    : 'border-border bg-background text-foreground hover:bg-surface-inset'
                }`}
              >
                {st.title}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            {[
              {
                step: 1,
                name: 'POR (Power-On Reset)',
                desc: 'সাপ্লাই ভোল্টেজ VDD অন হওয়ামাত্রই চিপ নিরাপদ Reset অবস্থায় থাকে।',
              },
              {
                step: 2,
                name: 'PWRT (~৭২ ms)',
                desc: 'ভোল্টেজ সম্পূর্ণ স্থির না হওয়া পর্যন্ত ~৭২ মিলিসেকেন্ড CPU-কে আটকে রাখে।',
              },
              {
                step: 3,
                name: 'OST (Oscillator Timer)',
                desc: 'ক্রিস্টাল অসিলেটরের ফ্রিকুয়েন্সি স্থিতিশীল হওয়া পর্যন্ত ১০২৪ ক্লক অপেক্ষা করে।',
              },
              {
                step: 4,
                name: 'Normal Execution',
                desc: 'ভোল্টেজ ও ক্লক দুটোই স্থির হলে Vector 0000h থেকে প্রোগ্রাম শুরু হয়।',
              },
            ].map((card) => (
              <div
                key={card.step}
                onClick={() => setPwrtStage(card.step)}
                className={`cursor-pointer rounded-lg border p-4 transition ${
                  pwrtStage === card.step
                    ? 'border-accent bg-surface-inset ring-2 ring-accent/20'
                    : 'border-border bg-background opacity-75 hover:opacity-100'
                }`}
              >
                <p className="text-[14px] font-bold text-accent">ধাপ {card.step}</p>
                <p className="font-bold text-base mt-1">{card.name}</p>
                <p className="text-[14.5px] text-muted-foreground mt-1">{card.desc}</p>
              </div>
            ))}
          </div>
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setPwrtStage((s) => (s >= 4 ? 1 : s + 1))}
              className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-4 py-1.5 text-[14px] font-semibold text-white hover:opacity-95"
            >
              <Play className="h-3.5 w-3.5" />
              <span>পরবর্তী ধাপ দেখুন</span>
            </button>
          </div>
        </div>
      )}

      {/* Tab 3: PIC Families */}
      {tab === 'families' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {PIC_FAMILIES.map((fam, idx) => (
            <button
              key={fam.name}
              type="button"
              onClick={() => setFamilyIdx(idx)}
              className={`text-left rounded-lg border p-4 transition space-y-1.5 ${
                familyIdx === idx
                  ? 'border-teal bg-surface-inset ring-2 ring-teal/20'
                  : 'border-border bg-background hover:bg-surface-inset/50'
              }`}
            >
              <p className="font-bold text-base text-foreground">{fam.name}</p>
              <p className="text-[13px] font-mono text-teal font-semibold">{fam.width}</p>
              <p className="text-[13.5px] font-semibold text-ochre">{fam.series}</p>
              <p className="text-[14px] text-muted-foreground leading-relaxed">{fam.desc}</p>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
