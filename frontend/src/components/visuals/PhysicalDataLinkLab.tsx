'use client';

import React, { useState } from 'react';

type TEthernetStd = '10Base5' | '10Base2' | '10BaseT' | '10BaseFL';

const ETHERNET_DATA: Record<
  TEthernetStd,
  {
    alias: string;
    cable: string;
    maxDistance: string;
    topology: string;
    connector: string;
    speed: string;
  }
> = {
  '10Base5': {
    alias: 'থিকনেট (Thicknet)',
    cable: 'Thick Co-axial ক্যাবল',
    maxDistance: '৫০০ মিটার (প্রতি ২.৫ মিটারে চিহ্ন)',
    topology: 'বাস টপোলজি',
    connector: 'Vampire Tap / AUI',
    speed: '10 Mbps (Baseband)',
  },
  '10Base2': {
    alias: 'থিননেট / চিপারনেট (Thinnet)',
    cable: 'Thin Co-axial ক্যাবল',
    maxDistance: '১৮৫ মিটার',
    topology: 'বাস টপোলজি',
    connector: 'BNC কানেক্টর',
    speed: '10 Mbps (Baseband)',
  },
  '10BaseT': {
    alias: 'টুইস্টেড পেয়ার ইথারনেট',
    cable: 'UTP / Twisted Pair ক্যাবল',
    maxDistance: '১০০ মিটার (সর্বোচ্চ সেগমেন্ট ১০২৪টি)',
    topology: 'স্টার টপোলজি',
    connector: 'RJ-45 কানেক্টর',
    speed: '10 Mbps (Baseband)',
  },
  '10BaseFL': {
    alias: 'ফাইবার অপটিক ইথারনেট',
    cable: 'Optical Fiber ক্যাবল',
    maxDistance: '২০০০ মিটার (বই ছাপা ২০০ মি.)',
    topology: 'স্টার টপোলজি',
    connector: 'ST / SC Fiber কানেক্টর',
    speed: '10 Mbps (Baseband)',
  },
};

