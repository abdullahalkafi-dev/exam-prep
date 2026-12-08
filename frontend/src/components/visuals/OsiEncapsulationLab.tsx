'use client';

import React, { useEffect, useState } from 'react';

interface IOsiLayer {
  num: number;
  shortBn: string;
  name: string;
  bn: string;
  group: string;
  role: string;
  analogy: string;
  pdu: string;
  protocols: string;
  devices: string;
  headerTag: string;
  pillColor: string;
  dodLayer: string;
}

const OSI_LAYERS: IOsiLayer[] = [
  {
    num: 7,
    shortBn: 'L7 অ্যাপ্লিকেশন',
    name: 'Application Layer',
    bn: 'অ্যাপ্লিকেশন লেয়ার',
    group: 'আপার / সফটওয়্যার লেয়ার',
    role: 'ব্যবহারকারী এবং নেটওয়ার্ক অ্যাপ্লিকেশনের মধ্যে সরাসরি ইন্টারফেস তৈরি করে।',
    analogy: 'আপনি ব্রাউজার বা মেসেজিং অ্যাপ খুলে বন্ধুকে মেসেজ লিখছেন।',
    pdu: 'Data',
    protocols: 'HTTP, HTTPS, FTP, SMTP, DNS',
    devices: 'Gateway, PC / Mobile App',
    headerTag: 'L7:HTTP',
    pillColor: 'bg-[#4f46e5]',
    dodLayer: 'Process / Application',
  },
  {
    num: 6,
    shortBn: 'L6 প্রেজেন্টেশন',
    name: 'Presentation Layer',
    bn: 'প্রেজেন্টেশন লেয়ার',
    group: 'আপার / সফটওয়্যার লেয়ার',
    role: 'ডাটা ফরম্যাট রূপান্তর (Translation), এনক্রিপশন (নিরাপত্তা) ও কম্প্রেশন করে।',
    analogy: 'মেসেজটি গোপন কোডে (Encryption) রূপান্তর ও ভাঁজ করে ছোট করা হলো।',
    pdu: 'Data',
    protocols: 'SSL/TLS, JPEG, PNG, UTF-8',
    devices: 'Gateway / OS Encryption',
    headerTag: 'L6:TLS',
    pillColor: 'bg-[#6366f1]',
    dodLayer: 'Process / Application',
  },
  {
    num: 5,
    shortBn: 'L5 সেশন',
    name: 'Session Layer',
    bn: 'সেশন লেয়ার',
    group: 'আপার / সফটওয়্যার লেয়ার',
    role: 'দুটি ডিভাইসের মধ্যে সংযোগ (Session) তৈরি, পরিচালনা, সিনক্রোনাইজ ও শেষ করে।',
    analogy: 'কথা বলার আগে সংযোগ চালু রাখা এবং কথা শেষে সঠিকভাবে সংযোগ বিচ্ছিন্ন করা।',
    pdu: 'Data',
    protocols: 'NetBIOS, RPC, PPTP',
    devices: 'Gateway / Session Manager',
    headerTag: 'L5:SESS',
    pillColor: 'bg-[#7c3aed]',
    dodLayer: 'Process / Application',
  },
  {
    num: 4,
    shortBn: 'L4 ট্রান্সপোর্ট',
    name: 'Transport Layer',
    bn: 'ট্রান্সপোর্ট লেয়ার (Heart of OSI)',
    group: 'মাঝের স্তর · Heart of OSI',
    role: 'ডাটাকে সেগমেন্টে ভাগ করে এবং End-to-End ডেলিভারি, ফ্লো কন্ট্রোল ও এরর কন্ট্রোল করে।',
    analogy: 'বড় বইকে ছোট পার্সেলে ভাগ করে প্রতিটির ওপর পোর্ট নম্বর (Port) লিখে দেওয়া।',
    pdu: 'Segment / Datagram',
    protocols: 'TCP, UDP',
    devices: 'Firewall, Load Balancer',
    headerTag: 'L4:TCP',
    pillColor: 'bg-[#d99a0b]',
    dodLayer: 'Host-to-Host',
  },
  {
    num: 3,
    shortBn: 'L3 নেটওয়ার্ক',
    name: 'Network Layer',
    bn: 'নেটওয়ার্ক লেয়ার',
    group: 'লোয়ার / হার্ডওয়্যার লেয়ার',
    role: 'লজিক্যাল ঠিকানা (IP Address) যুক্ত করে ও প্যাকেট পাঠানোর সেরা পথ (Routing) ঠিক করে।',
    analogy: 'ডাকঘর খামের ওপর শহরের ঠিকানা (IP Address) দেখে সেরা রাস্তা নির্বাচন করছে।',
    pdu: 'Packet',
    protocols: 'IP (IPv4/IPv6), ICMP, ARP, OSPF',
    devices: 'Router, Layer-3 Switch',
    headerTag: 'L3:IP',
    pillColor: 'bg-[#0f766e]',
    dodLayer: 'Internet',
  },
  {
    num: 2,
    shortBn: 'L2 ডাটা লিংক',
    name: 'Data Link Layer',
    bn: 'ডাটা লিংক লেয়ার',
    group: 'লোয়ার / হার্ডওয়্যার লেয়ার',
    role: 'প্যাকেটকে ফ্রেমে রূপান্তর করে, MAC অ্যাড্রেস যুক্ত করে ও ফ্রেম-স্তরের ত্রুটি নিয়ন্ত্রণ করে।',
    analogy: 'ডেলিভারিম্যান নির্দিষ্ট বাড়ির নম্বর (MAC Address) দেখে হাতে পৌঁছে দিচ্ছে।',
    pdu: 'Frame',
    protocols: 'Ethernet (IEEE 802.3), PPP, HDLC',
    devices: 'Switch, Bridge, NIC',
    headerTag: 'L2:MAC',
    pillColor: 'bg-[#12857a]',
    dodLayer: 'Network Access',
  },
  {
    num: 1,
    shortBn: 'L1 ফিজিক্যাল',
    name: 'Physical Layer',
    bn: 'ফিজিক্যাল লেয়ার',
    group: 'লোয়ার / হার্ডওয়্যার লেয়ার',
    role: 'ডাটাকে ০ ও ১ বিটে রূপান্তর করে ইলেকট্রিক্যাল, অপটিক্যাল বা রেডিও সিগন্যালে পাঠায়।',
    analogy: 'আসল রাস্তা, ফাইবার ক্যাবল বা বেতার তরঙ্গ যার ওপর দিয়ে ডাটা চলাচল করে।',
    pdu: 'Bits (0 & 1)',
    protocols: '10Base5, 10BaseT, RS-232',
    devices: 'Hub, Repeater, Cables, Connectors',
    headerTag: '010110',
    pillColor: 'bg-[#b3322b]',
    dodLayer: 'Network Access',
  },
];

