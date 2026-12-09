'use client';

import React from 'react';

export function TextbookDiagram({ diagramKey }: { diagramKey?: string }) {
  if (!diagramKey) return null;

  if (diagramKey === 'p2p-vs-cs') {
    return (
      <div className="figure-frame rounded-xl border border-border bg-background p-5 sm:p-6 space-y-4">
        <div>
          <p className="text-[15px] font-bold text-accent">বইয়ের চিত্র · নেটওয়ার্ক আর্কিটেকচার</p>
          <p className="text-base text-muted-foreground">
            বামে প্রতিটি কম্পিউটার সমান ভূমিকা রাখে (Peer-to-Peer); ডানে একটি কেন্দ্রীয় সার্ভারের সাথে ক্লায়েন্ট যুক্ত থাকে।
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-lg border border-border bg-card p-4">
            <p className="text-center text-base font-bold mb-2">পিয়ার-টু-পিয়ার (Peer-to-Peer)</p>
            <svg viewBox="0 0 300 130" className="w-full h-32">
              <line x1="75" y1="32" x2="225" y2="32" stroke="#0f766e" strokeWidth="2" />
              <line x1="75" y1="32" x2="150" y2="98" stroke="#0f766e" strokeWidth="2" />
              <line x1="225" y1="32" x2="150" y2="98" stroke="#0f766e" strokeWidth="2" />
              <rect x="40" y="14" width="70" height="34" rx="5" className="fill-surface-inset" stroke="#0f766e" strokeWidth="1.5" />
              <text x="75" y="36" textAnchor="middle" fontSize="13" fill="currentColor" fontWeight="600">Peer PC</text>
              <rect x="190" y="14" width="70" height="34" rx="5" className="fill-surface-inset" stroke="#0f766e" strokeWidth="1.5" />
              <text x="225" y="36" textAnchor="middle" fontSize="13" fill="currentColor" fontWeight="600">Peer PC</text>
              <rect x="115" y="80" width="70" height="34" rx="5" className="fill-surface-inset" stroke="#0f766e" strokeWidth="1.5" />
              <text x="150" y="102" textAnchor="middle" fontSize="13" fill="currentColor" fontWeight="600">Peer PC</text>
            </svg>
          </div>
          <div className="rounded-lg border border-border bg-card p-4">
            <p className="text-center text-base font-bold mb-2">ক্লায়েন্ট-সার্ভার (Client-Server)</p>
            <svg viewBox="0 0 300 130" className="w-full h-32">
              <line x1="150" y1="46" x2="60" y2="92" stroke="#1f2659" strokeWidth="2" />
              <line x1="150" y1="46" x2="150" y2="92" stroke="#1f2659" strokeWidth="2" />
              <line x1="150" y1="46" x2="240" y2="92" stroke="#1f2659" strokeWidth="2" />
              <rect x="92" y="12" width="116" height="34" rx="5" fill="#1f2659" />
              <text x="150" y="34" textAnchor="middle" fontSize="13" fill="#ffffff" fontWeight="700">Central Server</text>
              <rect x="26" y="88" width="68" height="30" rx="5" className="fill-surface-inset" stroke="#1f2659" strokeWidth="1.5" />
              <text x="60" y="108" textAnchor="middle" fontSize="12" fill="currentColor">Client 1</text>
              <rect x="116" y="88" width="68" height="30" rx="5" className="fill-surface-inset" stroke="#1f2659" strokeWidth="1.5" />
              <text x="150" y="108" textAnchor="middle" fontSize="12" fill="currentColor">Client 2</text>
              <rect x="206" y="88" width="68" height="30" rx="5" className="fill-surface-inset" stroke="#1f2659" strokeWidth="1.5" />
              <text x="240" y="108" textAnchor="middle" fontSize="12" fill="currentColor">Client 3</text>
            </svg>
          </div>
        </div>
      </div>
    );
  }

  if (diagramKey === 'osi-vs-tcpip') {
    return (
      <div className="figure-frame rounded-xl border border-border bg-background p-5 sm:p-6 space-y-3">
        <p className="text-[15px] font-bold text-accent">বইয়ের চিত্র · OSI ও TCP/IP মডেলের স্তর তুলনা</p>
        <div className="overflow-x-auto">
          <svg viewBox="0 0 640 275" className="w-full max-w-2xl mx-auto">
            <text x="145" y="20" textAnchor="middle" fontSize="14" fill="currentColor" fontWeight="700">OSI Model (7 Layers)</text>
            <text x="495" y="20" textAnchor="middle" fontSize="14" fill="currentColor" fontWeight="700">TCP/IP Model (4 Layers)</text>
            {[
              { y: 34, label: 'Application' },
              { y: 68, label: 'Presentation' },
              { y: 102, label: 'Session' },
              { y: 138, label: 'Transport' },
              { y: 174, label: 'Network' },
              { y: 210, label: 'Data Link' },
              { y: 244, label: 'Physical' },
            ].map((item) => (
              <g key={item.label}>
                <rect x="45" y={item.y} width="200" height="28" rx="4" className="fill-card" stroke="currentColor" strokeOpacity="0.4" />
                <text x="145" y={item.y + 19} textAnchor="middle" fontSize="13" fill="currentColor" fontWeight="600">{item.label}</text>
              </g>
            ))}

            <rect x="395" y="48" width="200" height="68" rx="5" fill="#1f2659" />
            <text x="495" y="87" textAnchor="middle" fontSize="14" fill="#ffffff" fontWeight="700">Application</text>

            <rect x="395" y="138" width="200" height="28" rx="4" fill="#b07806" />
            <text x="495" y="157" textAnchor="middle" fontSize="13" fill="#ffffff" fontWeight="700">Transport</text>

            <rect x="395" y="174" width="200" height="28" rx="4" fill="#0f766e" />
            <text x="495" y="193" textAnchor="middle" fontSize="13" fill="#ffffff" fontWeight="700">Internet</text>

            <rect x="395" y="214" width="200" height="54" rx="5" fill="#b3322b" />
            <text x="495" y="246" textAnchor="middle" fontSize="14" fill="#ffffff" fontWeight="700">Network Access</text>

            <line x1="245" y1="48" x2="395" y2="82" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" />
            <line x1="245" y1="82" x2="395" y2="82" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" />
            <line x1="245" y1="116" x2="395" y2="82" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" />
            <line x1="245" y1="152" x2="395" y2="152" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" />
            <line x1="245" y1="188" x2="395" y2="188" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" />
            <line x1="245" y1="224" x2="395" y2="241" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" />
            <line x1="245" y1="258" x2="395" y2="241" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.5" />
          </svg>
        </div>
      </div>
    );
  }

  if (diagramKey === 'atm-model') {
    return (
      <div className="figure-frame rounded-xl border border-border bg-background p-5 sm:p-6 space-y-3">
        <p className="text-[15px] font-bold text-accent">বইয়ের চিত্র · ATM Reference Model</p>
        <div className="overflow-x-auto">
          <svg viewBox="0 0 560 220" className="w-full max-w-xl mx-auto">
            <rect x="40" y="16" width="440" height="28" className="fill-surface-inset" stroke="currentColor" strokeOpacity="0.5" />
            <text x="260" y="35" textAnchor="middle" fontSize="13" fill="currentColor" fontWeight="600">Plane Management</text>

            <rect x="40" y="44" width="440" height="28" className="fill-card" stroke="currentColor" strokeOpacity="0.5" />
            <text x="260" y="63" textAnchor="middle" fontSize="13" fill="currentColor" fontWeight="600">Layer Management</text>

            <rect x="40" y="72" width="220" height="28" fill="#1f2659" />
            <text x="150" y="91" textAnchor="middle" fontSize="13" fill="#ffffff" fontWeight="600">Control Plane</text>
            <rect x="260" y="72" width="220" height="28" fill="#0f766e" />
            <text x="370" y="91" textAnchor="middle" fontSize="13" fill="#ffffff" fontWeight="600">User Plane</text>

            <rect x="40" y="100" width="220" height="26" className="fill-card" stroke="currentColor" strokeOpacity="0.5" />
            <text x="150" y="118" textAnchor="middle" fontSize="12" fill="currentColor">Upper Layers</text>
            <rect x="260" y="100" width="220" height="26" className="fill-card" stroke="currentColor" strokeOpacity="0.5" />
            <text x="370" y="118" textAnchor="middle" fontSize="12" fill="currentColor">Upper Layers</text>

            <rect x="40" y="126" width="440" height="32" className="fill-surface-inset" stroke="currentColor" strokeOpacity="0.5" />
            <text x="72" y="140" textAnchor="middle" fontSize="11" fill="currentColor" fontWeight="700">CS</text>
            <text x="72" y="153" textAnchor="middle" fontSize="11" fill="currentColor" fontWeight="700">SAR</text>
            <text x="290" y="147" textAnchor="middle" fontSize="13" fill="currentColor" fontWeight="600">ATM Adaptation Layer (AAL)</text>

            <rect x="40" y="158" width="440" height="28" className="fill-card" stroke="currentColor" strokeOpacity="0.5" />
            <text x="260" y="177" textAnchor="middle" fontSize="13" fill="currentColor" fontWeight="700">ATM Layer</text>

            <rect x="40" y="186" width="440" height="30" className="fill-surface-inset" stroke="currentColor" strokeOpacity="0.5" />
            <text x="72" y="199" textAnchor="middle" fontSize="11" fill="currentColor" fontWeight="700">TC</text>
            <text x="72" y="211" textAnchor="middle" fontSize="11" fill="currentColor" fontWeight="700">PMD</text>
            <text x="290" y="206" textAnchor="middle" fontSize="13" fill="currentColor" fontWeight="600">Physical Layer</text>
          </svg>
        </div>
      </div>
    );
  }

  if (diagramKey === 'datalink-osi-pos') {
    const layers = [
      { level: 'Level 7', name: 'APPLICATION', group: 'Software / Upper' },
      { level: 'Level 6', name: 'PRESENTATION', group: 'Software / Upper' },
      { level: 'Level 5', name: 'SESSION', group: 'Software / Upper' },
      { level: 'Level 4', name: 'TRANSPORT', group: 'Heart of OSI' },
      { level: 'Level 3', name: 'NETWORK', group: 'Hardware / Lower' },
      { level: 'Level 2', name: 'DATA LINK', group: 'Hardware / Lower', highlight: true },
      { level: 'Level 1', name: 'PHYSICAL', group: 'Hardware / Lower' },
    ];
    return (
      <div className="figure-frame rounded-xl border border-border bg-background p-5 sm:p-6 space-y-3">
        <p className="text-[15px] font-bold text-accent">বইয়ের চিত্র · OSI মডেলে Data Link Layer-এর অবস্থান</p>
        <div className="max-w-lg mx-auto space-y-1.5">
          {layers.map((l) => (
            <div
              key={l.level}
              className={`grid grid-cols-12 items-center rounded border px-3 py-1.5 text-[14px] ${
                l.highlight
                  ? 'border-accent bg-accent text-white font-bold shadow-sm'
                  : 'border-border bg-card text-foreground'
              }`}
            >
              <span className="col-span-3 font-mono text-[13px]">{l.level}</span>
              <span className="col-span-5 text-center font-mono font-bold">{l.name}</span>
              <span className="col-span-4 text-right text-[12px] opacity-85">{l.group}</span>
            </div>
          ))}
        </div>
        <p className="text-center text-[15px] text-muted-foreground">
          Data Link Layer (Level 2) নেটওয়ার্কের এক নোড থেকে অন্য নোডে Frame আকারে ডাটা প্রেরণ করে।
        </p>
      </div>
    );
  }

  if (diagramKey === 'er-symbols') {
    return (
      <div className="figure-frame rounded-xl border border-border bg-background p-4 sm:p-6 space-y-4">
        <p className="text-[15px] font-bold text-accent">বইয়ের চিত্র · E-R ডায়াগ্রামে ব্যবহৃত প্রধান সিম্বলসমূহ</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-[15px]">
          <div className="rounded-lg border border-border bg-card p-3 flex flex-col items-center gap-2 text-center">
            <svg viewBox="0 0 160 60" className="h-12 w-36">
              <rect x="25" y="12" width="110" height="36" fill="none" stroke="currentColor" strokeWidth="2" />
              <text x="80" y="35" textAnchor="middle" fontSize="13" fill="currentColor" fontWeight="700">Customer</text>
            </svg>
            <span className="font-bold">আয়তক্ষেত্র (Strong Entity)</span>
          </div>
          <div className="rounded-lg border border-border bg-card p-3 flex flex-col items-center gap-2 text-center">
            <svg viewBox="0 0 160 60" className="h-12 w-36">
              <rect x="22" y="10" width="116" height="40" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <rect x="27" y="15" width="106" height="30" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <text x="80" y="35" textAnchor="middle" fontSize="13" fill="currentColor" fontWeight="700">Payment</text>
            </svg>
            <span className="font-bold">ডাবল আয়তক্ষেত্র (Weak Entity)</span>
          </div>
          <div className="rounded-lg border border-border bg-card p-3 flex flex-col items-center gap-2 text-center">
            <svg viewBox="0 0 160 60" className="h-12 w-36">
              <ellipse cx="80" cy="30" rx="56" ry="20" fill="none" stroke="currentColor" strokeWidth="2" />
              <text x="80" y="35" textAnchor="middle" fontSize="13" fill="currentColor" fontWeight="700">Name</text>
            </svg>
            <span className="font-bold">উপবৃত্ত (Attribute)</span>
          </div>
          <div className="rounded-lg border border-border bg-card p-3 flex flex-col items-center gap-2 text-center">
            <svg viewBox="0 0 160 60" className="h-12 w-36">
              <ellipse cx="80" cy="30" rx="56" ry="20" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="5 4" />
              <text x="80" y="35" textAnchor="middle" fontSize="13" fill="currentColor" fontWeight="700">Age</text>
            </svg>
            <span className="font-bold">ড্যাশ উপবৃত্ত (Derived)</span>
          </div>
          <div className="rounded-lg border border-border bg-card p-3 flex flex-col items-center gap-2 text-center">
            <svg viewBox="0 0 160 60" className="h-12 w-36">
              <ellipse cx="80" cy="30" rx="58" ry="21" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <ellipse cx="80" cy="30" rx="52" ry="16" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <text x="80" y="35" textAnchor="middle" fontSize="13" fill="currentColor" fontWeight="700">Phone</text>
            </svg>
            <span className="font-bold">ডাবল উপবৃত্ত (Multivalued)</span>
          </div>
          <div className="rounded-lg border border-border bg-card p-3 flex flex-col items-center gap-2 text-center">
            <svg viewBox="0 0 160 60" className="h-12 w-36">
              <polygon points="80,6 138,30 80,54 22,30" fill="none" stroke="currentColor" strokeWidth="2" />
              <text x="80" y="34" textAnchor="middle" fontSize="12" fill="currentColor" fontWeight="700">Depositor</text>
            </svg>
            <span className="font-bold">ডায়মন্ড (Relationship)</span>
          </div>
        </div>
      </div>
    );
  }

  if (diagramKey === 'er-to-table') {
    return (
      <div className="figure-frame rounded-xl border border-border bg-background p-4 sm:p-6 space-y-4">
        <p className="text-[15px] font-bold text-accent">বইয়ের চিত্র · স্ট্রং এনটিটি থেকে Account টেবিল রূপান্তর</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
          <div className="rounded-lg border border-border bg-card p-4">
            <svg viewBox="0 0 280 130" className="w-full h-32">
              <line x1="95" y1="32" x2="140" y2="75" stroke="currentColor" strokeWidth="1.5" />
              <line x1="195" y1="32" x2="140" y2="75" stroke="currentColor" strokeWidth="1.5" />
              <ellipse cx="80" cy="26" rx="58" ry="18" className="fill-surface-inset" stroke="#0f766e" strokeWidth="1.5" />
              <text x="80" y="30" textAnchor="middle" fontSize="11" fill="currentColor" textDecoration="underline" fontWeight="700">account_no</text>
              <ellipse cx="205" cy="26" rx="48" ry="18" className="fill-surface-inset" stroke="currentColor" strokeWidth="1.5" />
              <text x="205" y="30" textAnchor="middle" fontSize="11" fill="currentColor" fontWeight="600">balance</text>
              <rect x="90" y="75" width="100" height="36" rx="3" fill="#1f2659" />
              <text x="140" y="98" textAnchor="middle" fontSize="13" fill="#fff" fontWeight="700">account</text>
            </svg>
          </div>
          <div className="overflow-x-auto rounded-lg border border-border bg-card">
            <table className="w-full text-left text-[15px]">
              <thead className="bg-surface-inset border-b border-border font-bold">
                <tr>
                  <th className="px-3 py-2 border-r border-border underline">account-number</th>
                  <th className="px-3 py-2">balance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border font-mono text-[14px]">
                <tr><td className="px-3 py-1.5 border-r border-border">A-259</td><td className="px-3 py-1.5">1000</td></tr>
                <tr><td className="px-3 py-1.5 border-r border-border">A-630</td><td className="px-3 py-1.5">2000</td></tr>
                <tr><td className="px-3 py-1.5 border-r border-border">A-600</td><td className="px-3 py-1.5">3000</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  if (diagramKey === 'mapping-cardinality') {
    return (
      <div className="figure-frame rounded-xl border border-border bg-background p-4 sm:p-6 space-y-4">
        <p className="text-[15px] font-bold text-accent">বইয়ের চিত্র · ৪ প্রকার ম্যাপিং কার্ডিনালিটিজ (A ↔ B)</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            { title: '১। One-to-One (1:1)', lines: [[40, 40], [70, 70], [100, 100]] },
            { title: '২। One-to-Many (1:N)', lines: [[40, 35], [40, 60], [70, 85], [100, 108]] },
            { title: '৩। Many-to-One (N:1)', lines: [[35, 45], [60, 45], [85, 85], [108, 85]] },
            { title: '৪। Many-to-Many (M:N)', lines: [[40, 40], [40, 70], [70, 40], [70, 100], [100, 70]] },
          ].map((card) => (
            <div key={card.title} className="rounded-lg border border-border bg-card p-3 space-y-1">
              <p className="text-[15px] font-bold text-center">{card.title}</p>
              <svg viewBox="0 0 240 130" className="w-full h-28">
                <ellipse cx="55" cy="68" rx="34" ry="52" fill="none" stroke="currentColor" strokeOpacity="0.45" />
                <ellipse cx="185" cy="68" rx="34" ry="52" fill="none" stroke="currentColor" strokeOpacity="0.45" />
                <text x="55" y="13" textAnchor="middle" fontSize="11" fill="currentColor" fontWeight="700">A</text>
                <text x="185" y="13" textAnchor="middle" fontSize="11" fill="currentColor" fontWeight="700">B</text>
                {card.lines.map(([y1, y2], idx) => (
                  <line key={idx} x1="65" y1={y1} x2="175" y2={y2} stroke="#0f766e" strokeWidth="1.8" />
                ))}
                {[38, 68, 98].map((y, i) => (
                  <g key={i}>
                    <circle cx="55" cy={y} r="5" fill="#1f2659" />
                    <circle cx="185" cy={y} r="5" fill="#b3322b" />
                  </g>
                ))}
              </svg>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (diagramKey === 'pic16f877a-pinout') {
    const leftPins = [
      '1 · MCLR/VPP',
      '2 · RA0/AN0',
      '3 · RA1/AN1',
      '4 · RA2/AN2/VREF-',
      '5 · RA3/AN3/VREF+',
      '6 · RA4/T0CKI/C1OUT',
      '7 · RA5/AN4/SS/C2OUT',
      '8 · RE0/RD/AN5',
      '9 · RE1/WR/AN6',
      '10 · RE2/CS/AN7',
      '11 · VDD (+5V)',
      '12 · VSS (GND)',
      '13 · OSC1/CLKIN',
      '14 · OSC2/CLKOUT',
      '15 · RC0/T1OSO/T1CKI',
      '16 · RC1/T1OSI/CCP2',
      '17 · RC2/CCP1',
      '18 · RC3/SCK/SCL',
      '19 · RD0/PSP0',
      '20 · RD1/PSP1',
    ];
    const rightPins = [
      'RB7/PGD · 40',
      'RB6/PGC · 39',
      'RB5 · 38',
      'RB4 · 37',
      'RB3/PGM · 36',
      'RB2 · 35',
      'RB1 · 34',
      'RB0/INT · 33',
      'VDD (+5V) · 32',
      'VSS (GND) · 31',
      'RD7/PSP7 · 30',
      'RD6/PSP6 · 29',
      'RD5/PSP5 · 28',
      'RD4/PSP4 · 27',
      'RC7/RX/DT · 26',
      'RC6/TX/CK · 25',
      'RC5/SDO · 24',
      'RC4/SDI/SDA · 23',
      'RD3/PSP3 · 22',
      'RD2/PSP2 · 21',
    ];
    return (
      <div className="figure-frame rounded-xl border border-border bg-background p-4 sm:p-6 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[15px] font-bold text-accent">
            বইয়ের চিত্র · PIC16F877A ৪০-পিন DIP ডায়াগ্রাম
          </p>
          <span className="text-[12.5px] text-muted-foreground">
            সাজেশন পিডিএফ অনুযায়ী; মূল বইয়ের ছবির সাথে মিলিয়ে দেখা যাবে
          </span>
        </div>
        <div className="overflow-x-auto">
          <svg viewBox="0 0 640 460" className="w-full max-w-2xl mx-auto">
            {/* IC Package Body */}
            <rect x="235" y="18" width="170" height="426" rx="10" fill="#1f2659" stroke="#0f766e" strokeWidth="2.5" />
            <path d="M 300 18 A 20 20 0 0 0 340 18" fill="#0f766e" />
            <text x="320" y="215" textAnchor="middle" fontSize="16" fill="#f6c64f" fontWeight="800">
              PIC16F877A
            </text>
            <text x="320" y="236" textAnchor="middle" fontSize="11.5" fill="#f5efe2">
              40-Pin PDIP
            </text>

            {leftPins.map((label, idx) => {
              const y = 34 + idx * 20.5;
              return (
                <g key={label}>
                  <line x1="215" y1={y} x2="235" y2={y} stroke="currentColor" strokeWidth="2" />
                  <rect x="223" y={y - 4} width="12" height="8" rx="1" fill="#b07806" />
                  <text x="208" y={y + 4} textAnchor="end" fontSize="11" fill="currentColor" fontFamily="monospace" fontWeight="600">
                    {label}
                  </text>
                </g>
              );
            })}

            {rightPins.map((label, idx) => {
              const y = 34 + idx * 20.5;
              return (
                <g key={label}>
                  <line x1="405" y1={y} x2="425" y2={y} stroke="currentColor" strokeWidth="2" />
                  <rect x="405" y={y - 4} width="12" height="8" rx="1" fill="#b07806" />
                  <text x="432" y={y + 4} textAnchor="start" fontSize="11" fill="currentColor" fontFamily="monospace" fontWeight="600">
                    {label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    );
  }

  if (diagramKey === 'timer-block-diagram') {
    return (
      <div className="figure-frame rounded-xl border border-border bg-background p-4 sm:p-6 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[15px] font-bold text-accent">বইয়ের চিত্র · টাইমারের ব্লক ডায়াগ্রাম</p>
          <span className="text-[12.5px] text-muted-foreground">
            সাজেশন পিডিএফ (অধ্যায় ৪) অনুযায়ী — মূল বইয়ের ছবির সাথে যাচাইযোগ্য
          </span>
        </div>
        <div className="overflow-x-auto">
          <svg viewBox="0 0 680 230" className="w-full max-w-2xl mx-auto">
            {/* Inputs */}
            {[
              { y: 24, label: 'CLK A' },
              { y: 74, label: 'CLK B' },
              { y: 124, label: 'Input Pin' },
            ].map((inp) => (
              <g key={inp.label}>
                <rect x="14" y={inp.y} width="86" height="32" rx="5" className="fill-card" stroke="currentColor" strokeOpacity="0.55" strokeWidth="1.5" />
                <text x="57" y={inp.y + 20} textAnchor="middle" fontSize="12" fill="currentColor" fontWeight="700">{inp.label}</text>
                <line x1="100" y1={inp.y + 16} x2="146" y2="90" stroke="#0f766e" strokeWidth="1.8" />
              </g>
            ))}

            {/* MUX */}
            <polygon points="146,56 186,70 186,110 146,124" fill="#1f2659" stroke="#f6c64f" strokeWidth="1.8" />
            <text x="166" y="94" textAnchor="middle" fontSize="11.5" fill="#ffffff" fontWeight="800">MUX</text>

            <line x1="186" y1="90" x2="216" y2="90" stroke="#0f766e" strokeWidth="2" />

            {/* Prescale Counter */}
            <rect x="216" y="66" width="102" height="48" rx="6" className="fill-surface-inset" stroke="#0f766e" strokeWidth="1.8" />
            <text x="267" y="88" textAnchor="middle" fontSize="11.5" fill="currentColor" fontWeight="700">Prescale</text>
            <text x="267" y="103" textAnchor="middle" fontSize="11.5" fill="currentColor" fontWeight="700">Counter</text>

            <line x1="318" y1="90" x2="350" y2="90" stroke="#0f766e" strokeWidth="2" />

            {/* Main Counter */}
            <rect x="350" y="66" width="104" height="48" rx="6" fill="#1f2659" />
            <text x="402" y="88" textAnchor="middle" fontSize="12" fill="#ffffff" fontWeight="800">Main</text>
            <text x="402" y="103" textAnchor="middle" fontSize="12" fill="#ffffff" fontWeight="800">Counter</text>

            {/* Modulus Register */}
            <line x1="402" y1="154" x2="402" y2="114" stroke="#b07806" strokeWidth="2" />
            <rect x="344" y="154" width="116" height="36" rx="6" className="fill-surface-inset" stroke="#b07806" strokeWidth="1.6" />
            <text x="402" y="176" textAnchor="middle" fontSize="11.5" fill="currentColor" fontWeight="700">Modulus Register</text>

            {/* Control & Outputs */}
            <line x1="454" y1="90" x2="484" y2="90" stroke="#0f766e" strokeWidth="2" />
            <rect x="484" y="66" width="84" height="48" rx="6" fill="#0f766e" />
            <text x="526" y="95" textAnchor="middle" fontSize="12.5" fill="#ffffff" fontWeight="800">Control</text>

            {[
              { y: 24, label: 'Output Pin', color: '#1f2659' },
              { y: 74, label: 'DMA, A/D, Etc.', color: '#b07806' },
              { y: 124, label: 'Interrupt Controller', color: '#b3322b' },
            ].map((out) => (
              <g key={out.label}>
                <line x1="568" y1="90" x2="590" y2={out.y + 16} stroke={out.color} strokeWidth="1.8" />
                <rect x="590" y={out.y} width="84" height="32" rx="5" className="fill-card" stroke={out.color} strokeWidth="1.6" />
                <text x="632" y={out.y + 20} textAnchor="middle" fontSize="9.5" fill="currentColor" fontWeight="700">
                  {out.label}
                </text>
              </g>
            ))}
          </svg>
        </div>
      </div>
    );
  }

  const awaitingBookDiagrams: Record<
    string,
    { title: string; section: string; hint: string }
  > = {
    'mc-block-diagram': {
      title: 'চিত্র ১.৬ · সরল মাইক্রোকন্ট্রোলারের ব্লক ডায়াগ্রাম',
      section: 'অধ্যায় ১ (পাঠ ১.৫)',
      hint: 'CPU, Timing Control, Oscillator Circuit, RAM, ROM/EPROM/EEPROM, Timers/Counters, Interrupt Control, Parallel I/O, ADC, DAC ও Special Functioning Block — মূল বইয়ের ছবি পেলেই এখানে হুবহু আঁকা হবে।',
    },
    'watchdog-timer-diagram': {
      title: 'চিত্র ২.২ · Watchdog Timer অপারেশন ডায়াগ্রাম',
      section: 'অধ্যায় ২ (পাঠ ২.৮)',
      hint: 'Clock → Watchdog Timer → Reset/Interrupt → Processor এবং Restart ফিডব্যাক লাইন — মূল বইয়ের আসল চিত্রের লেআউট অনুযায়ী এখানে যুক্ত করা হবে।',
    },
    'embedded-build-diagram': {
      title: 'চিত্র ৩.৯ · Build Process in Embedded System',
      section: 'অধ্যায় ৩ (পাঠ ৩.৯)',
      hint: 'Source Code → Compiler → Linker → Relocater → Executable Code — মূল বইয়ের আসল ডায়াগ্রাম অনুযায়ী এখানে যুক্ত করা হবে।',
    },
    'isr-steps-diagram': {
      title: 'চিত্র ৫.৩ · ইন্টারাপ্ট সম্পাদনের ধাপ চিত্র',
      section: 'অধ্যায় ৫ (পাঠ ৫.৪)',
      hint: 'মূল প্রোগ্রাম → IRQ → ভেক্টর টেবিল → ISR সম্পাদন → মূল প্রোগ্রামে ফেরা — মূল বইয়ের চিত্র অনুযায়ী এখানে আপডেট করা হবে।',
    },
  };

  if (diagramKey && awaitingBookDiagrams[diagramKey]) {
    const info = awaitingBookDiagrams[diagramKey];
    return (
      <div className="rounded-xl border-2 border-dashed border-ochre/60 bg-surface-inset/70 p-4 sm:p-5 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[15px] font-bold text-ochre">{info.title}</p>
          <span className="rounded-full border border-ochre/40 bg-background px-2.5 py-0.5 text-[12.5px] font-semibold text-ochre">
            মূল বইয়ের চিত্রের জন্য সংরক্ষিত · {info.section}
          </span>
        </div>
        <p className="text-[15px] text-foreground/85 leading-relaxed">{info.hint}</p>
      </div>
    );
  }

  if (diagramKey === 'im-org-types') {
    const leafTypes = [
      'সরলরৈখিক সংগঠন',
      'সরলরৈখিক ও উপদেষ্টা',
      'কার্যভিত্তিক সংগঠন',
      'কমিটি সংগঠন',
      'ম্যাট্রিক্স সংগঠন',
      'হাইব্রিড সংগঠন',
    ];
    return (
      <div className="figure-frame rounded-xl border border-border bg-background p-4 sm:p-6 space-y-3">
        <p className="text-[15px] font-bold text-accent">
          বইয়ের চিত্র · বিভিন্ন প্রকার সংগঠন কাঠামোর শ্রেণিবিভাগ (অধ্যায় ১)
        </p>
        <div className="overflow-x-auto">
          <svg viewBox="0 0 680 230" className="w-full max-w-2xl mx-auto">
            <rect x="255" y="10" width="170" height="34" rx="6" fill="#1f2659" />
            <text x="340" y="32" textAnchor="middle" fontSize="13.5" fill="#ffffff" fontWeight="700">
              সংগঠন কাঠামো
            </text>

            <line x1="340" y1="44" x2="340" y2="62" stroke="currentColor" strokeWidth="1.6" />
            <line x1="165" y1="62" x2="515" y2="62" stroke="currentColor" strokeWidth="1.6" />
            <line x1="165" y1="62" x2="165" y2="80" stroke="currentColor" strokeWidth="1.6" />
            <line x1="515" y1="62" x2="515" y2="80" stroke="currentColor" strokeWidth="1.6" />

            <rect x="75" y="80" width="180" height="34" rx="5" className="fill-surface-inset" stroke="#0f766e" strokeWidth="1.6" />
            <text x="165" y="101" textAnchor="middle" fontSize="12.5" fill="currentColor" fontWeight="700">
              আনুষ্ঠানিক সংগঠন কাঠামো
            </text>

            <rect x="425" y="80" width="180" height="34" rx="5" className="fill-surface-inset" stroke="currentColor" strokeOpacity="0.4" strokeWidth="1.4" />
            <text x="515" y="101" textAnchor="middle" fontSize="12.5" fill="currentColor" fontWeight="600">
              অনানুষ্ঠানিক সংগঠন কাঠামো
            </text>

            <line x1="165" y1="114" x2="165" y2="136" stroke="#0f766e" strokeWidth="1.6" />
            <line x1="56" y1="136" x2="620" y2="136" stroke="#0f766e" strokeWidth="1.6" />

            {leafTypes.map((label, idx) => {
              const cx = 56 + idx * 113;
              return (
                <g key={label}>
                  <line x1={cx} y1="136" x2={cx} y2="154" stroke="#0f766e" strokeWidth="1.6" />
                  <rect x={cx - 50} y="154" width="100" height="54" rx="5" className="fill-card" stroke="#1f2659" strokeWidth="1.5" />
                  <text x={cx} y="179" textAnchor="middle" fontSize="10.5" fill="currentColor" fontWeight="700">
                    {label.split(' ')[0]}
                  </text>
                  <text x={cx} y="195" textAnchor="middle" fontSize="10" fill="currentColor" fontWeight="600">
                    {label.split(' ').slice(1).join(' ')}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    );
  }

  if (diagramKey === 'im-motivation-cycle') {
    const nodes = [
      'উচ্চ প্রেষণা',
      'উচ্চ কার্যসন্তুষ্টি',
      'উচ্চ মনোবল',
      'উচ্চ মানোন্নয়ন',
      'উচ্চ উৎপাদন',
    ];
    return (
      <div className="figure-frame rounded-xl border border-border bg-background p-4 sm:p-6 space-y-3">
        <p className="text-[15px] font-bold text-accent">
          বইয়ের চিত্র · প্রেষণা ও মনোবলের সম্পর্ক চক্র (অধ্যায় ৮)
        </p>
        <div className="overflow-x-auto">
          <svg viewBox="0 0 680 120" className="w-full max-w-2xl mx-auto">
            {nodes.map((txt, idx) => {
              const x = 14 + idx * 134;
              return (
                <g key={txt}>
                  <rect x={x} y="24" width="110" height="44" rx="7" fill={idx === 2 ? '#0f766e' : '#1f2659'} />
                  <text x={x + 55} y="51" textAnchor="middle" fontSize="11.5" fill="#ffffff" fontWeight="700">
                    {txt}
                  </text>
                  {idx < nodes.length - 1 && (
                    <line x1={x + 110} y1="46" x2={x + 134} y2="46" stroke="#b07806" strokeWidth="2.4" />
                  )}
                </g>
              );
            })}
            <path d="M 605 68 L 605 98 L 69 98 L 69 68" fill="none" stroke="#0f766e" strokeWidth="2" strokeDasharray="5 4" />
            <text x="340" y="112" textAnchor="middle" fontSize="11.5" fill="currentColor" fontWeight="600">
              ধারাবাহিক চক্র: প্রেষণা → মনোবল → উৎপাদনশীলতা বৃদ্ধি
            </text>
          </svg>
        </div>
      </div>
    );
  }

  if (diagramKey === 'im-maslow-pyramid') {
    const tiers = [
      { label: '৫। আত্ম-প্রতিষ্ঠা (Self-Actualization)', w: 180, color: '#1f2659' },
      { label: '৪। আত্ম-সম্মান (Esteem Needs)', w: 250, color: '#0f766e' },
      { label: '৩। সামাজিক চাহিদা (Social Needs)', w: 320, color: '#b07806' },
      { label: '২। নিরাপত্তার চাহিদা (Safety Needs)', w: 390, color: '#b3322b' },
      { label: '১। জৈবিক চাহিদা (Physiological Needs)', w: 460, color: '#334155' },
    ];
    return (
      <div className="figure-frame rounded-xl border border-border bg-background p-4 sm:p-6 space-y-3">
        <p className="text-[15px] font-bold text-accent">
          বইয়ের চিত্র · আব্রাহাম মাসলোর চাহিদা সোপান পিরামিড (নিচ থেকে উপরে)
        </p>
        <div className="overflow-x-auto">
          <svg viewBox="0 0 540 230" className="w-full max-w-xl mx-auto">
            {tiers.map((t, idx) => {
              const y = 14 + idx * 41;
              const x = (540 - t.w) / 2;
              return (
                <g key={t.label}>
                  <rect x={x} y={y} width={t.w} height="34" rx="5" fill={t.color} />
                  <text x="270" y={y + 22} textAnchor="middle" fontSize="12" fill="#ffffff" fontWeight="700">
                    {t.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    );
  }

  return null;
}