export function PhysicalDataLinkLab() {
  const [senderRate, setSenderRate] = useState(80);
  const [receiverRate, setReceiverRate] = useState(40);
  const [eth, setEth] = useState<TEthernetStd>('10Base5');
  const [subLayer, setSubLayer] = useState<'llc' | 'mac'>('llc');

  const overflow = senderRate > receiverRate;
  const ratio = Math.round((senderRate / receiverRate) * 100);
  const barWidth = Math.min(ratio, 100);
  const activeEth = ETHERNET_DATA[eth];

  return (
    <div className="figure-frame rounded-xl border border-border bg-card p-4 sm:p-7 space-y-6">
      <div>
        <p className="text-[15px] font-bold text-accent">চিত্র ৫ · ফিজিক্যাল ও ডাটা লিংক লেয়ার ল্যাব</p>
        <h4 className="text-xl sm:text-2xl font-bold mt-0.5">
          Frame গঠন, LLC বনাম MAC, Flow Control ও Ethernet তুলনা
        </h4>
      </div>

      {/* 1. Frame Anatomy + LLC/MAC Sub-layers */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-6 rounded-lg border border-border bg-background p-4 sm:p-5 space-y-4">
          <p className="text-base font-bold">১। ডাটা লিংক Frame-এর গঠন</p>
          <div className="grid grid-cols-1 sm:grid-cols-12 rounded-lg overflow-hidden border border-border text-center font-mono text-[13px] font-bold">
            <div className="sm:col-span-4 bg-[#1f2659] text-white p-3">
              Header
              <div className="text-[11px] font-normal text-[#f6c64f] mt-0.5">Src &amp; Dst MAC</div>
            </div>
            <div className="sm:col-span-5 bg-[#0f766e] text-white p-3">
              Network Packet
              <div className="text-[11px] font-normal text-white/85 mt-0.5">IP + Data</div>
            </div>
            <div className="sm:col-span-3 bg-[#b3322b] text-white p-3">
              Trailer
              <div className="text-[11px] font-normal text-white/85 mt-0.5">Error (CRC)</div>
            </div>
          </div>

          <div className="space-y-2 pt-2">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setSubLayer('llc')}
                className={`flex-1 rounded border px-3 py-1.5 text-[14px] font-semibold transition ${
                  subLayer === 'llc'
                    ? 'border-accent bg-accent text-white'
                    : 'border-border bg-card hover:bg-surface-inset'
                }`}
              >
                LLC Sub-layer (উপরের অংশ)
              </button>
              <button
                type="button"
                onClick={() => setSubLayer('mac')}
                className={`flex-1 rounded border px-3 py-1.5 text-[14px] font-semibold transition ${
                  subLayer === 'mac'
                    ? 'border-accent bg-accent text-white'
                    : 'border-border bg-card hover:bg-surface-inset'
                }`}
              >
                MAC Sub-layer (নিচের অংশ)
              </button>
            </div>
            <div className="rounded-lg border border-border bg-card p-3.5 text-[15px]">
              {subLayer === 'llc' ? (
                <p>
                  <strong>LLC (Logical Link Control):</strong> সরাসরি নেটওয়ার্ক লেয়ারের সাথে যুক্ত থেকে
                  <strong> ফ্লো কন্ট্রোল</strong>, <strong>এরর কন্ট্রোল</strong> ও একাধিক প্রটোকলকে
                  মাল্টিপ্লেক্সিং করে।
                </p>
              ) : (
                <p>
                  <strong>MAC (Media Access Control):</strong> ফিজিক্যাল লেয়ারের সাথে যুক্ত থেকে
                  <strong> ৪৮-বিট MAC অ্যাড্রেস</strong> বসায়, Frame বানায় ও ক্যাবলে সংঘর্ষ ছাড়া
                  অ্যাক্সেস (CSMA/CD) নিয়ন্ত্রণ করে।
                </p>
              )}
            </div>
          </div>
        </div>

        {/* 2. Interactive Flow Control Simulator */}
        <div className="lg:col-span-6 rounded-lg border border-border bg-background p-4 sm:p-5 space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-base font-bold">২। Flow Control (গতির সামঞ্জস্য) সিমুলেটর</p>
            <span
              className={`rounded px-2.5 py-0.5 text-[13px] font-bold ${
                overflow ? 'bg-accent text-white' : 'bg-teal text-white'
              }`}
            >
              {overflow ? '⚠ বাফার ওভারফ্লো (Flow Control দরকার)' : '✓ স্বাভাবিক প্রবাহ'}
            </span>
          </div>

          <div className="space-y-3 text-[15px]">
            <label className="block">
              <div className="flex justify-between font-semibold mb-1">
                <span>প্রেরকের গতি (Sender Rate)</span>
                <span className="font-mono">{senderRate} Mbps</span>
              </div>
              <input
                type="range"
                min={10}
                max={100}
                step={10}
                value={senderRate}
                onChange={(e) => setSenderRate(Number(e.target.value))}
                className="w-full accent-[#b3322b]"
              />
            </label>

            <label className="block">
              <div className="flex justify-between font-semibold mb-1">
                <span>গ্রাহকের ধারণক্ষমতা (Receiver Rate)</span>
                <span className="font-mono">{receiverRate} Mbps</span>
              </div>
              <input
                type="range"
                min={10}
                max={100}
                step={10}
                value={receiverRate}
                onChange={(e) => setReceiverRate(Number(e.target.value))}
                className="w-full accent-[#0f766e]"
              />
            </label>
          </div>

          <div className="space-y-1.5 text-[14px]">
            <div className="flex justify-between font-semibold">
              <span>বাফার চাপ (Buffer Load)</span>
              <span className={`font-mono ${overflow ? 'text-accent' : 'text-teal'}`}>
                {ratio}% ({overflow ? 'ওভারফ্লো!' : 'নিরাপদ'})
              </span>
            </div>
            <div className="h-2.5 w-full overflow-hidden rounded-full bg-surface-inset border border-border">
              <div
                className={`h-full transition-all duration-300 ${overflow ? 'bg-accent' : 'bg-teal'}`}
                style={{ width: `${barWidth}%` }}
              />
            </div>
          </div>

          <div className="rounded-lg border border-border bg-card p-3.5 text-[15px]">
            {overflow ? (
              <p className="text-accent font-medium">
                প্রেরক ({senderRate} Mbps) গ্রাহকের ({receiverRate} Mbps) চেয়ে দ্রুত পাঠাচ্ছে! Flow Control গ্রাহকের সিগন্যাল পাঠিয়ে প্রেরকের গতি কমিয়ে ডাটা নষ্ট হওয়া রোধ করে।
              </p>
            ) : (
              <p className="text-teal font-medium">
                প্রেরক ({senderRate} Mbps) এবং গ্রাহকের ({receiverRate} Mbps) গতি সামঞ্জস্যপূর্ণ থাকায় কোনো ডাটা হারানো ছাড়াই ফ্রেম গৃহীত হচ্ছে।
              </p>
            )}
          </div>
        </div>
      </div>

      {/* 3. Ethernet Cabling Comparator */}
      <div className="rounded-lg border border-border bg-surface-inset p-4 sm:p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-base font-bold">৩। Ethernet Cabling তুলনা (ক্লিক করে দেখুন)</p>
          <div className="flex flex-wrap gap-1.5">
            {(['10Base5', '10Base2', '10BaseT', '10BaseFL'] as TEthernetStd[]).map((std) => (
              <button
                key={std}
                type="button"
                onClick={() => setEth(std)}
                className={`rounded border px-3 py-1 font-mono text-[14px] font-semibold transition ${
                  eth === std
                    ? 'border-accent bg-accent text-white'
                    : 'border-border bg-card text-foreground hover:bg-background'
                }`}
              >
                {std}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 rounded-lg border border-border bg-card p-4 text-[15px]">
          <div>
            <span className="font-bold text-muted-foreground">প্রচলিত নাম:</span> {activeEth.alias}
          </div>
          <div>
            <span className="font-bold text-muted-foreground">ক্যাবল:</span> {activeEth.cable}
          </div>
          <div>
            <span className="font-bold text-muted-foreground">সর্বোচ্চ দূরত্ব:</span>{' '}
            <span className="font-semibold text-teal">{activeEth.maxDistance}</span>
          </div>
          <div>
            <span className="font-bold text-muted-foreground">টপোলজি:</span> {activeEth.topology}
          </div>
          <div>
            <span className="font-bold text-muted-foreground">কানেক্টর:</span> {activeEth.connector}
          </div>
          <div>
            <span className="font-bold text-muted-foreground">গতি:</span> {activeEth.speed}
          </div>
        </div>
      </div>
    </div>
  );
}
