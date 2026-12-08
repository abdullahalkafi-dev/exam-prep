'use client';

import React, { useState } from 'react';

type TTcpLayer = 'application' | 'transport' | 'internet' | 'network-access';
type TProtoElem = 'syntax' | 'semantics' | 'timing';

const TCPIP_LAYERS: Record<
  TTcpLayer,
  {
    num: number;
    bn: string;
    en: string;
    osiMatch: string;
    protocols: string[];
    role: string;
    unit: string;
    color: string;
  }
> = {
  application: {
    num: 4,
    bn: 'অ্যাপ্লিকেশন লেয়ার',
    en: 'Application Layer',
    osiMatch: 'OSI Application + Presentation + Session',
    protocols: ['HTTP / HTTPS', 'FTP', 'SMTP / POP3 / IMAP', 'DNS', 'Telnet / SSH'],
    role: 'ওয়েব ব্রাউজিং, ই-মেইল, ফাইল ট্রান্সফার এবং ডোমেইন নাম রেজোলিউশন (DNS)-এর সরাসরি সেবা দেয়।',
    unit: 'Message / Data',
    color: 'bg-[#1f2659]',
  },
  transport: {
    num: 3,
    bn: 'ট্রান্সপোর্ট লেয়ার',
    en: 'Transport Layer',
    osiMatch: 'OSI Transport Layer',
    protocols: ['TCP (Connection-oriented)', 'UDP (Connectionless)'],
    role: 'প্রেরক থেকে গ্রাহক অ্যাপ্লিকেশনে (End-to-End) নির্ভরযোগ্যভাবে ডাটা পৌঁছানো, সেগমেন্টেশন এবং ফ্লো ও এরর কন্ট্রোল করে।',
    unit: 'Segment (TCP) / Datagram (UDP)',
    color: 'bg-[#b07806]',
  },
  internet: {
    num: 2,
    bn: 'ইন্টারনেট লেয়ার',
    en: 'Internet Layer',
    osiMatch: 'OSI Network Layer',
    protocols: ['IP (IPv4 / IPv6)', 'ICMP (Ping)', 'ARP', 'IGMP'],
    role: 'প্রতিটি ডিভাইসকে লজিক্যাল ঠিকানা (IP Address) দেয় এবং রাউটারের মাধ্যমে গন্তব্যে পাঠানোর সেরা পথ (Routing) নির্ধারণ করে।',
    unit: 'Packet / IP Datagram',
    color: 'bg-[#0f766e]',
  },
  'network-access': {
    num: 1,
    bn: 'নেটওয়ার্ক অ্যাক্সেস লেয়ার',
    en: 'Network Access Layer',
    osiMatch: 'OSI Data Link + Physical Layer',
    protocols: ['Ethernet (IEEE 802.3)', 'Wi-Fi (802.11)', 'PPP', 'HDLC'],
    role: 'MAC অ্যাড্রেস যোগ করে ফ্রেম তৈরি করে এবং ফিজিক্যাল ক্যাবল বা ওয়্যারলেসের মাধ্যমে বিট আকারে পাঠায়।',
    unit: 'Frame & Bits',
    color: 'bg-[#b3322b]',
  },
};

const PROTO_ELEMENTS: Record<TProtoElem, { title: string; bn: string; example: string }> = {
  syntax: {
    title: 'Syntax (সিনট্যাক্স · গঠন)',
    bn: 'ডাটার গঠন বা ফরম্যাট কেমন হবে — অর্থাৎ প্রথম কত বিট ঠিকানা এবং পরের কত বিট মূল ডাটা তা নির্ধারণ করে।',
    example: 'যেমন: [৮ বিট প্রেরক] + [৮ বিট প্রাপক] + [৬৪ বিট মেসেজ]',
  },
  semantics: {
    title: 'Semantics (সিম্যানটিকস · অর্থ)',
    bn: 'ডাটার প্রতিটি অংশের বা বিট প্যাটার্নের অর্থ কী তা বোঝায় — যেমন কোন কোড দেখলে রাউটার বুঝবে প্যাকেটটি কোথায় যাবে।',
    example: 'যেমন: Status Code 404 মানে পেজ পাওয়া যায়নি, 200 মানে সফল।',
  },
  timing: {
    title: 'Timing (টাইমিং · সময় ও গতি)',
    bn: 'কখন ডাটা পাঠানো হবে এবং প্রেরক-গ্রাহক কত গতিতে ডাটা গ্রহণ করবে তা নির্ধারণ করে।',
    example: 'যেমন: প্রেরক ১০ Mbps গতিতে পাঠালে গ্রাহকের সাথে গতি মিলিয়ে নেওয়া।',
  },
};