// Steps 1..7 = Sender L7 -> L1 (encapsulation)
// Steps 8..14 = Receiver L1 -> L7 (decapsulation)
const SEQUENCE = [
  ...OSI_LAYERS.map((l, idx) => ({
    layer: l,
    side: 'sender' as const,
    headersCount: idx + 1,
    caption: `প্রেরক (Sender) L${l.num}: ডাটায় "${l.headerTag}" হেডার যুক্ত হয়ে নিচের স্তরে যাচ্ছে (PDU: ${l.pdu})।`,
  })),
  ...[...OSI_LAYERS].reverse().map((l, idx) => ({
    layer: l,
    side: 'receiver' as const,
    headersCount: 7 - idx,
    caption: `গ্রাহক (Receiver) L${l.num}: "${l.headerTag}" তথ্য পড়ে হেডার খুলে উপরের স্তরে পাঠানো হচ্ছে (PDU: ${l.pdu})।`,
  })),
];

export function OsiEncapsulationLab() {
  const [simStep, setSimStep] = useState(1); // 1..14 active steps, 15 = delivered
  const [playing, setPlaying] = useState(false);
  const [showDodMapping, setShowDodMapping] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setSimStep((prev) => {
        if (prev >= SEQUENCE.length) {
          setPlaying(false);
          return SEQUENCE.length + 1;
        }
        return prev + 1;
      });
    }, 1250);
    return () => window.clearInterval(timer);
  }, [playing]);

  const isCompleted = simStep > SEQUENCE.length;
  const activeSequence = SEQUENCE[Math.min(simStep, SEQUENCE.length) - 1];
  const activeLayer = activeSequence.layer;
  const activeLayerNum = activeLayer.num;
  const activeSide = activeSequence.side;
  const headersCount = isCompleted ? 0 : activeSequence.headersCount;

  // Outer headers wrap on the LEFT (L2 -> L3 -> ... -> L7 -> DATA)
  const wrappedHeaders = [...OSI_LAYERS.slice(0, Math.min(headersCount, 6))].reverse();

  return (
    <div className="figure-frame rounded-xl border border-border bg-card p-4 sm:p-7 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[15px] font-bold text-accent">চিত্র ৩ · ইন্টারেক্টিভ OSI ল্যাব</p>
          <h4 className="text-xl sm:text-2xl font-bold mt-0.5">
            OSI ৭-স্তর ও ডাটা এনক্যাপসুলেশন সিমুলেটর
          </h4>
          <p className="text-base text-muted-foreground mt-0.5">
            প্রেরক (Sender) অথবা গ্রাহক (Receiver)-এর যেকোনো স্তরে ক্লিক করো, কিংবা ডাটা প্রবাহ চালিয়ে এনক্যাপসুলেশন ও ডিক্যাপসুলেশন দেখো।
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowDodMapping((v) => !v)}
          className={`rounded-lg border px-3.5 py-1.5 text-[14px] font-semibold transition ${
            showDodMapping
              ? 'border-accent bg-accent text-white'
              : 'border-border bg-background text-foreground hover:bg-surface-inset'
          }`}
        >
          {showDodMapping ? '✓ DoD ৪-স্তর ম্যাপিং চালু' : 'DoD (৪-স্তর) তুলনা দেখুন'}
        </button>
      </div>

      {/* Horizontal Layer Selector Row (preserves Sender or Receiver side) */}
      <div className="flex flex-wrap gap-1.5">
        {OSI_LAYERS.map((l) => {
          const active = l.num === activeLayerNum;
          return (
            <button
              key={l.num}
              type="button"
              onClick={() => {
                setPlaying(false);
                setSimStep(activeSide === 'receiver' ? 7 + l.num : 8 - l.num);
              }}
              className={`rounded border px-3 py-1.5 text-[14px] font-semibold transition ${
                active
                  ? `${l.pillColor} border-transparent text-white shadow-sm`
                  : 'border-border bg-background text-foreground hover:bg-surface-inset'
              }`}
            >
              {l.shortBn}
            </button>
          );
        })}
      </div>

      {/* Simulation Control & Live Packet Strip */}
      <div className="rounded-lg border border-border bg-surface-inset p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (playing) {
                  setPlaying(false);
                } else {
                  if (simStep >= SEQUENCE.length) setSimStep(1);
                  setPlaying(true);
                }
              }}
              className="rounded bg-accent px-4 py-1.5 text-[15px] font-semibold text-white hover:opacity-95 transition"
            >
              {playing ? '⏸ বিরতি' : '▶ ডাটা প্রবাহ চালান'}
            </button>
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setSimStep((s) => Math.max(1, s - 1));
              }}
              className="rounded border border-border bg-card px-3 py-1.5 text-[14px] font-medium hover:bg-background"
            >
              ◀ পূর্বের ধাপ
            </button>
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setSimStep((s) => Math.min(SEQUENCE.length, s + 1));
              }}
              className="rounded border border-border bg-card px-3 py-1.5 text-[14px] font-medium hover:bg-background"
            >
              পরের ধাপ ▶
            </button>
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setSimStep(1);
              }}
              className="rounded border border-border bg-card px-3 py-1.5 text-[14px] font-medium hover:bg-background"
            >
              রিসেট
            </button>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`rounded-full px-2.5 py-0.5 text-[12px] font-bold ${
                isCompleted
                  ? 'bg-teal text-white'
                  : activeSide === 'sender'
                    ? 'bg-[#1f2659] text-[#f6c64f]'
                    : 'bg-teal text-white'
              }`}
            >
              {isCompleted
                ? '✓ সম্পন্ন'
                : activeSide === 'sender'
                  ? 'প্রেরক · এনক্যাপসুলেশন (হেডার যুক্ত হচ্ছে ↓)'
                  : 'গ্রাহক · ডিক্যাপসুলেশন (হেডার খোলা হচ্ছে ↑)'}
            </span>
            <span className="font-mono text-[14px] font-semibold text-muted-foreground tabular-nums">
              ধাপ: {Math.min(simStep, SEQUENCE.length)} / {SEQUENCE.length}
            </span>
          </div>
        </div>

        <p className="text-base font-medium">
          {isCompleted
            ? 'সম্পন্ন ✓ — মেসেজ সফলভাবে প্রেরকের L7 থেকে গ্রাহকের L7 অ্যাপ্লিকেশনে পৌঁছে গেছে এবং সব হেডার খোলা হয়েছে!'
            : activeSequence.caption}
        </p>

        {/* Live Wrapped Packet Headers */}
        <div className="flex flex-wrap items-center gap-1.5 font-mono text-[13px]">
          {wrappedHeaders.map((x) => (
            <span
              key={x.num}
              className={`rounded px-2.5 py-0.5 text-white font-semibold ${x.pillColor}`}
            >
              {x.headerTag}
            </span>
          ))}
          <span className="rounded bg-[#1f2659] px-3 py-0.5 text-white font-semibold">DATA</span>
          {headersCount === 7 && (
            <span className="rounded bg-[#b3322b] px-2.5 py-0.5 text-white font-semibold">
              → 010110...
            </span>
          )}
          {isCompleted && (
            <span className="rounded bg-teal px-2.5 py-0.5 text-white font-semibold">
              ✓ মূল ডাটা গৃহীত
            </span>
          )}
        </div>
      </div>

      {/* Split Interactive Stage + Calm Warm-Paper Spec Box */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div
          className="lg:col-span-7 rounded-lg p-4 sm:p-5 flex flex-col justify-between text-[#f5efe2]"
          style={{ backgroundColor: 'var(--stage-bg)' }}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Sender Column */}
            <div className="space-y-1.5">
              <p className="text-[14px] font-bold text-[#f6c64f] mb-2">প্রেরক (Sender · ↓)</p>
              {OSI_LAYERS.map((l) => {
                const isOn = !isCompleted && activeSide === 'sender' && l.num === activeLayerNum;
                return (
                  <button
                    key={`s-${l.num}`}
                    type="button"
                    onClick={() => {
                      setPlaying(false);
                      setSimStep(8 - l.num);
                    }}
                    className={`w-full text-left rounded border px-3 py-1.5 flex items-center justify-between gap-2 text-[14px] transition ${
                      isOn
                        ? 'border-[#f6c64f] bg-white/15 text-white font-bold ring-1 ring-[#f6c64f]'
                        : 'border-white/15 bg-white/5 text-[#f5efe2]/85 hover:bg-white/10'
                    }`}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <span className={`inline-block h-2.5 w-2.5 rounded-full shrink-0 ${l.pillColor}`} />
                      <span className="truncate">L{l.num} · {l.bn.split(' (')[0]}</span>
                    </span>
                    <span className="font-mono text-[12px] text-[#f6c64f] shrink-0">
                      {isOn
                        ? `● প্রেরক${showDodMapping ? ` (${l.dodLayer.split(' ')[0]})` : ''}`
                        : showDodMapping
                          ? l.dodLayer.split(' ')[0]
                          : l.pdu.split(' ')[0]}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Receiver Column */}
            <div className="space-y-1.5">
              <p className="text-[14px] font-bold text-[#2dd4bf] mb-2">গ্রাহক (Receiver · ↑)</p>
              {OSI_LAYERS.map((l) => {
                const isOn = (activeSide === 'receiver' && l.num === activeLayerNum) || (isCompleted && l.num === 7);
                return (
                  <button
                    key={`r-${l.num}`}
                    type="button"
                    onClick={() => {
                      setPlaying(false);
                      setSimStep(7 + l.num);
                    }}
                    className={`w-full text-left rounded border px-3 py-1.5 flex items-center justify-between gap-2 text-[14px] transition ${
                      isOn
                        ? 'border-[#2dd4bf] bg-white/15 text-white font-bold ring-1 ring-[#2dd4bf]'
                        : 'border-white/15 bg-white/5 text-[#f5efe2]/85 hover:bg-white/10'
                    }`}
                  >
                    <span className="flex items-center gap-2 min-w-0">
                      <span className={`inline-block h-2.5 w-2.5 rounded-full shrink-0 ${l.pillColor}`} />
                      <span className="truncate">L{l.num} · {l.bn.split(' (')[0]}</span>
                    </span>
                    <span className="font-mono text-[12px] text-[#2dd4bf] shrink-0">
                      {isOn
                        ? `● গ্রাহক${showDodMapping ? ` (${l.dodLayer.split(' ')[0]})` : ''}`
                        : showDodMapping
                          ? l.dodLayer.split(' ')[0]
                          : l.pdu.split(' ')[0]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Physical Medium Bar */}
          <div
            className={`mt-4 pt-3 px-3 pb-2 rounded-lg border flex flex-wrap items-center justify-between gap-2 text-[14px] transition ${
              simStep === 7 || simStep === 8
                ? 'border-[#f6c64f] bg-[#f6c64f]/15 text-white font-bold'
                : 'border-transparent border-t-white/15 text-[#f5efe2]/85'
            }`}
          >
            <span>Physical Medium (Cable / Wi-Fi)</span>
            <span className="font-mono text-[#f6c64f]">
              {simStep === 7 || simStep === 8
                ? '● বিট প্রবাহিত হচ্ছে: 01011001... →'
                : simStep >= 9
                  ? '✓ সিগন্যাল গ্রাহকে পৌঁছেছে'
                  : '01011001... (অপেক্ষমাণ)'}
            </span>
          </div>
        </div>

        {/* Right Warm-Paper Inspector */}
        <div className="lg:col-span-5 rounded-lg border border-border bg-background p-4 sm:p-5 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="border-b border-border pb-3">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                <p className="text-[14px] font-bold text-teal">{activeLayer.group}</p>
                <span
                  className={`rounded px-2.5 py-0.5 font-mono text-[12px] font-bold ${
                    activeSide === 'sender'
                      ? 'bg-[#1f2659] text-[#f6c64f]'
                      : 'bg-teal text-white'
                  }`}
                >
                  {activeSide === 'sender'
                    ? `প্রেরক (Sender · L${activeLayer.num})`
                    : `গ্রাহক (Receiver · L${activeLayer.num})`}
                </span>
              </div>
              <h5 className="text-[22px] font-bold">
                স্তর {activeLayer.num}: {activeLayer.bn}
              </h5>
              <p className="en-sub text-muted-foreground">{activeLayer.name}</p>
            </div>

            <div className="rounded-lg border border-border bg-surface-inset px-3.5 py-2.5 text-[14px] sm:text-[15px] leading-relaxed">
              {isCompleted
                ? 'মেসেজ সফলভাবে প্রেরকের L7 থেকে গ্রাহকের L7 অ্যাপ্লিকেশনে পৌঁছেছে।'
                : activeSequence.caption}
            </div>

            <dl className="space-y-2.5 text-[15px] sm:text-[16px]">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-0.5 sm:gap-2">
                <dt className="sm:col-span-4 font-bold text-muted-foreground">ডাটা ইউনিট</dt>
                <dd className="sm:col-span-8 font-mono text-[15px] font-semibold break-words">{activeLayer.pdu}</dd>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-0.5 sm:gap-2">
                <dt className="sm:col-span-4 font-bold text-muted-foreground">DoD স্তর</dt>
                <dd className="sm:col-span-8 font-mono text-[14px] font-semibold text-accent break-words">{activeLayer.dodLayer}</dd>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-0.5 sm:gap-2">
                <dt className="sm:col-span-4 font-bold text-muted-foreground">মূল কাজ</dt>
                <dd className="sm:col-span-8 leading-relaxed">{activeLayer.role}</dd>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-0.5 sm:gap-2">
                <dt className="sm:col-span-4 font-bold text-muted-foreground">প্রটোকল</dt>
                <dd className="sm:col-span-8 font-mono text-[14px] font-semibold break-words">{activeLayer.protocols}</dd>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-0.5 sm:gap-2">
                <dt className="sm:col-span-4 font-bold text-muted-foreground">ডিভাইস</dt>
                <dd className="sm:col-span-8 font-mono text-[14px] font-semibold break-words">{activeLayer.devices}</dd>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-0.5 sm:gap-2">
                <dt className="sm:col-span-4 font-bold text-muted-foreground">উদাহরণ</dt>
                <dd className="sm:col-span-8 leading-relaxed">{activeLayer.analogy}</dd>
              </div>
            </dl>
          </div>
          <p className="pt-3 mt-3 border-t border-border font-mono text-[13px] text-muted-foreground">
            ISO/IEC 7498 · Layer {activeLayer.num} of 7
          </p>
        </div>
      </div>
    </div>
  );
}
