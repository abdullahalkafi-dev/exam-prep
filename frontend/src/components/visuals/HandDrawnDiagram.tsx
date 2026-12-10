'use client';

import React, { useState } from 'react';

// Hand-drawn (exam-paper style) versions of book figures, generated from the book's exact labels
// and checked against the e-book before publishing. `steps` is the order to draw it in the exam.
export const HAND_DRAWN: Record<string, { src: string; alt: string; w: number; h: number; steps: string[] }> = {
  'iot-working-diagram': {
    src: '/diagrams/hand/fig-1-1-iot.jpg',
    alt: 'চিত্র ১.১ ইন্টারনেট অব থিংস (হাতে আঁকা)',
    w: 1536,
    h: 1024,
    steps: [
      'মাঝখানে একটি বড় বৃত্ত আঁকো, ভেতরে মেঘ এঁকে লেখো INTERNET / CLOUD।',
      'চারপাশে ৫টি ছোট ডিভাইস আঁকো: ল্যাপটপ, গাড়ি, CCTV ক্যামেরা, বাতি ও হোম অ্যাপ্লায়েন্স।',
      'প্রতিটি ডিভাইস থেকে বৃত্তে ডটেড লাইন টানো (তারবিহীন সংযোগ বোঝায়)।',
      'প্রতিটির নিচে নাম লেখো, শেষে ক্যাপশন: চিত্র ১.১ ইন্টারনেট অব থিংস।',
    ],
  },
  'iot-layers-diagram': {
    src: '/diagrams/hand/fig-1-2-iot-layers.jpg',
    alt: 'চিত্র ১.২ IoT আর্কিটেকচারের ৫ লেয়ার (হাতে আঁকা)',
    w: 1752,
    h: 897,
    steps: [
      'বামে নিচ থেকে উপরে ৫টি বক্স: Perception, Network, Middleware, Application, Business Layer।',
      'প্রতিটির ডানে মাঝের বক্সে উপাদান লেখো (যেমন— Physical Objects, Sensor & Actuators)।',
      'ডানদিকে তীর দিয়ে গোল কোনার বক্সে কাজ লেখো (Data Gathering → … → System Management)।',
      'ক্যাপশন: চিত্র ১.২ IoT আর্কিটেকচার (৫ লেয়ার)।',
    ],
  },
  'arduino-architecture-diagram': {
    src: '/diagrams/hand/fig-3-3-arduino.jpg',
    alt: 'চিত্র ৩.৩ আরডুইনোর আর্কিটেকচার (হাতে আঁকা)',
    w: 1448,
    h: 1086,
    steps: [
      'একটি বড় আয়তক্ষেত্র (বোর্ড) আঁকো, মাঝে লেখো ARDUINO UNO।',
      'উপরে লম্বা পিন সারি (Digital I/O Pins), বাম কোনায় Reset Button ও ICSP হেডার।',
      'বাম কিনারায় USB B Type পোর্ট ও DC Jack; তাদের পাশে Poly Fuse ও Voltage Regulator (Power Supply Section-এর ডটেড বক্সে)।',
      'নিচে Crystal Oscillator, দুটি Capacitor, লম্বা Micro controller চিপ এবং ডান নিচে Analog Input Pins; ডান কিনারায় SPI।',
      'প্রতিটি অংশে সরল রেখা টেনে লেবেল লেখো। ক্যাপশন: চিত্র ৩.৩ আরডুইনোর আর্কিটেকচার।',
    ],
  },
  'rpi-gpio-pinout': {
    src: '/diagrams/hand/fig-3-6-gpio.jpg',
    alt: 'চিত্র ৩.৬ Raspberry Pi-এর GPIO (হাতে আঁকা)',
    w: 1024,
    h: 1536,
    steps: [
      'একটি লম্বা আয়তক্ষেত্রে ২ কলামে ২০ সারি বৃত্ত আঁকো (মোট ৪০টি পিন)।',
      'বাম কলামে বিজোড় নম্বর ১, ৩, ৫ … ৩৯; ডান কলামে জোড় নম্বর ২, ৪ … ৪০।',
      'বাম পিনের নাম বামে, ডান পিনের নাম ডানে লেখো। মনে রাখো: পিন ১ = 3V3, পিন ২ ও ৪ = 5V।',
      'ক্যাপশন: চিত্র ৩.৬ Raspberry Pi-এর GPIO।',
    ],
  },
  'smart-factory-diagram': {
    src: '/diagrams/hand/fig-4-1-smart-factory.jpg',
    alt: 'চিত্র ৪.১ স্মার্ট ফ্যাক্টরি (হাতে আঁকা)',
    w: 1536,
    h: 1024,
    steps: [
      'একটি আয়তাকার ফ্রেম আঁকো, উপরে লেখো SMART FACTORY।',
      'মাঝে বৃত্তের ভেতর ছোট কারখানা (চিমনি ও Wi-Fi চিহ্নসহ)।',
      'চারপাশে রোবট আর্ম, কর্মী ও রোবট, বায়ু-সৌরশক্তি, ট্রাক, কনভেয়র বেল্ট, গিয়ার, মোবাইল ড্যাশবোর্ড ও ক্লাউড ডাটাবেস আঁকো।',
      'প্রতিটিকে মাঝের বৃত্তের সাথে রেখা দিয়ে যুক্ত করো। ক্যাপশন: চিত্র ৪.১ স্মার্ট ফ্যাক্টরি।',
    ],
  },
};

export function HandDrawnFigure({ diagramKey }: { diagramKey: string }) {
  const fig = HAND_DRAWN[diagramKey];
  if (!fig) return null;
  return (
    <div className="figure-frame rounded-xl border border-border bg-background p-4 sm:p-6 space-y-4">
      <p className="text-[15px] font-bold text-accent">পরীক্ষার খাতায় যেভাবে আঁকবে</p>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={fig.src} alt={fig.alt} width={fig.w} height={fig.h} loading="lazy" className="mx-auto h-auto w-full max-w-3xl rounded-lg border border-border bg-white" />
      <ol className="list-decimal space-y-1 pl-6 text-[15px] leading-relaxed">
        {fig.steps.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ol>
    </div>
  );
}

// Shows the clean diagram and, when a hand-drawn version exists, a switch between them.
export function DiagramWithHandDrawn({ diagramKey, clean }: { diagramKey: string; clean: React.ReactNode }) {
  const hasHand = Boolean(HAND_DRAWN[diagramKey]);
  const [view, setView] = useState<'clean' | 'hand'>(clean ? 'clean' : 'hand');
  if (!hasHand) return <>{clean}</>;
  if (!clean) return <HandDrawnFigure diagramKey={diagramKey} />;
  const tab = (v: 'clean' | 'hand', label: string) => (
    <button
      type="button"
      onClick={() => setView(v)}
      className={`rounded border px-3 py-1.5 text-[13.5px] font-semibold transition ${
        view === v ? 'border-accent bg-accent text-white' : 'border-border bg-card hover:bg-surface-inset'
      }`}
    >
      {label}
    </button>
  );
  return (
    <div className="space-y-2">
      <div className="flex flex-wrap gap-1.5">
        {tab('clean', 'পরিষ্কার চিত্র')}
        {tab('hand', 'হাতে আঁকা (পরীক্ষার খাতার মতো)')}
      </div>
      {view === 'clean' ? clean : <HandDrawnFigure diagramKey={diagramKey} />}
    </div>
  );
}