export function TcpIpProtocolLab() {
  const [layer, setLayer] = useState<TTcpLayer>('application');
  const [elem, setElem] = useState<TProtoElem>('syntax');
  const active = TCPIP_LAYERS[layer];
  const activeElem = PROTO_ELEMENTS[elem];

  return (
    <div className="figure-frame rounded-xl border border-border bg-card p-4 sm:p-7 space-y-6">
      <div>
        <p className="text-[15px] font-bold text-accent">চিত্র ৪ · TCP/IP আর্কিটেকচার ও প্রটোকল ল্যাব</p>
        <h4 className="text-xl sm:text-2xl font-bold mt-0.5">
          TCP/IP ৪-স্তর মডেল ও প্রটোকল উপাদান (Syntax · Semantics · Timing)
        </h4>
        <p className="text-base text-muted-foreground mt-0.5">
          যেকোনো স্তরে ক্লিক করে তার প্রটোকল, OSI-এর সাথে সম্পর্ক ও কাজ দেখে নাও।
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Interactive 4-Layer Stack */}
        <div
          className="lg:col-span-6 rounded-lg p-4 sm:p-5 flex flex-col justify-between gap-2.5"
          style={{ backgroundColor: 'var(--stage-bg)' }}
        >
          <p className="text-[14px] font-bold text-[#f6c64f]">TCP/IP Protocol Suite (৪টি স্তর)</p>
          <div className="space-y-2.5 my-auto">
            {(['application', 'transport', 'internet', 'network-access'] as TTcpLayer[]).map((key) => {
              const item = TCPIP_LAYERS[key];
              const isSelected = layer === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setLayer(key)}
                  className={`w-full text-left rounded-lg border p-3.5 transition ${
                    isSelected
                      ? 'border-[#f6c64f] bg-white/15 text-white ring-1 ring-[#f6c64f]'
                      : 'border-white/15 bg-white/5 text-[#f5efe2]/85 hover:bg-white/10'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-base">
                      {item.num}. {item.bn}
                    </span>
                    <span className={`rounded px-2 py-0.5 font-mono text-[12px] text-white ${item.color}`}>
                      {item.en}
                    </span>
                  </div>
                  <p className="font-mono text-[12px] text-[#9fb0e3] mt-1">
                    OSI সমতুল্য: {item.osiMatch}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Layer Inspector */}
        <div className="lg:col-span-6 rounded-lg border border-border bg-background p-4 sm:p-5 space-y-4">
          <div className="border-b border-border pb-3">
            <p className="text-[14px] font-bold text-teal">স্তর {active.num} · {active.en}</p>
            <h5 className="text-xl font-bold">{active.bn}</h5>
            <p className="font-mono text-[13px] text-muted-foreground mt-0.5">OSI সমতুল্য: {active.osiMatch}</p>
          </div>

          <div className="space-y-3 text-[16px]">
            <div>
              <p className="font-bold text-muted-foreground">মূল কাজ</p>
              <p className="leading-relaxed">{active.role}</p>
            </div>
            <div>
              <p className="font-bold text-muted-foreground">ডাটা ইউনিট</p>
              <p className="font-mono text-[15px] font-semibold">{active.unit}</p>
            </div>
            <div>
              <p className="font-bold text-muted-foreground mb-1.5">প্রধান প্রটোকলসমূহ</p>
              <div className="flex flex-wrap gap-1.5">
                {active.protocols.map((p) => (
                  <span
                    key={p}
                    className="rounded border border-border bg-card px-2.5 py-1 font-mono text-[13px] font-semibold"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Protocol Elements: Syntax / Semantics / Timing */}
      <div className="rounded-lg border border-border bg-surface-inset p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-base font-bold">প্রটোকলের ৩টি মূল উপাদান (ক্লিক করে বুঝুন):</p>
          <div className="flex flex-wrap gap-1.5">
            {(['syntax', 'semantics', 'timing'] as TProtoElem[]).map((k) => (
              <button
                key={k}
                type="button"
                onClick={() => setElem(k)}
                className={`rounded border px-3 py-1 text-[14px] font-semibold capitalize transition ${
                  elem === k
                    ? 'border-accent bg-accent text-white'
                    : 'border-border bg-card text-foreground hover:bg-background'
                }`}
              >
                {k}
              </button>
            ))}
          </div>
        </div>
        <div className="rounded-lg border border-border bg-card p-4 space-y-1">
          <p className="text-base font-bold text-teal">{activeElem.title}</p>
          <p className="text-[16px]">{activeElem.bn}</p>
          <p className="font-mono text-[14px] text-muted-foreground">{activeElem.example}</p>
        </div>
      </div>
    </div>
  );
}
