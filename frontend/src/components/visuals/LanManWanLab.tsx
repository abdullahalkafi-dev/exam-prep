'use client';

import React, { useState } from 'react';

type TNetScale = 'lan' | 'man' | 'wan';
type TArchMode = 'cs' | 'p2p';

const SCALE_DATA: Record<
  TNetScale,
  {
    title: string;
    fullName: string;
    range: string;
    speed: string;
    errorRate: string;
    media: string;
    ownership: string;
    example: string;
    csCaption: string;
    p2pCaption: string;
  }
> = {
  lan: {
    title: 'LAN (লোকাল এরিয়া)',
    fullName: 'Local Area Network',
    range: '১ মিটার – ১/১০ কিমি (রুম, ভবন বা ক্যাম্পাস)',
    speed: 'অত্যন্ত বেশি (১০০ Mbps – ১০ Gbps)',
    errorRate: 'সবচেয়ে কম',
    media: 'টুইস্টেড পেয়ার, কো-অ্যাক্সিয়াল, অপটিক্যাল ফাইবার',
    ownership: 'ব্যক্তিগত বা একক প্রতিষ্ঠান',
    example: 'কম্পিউটার ল্যাব, অফিস বা বাসার Wi-Fi নেটওয়ার্ক',
    csCaption:
      'LAN + Client-Server: কেন্দ্রে একটি শক্তিশালী Server থাকে; C1, C2, C3 ক্লায়েন্ট পিসিগুলো সার্ভার থেকে ফাইল ও অনুমতি নেয়।',
    p2pCaption:
      'LAN + Peer-to-Peer: কোনো কেন্দ্রীয় সার্ভার নেই! P1, P2, P3, P4 প্রতিটি পিসি সমানভাবে পরস্পরের সাথে ফাইল ও প্রিন্টার শেয়ার করছে।',
  },
  man: {
    title: 'MAN (মেট্রোপলিটন এরিয়া)',
    fullName: 'Metropolitan Area Network',
    range: '১০ কিমি – ১০০ কিমি (একটি সম্পূর্ণ শহর)',
    speed: 'উচ্চ গতি (১০ – ১০০+ Mbps)',
    errorRate: 'মাঝারি',
    media: 'অপটিক্যাল ফাইবার ব্যাকবোন ও মাইক্রোওয়েভ',
    ownership: 'বড় সংস্থা বা শহরের কেবল/টেলিকম কর্তৃপক্ষ',
    example: 'একটি শহরের কেবল টিভি বা ব্যাংকের শাখাগুলোর সংযোগ',
    csCaption:
      'MAN + Client-Server: শহরের প্রধান কেন্দ্রীয় Main Server-এর অধীনে LAN-1, LAN-2 ও LAN-3 শাখাগুলো ডাটা আদান-প্রদান করে।',
    p2pCaption:
      'MAN + Peer-to-Peer: কেন্দ্রীয় সার্ভার ছাড়াই LAN-1, LAN-2 ও LAN-3 সরাসরি ফাইবার রিং-এ সমমর্যাদায় সংযুক্ত থাকে।',
  },
  wan: {
    title: 'WAN (ওয়াইড এরিয়া)',
    fullName: 'Wide Area Network',
    range: 'সীমাহীন (দেশ, মহাদেশ ও সমগ্র বিশ্ব)',
    speed: 'অপেক্ষাকৃত কম (দূরত্বের কারণে)',
    errorRate: 'তুলনামূলক বেশি',
    media: 'টেলিফোন লাইন, সাবমেরিন ক্যাবল ও স্যাটেলাইট',
    ownership: 'একাধিক আন্তর্জাতিক সংস্থা ও টেলিকম অপারেটর',
    example: 'ইন্টারনেট (Internet), আন্তর্জাতিক এটিএম নেটওয়ার্ক',
    csCaption:
      'WAN + Client-Server: বিশ্বজুড়ে ঢাকা ও লন্ডনের গ্রাহক (Client) স্যাটেলাইট/ক্লাউড Main Server থেকে সেবা গ্রহণ করে।',
    p2pCaption:
      'WAN + Peer-to-Peer: কেন্দ্রীয় সার্ভার ছাড়াই ঢাকা, লন্ডন ও টোকিওর নোডগুলো ডিস্ট্রিবিউটেড পিয়ার লিংকে (যেমন BitTorrent) যুক্ত হয়।',
  },
};

const ARCH_DATA: Record<
  TArchMode,
  {
    title: string;
    badge: string;
    control: string;
    summary: string;
    costSecurity: string;
  }
> = {
  cs: {
    title: 'Client-Server আর্কিটেকচার',
    badge: 'Centralized Control',
    control: 'কেন্দ্রীয় Server সব ডাটা, লগইন ও নিরাপত্তা নিয়ন্ত্রণ করে।',
    summary:
      'বড় ল্যাব, অফিস বা ইন্টারনেট সেবায় সার্ভার ২৪ ঘণ্টা সার্ভিস দেয় এবং ক্লায়েন্ট পিসিগুলো অনুরোধ (Request) পাঠিয়ে সেবা নেয়।',
    costSecurity: 'নিরাপত্তা ও ব্যাকআপ বেশি, তবে ডেডিকেটেড সার্ভারের খরচ বেশি।',
  },
  p2p: {
    title: 'Peer-to-Peer (P2P) আর্কিটেকচার',
    badge: 'Decentralized · সমান অধিকার',
    control: 'কোনো কেন্দ্রীয় সার্ভার নেই — প্রতিটি কম্পিউটারই একসাথে Client ও Server।',
    summary:
      'ছোট অফিস, বাসা বা ফাইল-শেয়ারিংয়ে প্রতিটি নোড সমান ক্ষমতাসম্পন্ন হয়ে সরাসরি অন্য নোডের রিসোর্স ব্যবহার করে।',
    costSecurity: 'সেটআপ খরচ ও জটিলতা কম, তবে কেন্দ্রীয় নিরাপত্তা নিয়ন্ত্রণ দুর্বল।',
  },
};

export function LanManWanLab() {
  const [scale, setScale] = useState<TNetScale>('lan');
  const [archMode, setArchMode] = useState<TArchMode>('cs');
  const d = SCALE_DATA[scale];
  const arch = ARCH_DATA[archMode];

  return (
    <div className="figure-frame rounded-xl border border-border bg-card p-4 sm:p-7 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[15px] font-bold text-accent">চিত্র ১ · ইন্টারেক্টিভ নেটওয়ার্ক ল্যাব</p>
          <h4 className="text-xl sm:text-2xl font-bold mt-0.5">
            বিস্তৃতি (LAN · MAN · WAN) ও আর্কিটেকচার এক্সপ্লোরার
          </h4>
          <p className="text-base text-muted-foreground mt-0.5">
            নেটওয়ার্কের পরিসর এবং Client-Server বনাম Peer-to-Peer মোড বদলে দেখো সংযোগ কাঠামো কীভাবে বদলে যায়।
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(['lan', 'man', 'wan'] as TNetScale[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setScale(key)}
              className={`rounded border px-4 py-1.5 text-[15px] font-semibold uppercase transition ${
                scale === key
                  ? 'border-accent bg-accent text-white'
                  : 'border-border bg-background text-foreground hover:bg-surface-inset'
              }`}
            >
              {key}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Visual Stage */}
        <div
          className="lg:col-span-6 rounded-lg p-4 sm:p-5 flex flex-col justify-between text-[#f5efe2]"
          style={{ backgroundColor: 'var(--stage-bg)' }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 text-[14px] mb-2">
            <span className="font-mono text-[#f6c64f] font-bold">{d.fullName}</span>
            <div
              className="inline-flex rounded-lg border border-white/25 bg-black/25 p-0.5 text-[12px] sm:text-[13px]"
              role="group"
              aria-label="আর্কিটেকচার মোড নির্বাচন"
            >
              <button
                type="button"
                onClick={() => setArchMode('cs')}
                className={`rounded-md px-2.5 py-1 transition ${
                  archMode === 'cs'
                    ? 'bg-[#f6c64f] text-[#1f2659] font-bold'
                    : 'text-[#f5efe2]/80 hover:bg-white/10'
                }`}
              >
                Client-Server
              </button>
              <button
                type="button"
                onClick={() => setArchMode('p2p')}
                className={`rounded-md px-2.5 py-1 transition ${
                  archMode === 'p2p'
                    ? 'bg-[#2dd4bf] text-[#131a3a] font-bold'
                    : 'text-[#f5efe2]/80 hover:bg-white/10'
                }`}
              >
                Peer-to-Peer
              </button>
            </div>
          </div>

          <svg viewBox="0 0 380 220" className="w-full h-52">
            {/* Concentric Coverage Rings */}
            <circle cx="190" cy="110" r="95" fill="none" stroke="#9fb0e3" strokeOpacity={scale === 'wan' ? 0.9 : 0.2} strokeWidth="2" strokeDasharray="6 4" />
            <circle cx="190" cy="110" r="64" fill="none" stroke="#f6c64f" strokeOpacity={scale === 'man' || scale === 'wan' ? 0.9 : 0.22} strokeWidth="2" />
            <circle cx="190" cy="110" r="38" fill="#2dd4bf" fillOpacity={scale === 'lan' ? 0.16 : 0.06} stroke="#2dd4bf" strokeWidth="2" />

            {/* LAN + Client-Server */}
            {scale === 'lan' && archMode === 'cs' && (
              <>
                <line x1="190" y1="110" x2="152" y2="90" stroke="#f6c64f" strokeWidth="2" className="signal-flow" />
                <line x1="190" y1="110" x2="228" y2="90" stroke="#f6c64f" strokeWidth="2" className="signal-flow" />
                <line x1="190" y1="110" x2="190" y2="140" stroke="#f6c64f" strokeWidth="2" className="signal-flow" />
                <circle cx="190" cy="110" r="12" fill="#f6c64f" />
                <text x="190" y="113" textAnchor="middle" fontSize="9" fill="#1f2659" fontWeight="800">SRV</text>
                <circle cx="152" cy="90" r="8" fill="#2dd4bf" />
                <text x="152" y="93" textAnchor="middle" fontSize="8" fill="#131a3a" fontWeight="800">C1</text>
                <circle cx="228" cy="90" r="8" fill="#2dd4bf" />
                <text x="228" y="93" textAnchor="middle" fontSize="8" fill="#131a3a" fontWeight="800">C2</text>
                <circle cx="190" cy="140" r="8" fill="#2dd4bf" />
                <text x="190" y="143" textAnchor="middle" fontSize="8" fill="#131a3a" fontWeight="800">C3</text>
                <text x="190" y="168" textAnchor="middle" fontSize="11.5" fill="#f6c64f" fontWeight="700">
                  কেন্দ্রীয় সার্ভার → ক্লায়েন্ট পিসি (LAN)
                </text>
              </>
            )}

            {/* LAN + Peer-to-Peer */}
            {scale === 'lan' && archMode === 'p2p' && (
              <>
                <line x1="190" y1="80" x2="220" y2="110" stroke="#2dd4bf" strokeWidth="2" className="signal-flow" />
                <line x1="220" y1="110" x2="190" y2="140" stroke="#2dd4bf" strokeWidth="2" className="signal-flow" />
                <line x1="190" y1="140" x2="160" y2="110" stroke="#2dd4bf" strokeWidth="2" className="signal-flow" />
                <line x1="160" y1="110" x2="190" y2="80" stroke="#2dd4bf" strokeWidth="2" className="signal-flow" />
                <line x1="160" y1="110" x2="220" y2="110" stroke="#2dd4bf" strokeWidth="1.5" strokeDasharray="3 3" />
                <circle cx="190" cy="80" r="8" fill="#2dd4bf" />
                <text x="190" y="83" textAnchor="middle" fontSize="8" fill="#131a3a" fontWeight="800">P1</text>
                <circle cx="220" cy="110" r="8" fill="#2dd4bf" />
                <text x="220" y="113" textAnchor="middle" fontSize="8" fill="#131a3a" fontWeight="800">P2</text>
                <circle cx="190" cy="140" r="8" fill="#2dd4bf" />
                <text x="190" y="143" textAnchor="middle" fontSize="8" fill="#131a3a" fontWeight="800">P3</text>
                <circle cx="160" cy="110" r="8" fill="#2dd4bf" />
                <text x="160" y="113" textAnchor="middle" fontSize="8" fill="#131a3a" fontWeight="800">P4</text>
                <text x="190" y="168" textAnchor="middle" fontSize="11.5" fill="#2dd4bf" fontWeight="700">
                  সার্ভারবিহীন সরাসরি পিয়ার-টু-পিয়ার (LAN)
                </text>
              </>
            )}

            {/* MAN + Client-Server */}
            {scale === 'man' && archMode === 'cs' && (
              <>
                <line x1="190" y1="110" x2="132" y2="80" stroke="#f6c64f" strokeWidth="2.5" className="signal-flow" />
                <line x1="190" y1="110" x2="248" y2="80" stroke="#f6c64f" strokeWidth="2.5" className="signal-flow" />
                <line x1="190" y1="110" x2="190" y2="162" stroke="#f6c64f" strokeWidth="2.5" className="signal-flow" />
                <rect x="112" y="68" width="40" height="22" rx="4" fill="#131a3a" stroke="#2dd4bf" strokeWidth="1.5" />
                <text x="132" y="83" textAnchor="middle" fontSize="10" fill="#fff">LAN-1</text>
                <rect x="228" y="68" width="40" height="22" rx="4" fill="#131a3a" stroke="#2dd4bf" strokeWidth="1.5" />
                <text x="248" y="83" textAnchor="middle" fontSize="10" fill="#fff">LAN-2</text>
                <rect x="170" y="152" width="40" height="22" rx="4" fill="#131a3a" stroke="#2dd4bf" strokeWidth="1.5" />
                <text x="190" y="167" textAnchor="middle" fontSize="10" fill="#fff">LAN-3</text>
                <circle cx="190" cy="110" r="13" fill="#f6c64f" />
                <text x="190" y="113" textAnchor="middle" fontSize="9" fill="#1f2659" fontWeight="800">SRV</text>
                <text x="190" y="34" textAnchor="middle" fontSize="12" fill="#f6c64f" fontWeight="700">
                  শহর জুড়ে Main Server হাব (MAN)
                </text>
              </>
            )}

            {/* MAN + Peer-to-Peer */}
            {scale === 'man' && archMode === 'p2p' && (
              <>
                <line x1="132" y1="80" x2="248" y2="80" stroke="#2dd4bf" strokeWidth="2.5" className="signal-flow" />
                <line x1="248" y1="80" x2="190" y2="162" stroke="#2dd4bf" strokeWidth="2.5" className="signal-flow" />
                <line x1="190" y1="162" x2="132" y2="80" stroke="#2dd4bf" strokeWidth="2.5" className="signal-flow" />
                <rect x="110" y="68" width="44" height="22" rx="4" fill="#131a3a" stroke="#2dd4bf" strokeWidth="1.5" />
                <text x="132" y="83" textAnchor="middle" fontSize="10" fill="#2dd4bf" fontWeight="700">LAN-1</text>
                <rect x="226" y="68" width="44" height="22" rx="4" fill="#131a3a" stroke="#2dd4bf" strokeWidth="1.5" />
                <text x="248" y="83" textAnchor="middle" fontSize="10" fill="#2dd4bf" fontWeight="700">LAN-2</text>
                <rect x="168" y="152" width="44" height="22" rx="4" fill="#131a3a" stroke="#2dd4bf" strokeWidth="1.5" />
                <text x="190" y="167" textAnchor="middle" fontSize="10" fill="#2dd4bf" fontWeight="700">LAN-3</text>
                <text x="190" y="34" textAnchor="middle" fontSize="12" fill="#2dd4bf" fontWeight="700">
                  সার্ভারবিহীন ফাইবার পিয়ার রিং (MAN P2P)
                </text>
              </>
            )}

            {/* WAN + Client-Server */}
            {scale === 'wan' && archMode === 'cs' && (
              <>
                <line x1="108" y1="122" x2="190" y2="42" stroke="#f6c64f" strokeWidth="2" className="signal-flow" />
                <line x1="272" y1="122" x2="190" y2="42" stroke="#f6c64f" strokeWidth="2" className="signal-flow" />
                <line x1="108" y1="122" x2="272" y2="122" stroke="#9fb0e3" strokeWidth="1.5" strokeDasharray="4 4" />
                <rect x="136" y="25" width="108" height="26" rx="5" fill="#b3322b" stroke="#f6c64f" strokeWidth="1.5" />
                <text x="190" y="42" textAnchor="middle" fontSize="10.5" fill="#fff" fontWeight="700">Cloud Main Server</text>
                <rect x="74" y="109" width="68" height="24" rx="4" fill="#131a3a" stroke="#2dd4bf" />
                <text x="108" y="125" textAnchor="middle" fontSize="10.5" fill="#fff">ঢাকা (Client)</text>
                <rect x="238" y="109" width="68" height="24" rx="4" fill="#131a3a" stroke="#2dd4bf" />
                <text x="272" y="125" textAnchor="middle" fontSize="10.5" fill="#fff">লন্ডন (Client)</text>
                <text x="190" y="198" textAnchor="middle" fontSize="12" fill="#f6c64f" fontWeight="700">
                  কেন্দ্রীয় ক্লাউড সার্ভার ভিত্তিক WAN
                </text>
              </>
            )}

            {/* WAN + Peer-to-Peer */}
            {scale === 'wan' && archMode === 'p2p' && (
              <>
                <line x1="108" y1="132" x2="190" y2="44" stroke="#2dd4bf" strokeWidth="2" className="signal-flow" />
                <line x1="272" y1="132" x2="190" y2="44" stroke="#2dd4bf" strokeWidth="2" className="signal-flow" />
                <line x1="108" y1="132" x2="272" y2="132" stroke="#2dd4bf" strokeWidth="2" className="signal-flow" />
                <rect x="152" y="30" width="76" height="24" rx="4" fill="#131a3a" stroke="#2dd4bf" strokeWidth="1.5" />
                <text x="190" y="46" textAnchor="middle" fontSize="10.5" fill="#2dd4bf" fontWeight="700">টোকিও (Peer)</text>
                <rect x="74" y="120" width="68" height="24" rx="4" fill="#131a3a" stroke="#2dd4bf" strokeWidth="1.5" />
                <text x="108" y="136" textAnchor="middle" fontSize="10.5" fill="#2dd4bf" fontWeight="700">ঢাকা (Peer)</text>
                <rect x="238" y="120" width="68" height="24" rx="4" fill="#131a3a" stroke="#2dd4bf" strokeWidth="1.5" />
                <text x="272" y="136" textAnchor="middle" fontSize="10.5" fill="#2dd4bf" fontWeight="700">লন্ডন (Peer)</text>
                <text x="190" y="198" textAnchor="middle" fontSize="12" fill="#2dd4bf" fontWeight="700">
                  সার্ভারবিহীন গ্লোবাল পিয়ার নেটওয়ার্ক (WAN P2P)
                </text>
              </>
            )}
          </svg>

          <p className="text-[15px] text-[#f5efe2]/95 border-t border-white/15 pt-2.5 leading-relaxed">
            {archMode === 'cs' ? d.csCaption : d.p2pCaption}
          </p>
        </div>

        {/* Right Warm Paper Spec Panel */}
        <div className="lg:col-span-6 rounded-lg border border-border bg-background p-4 sm:p-5 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <div className="border-b border-border pb-2.5">
              <h5 className="text-xl font-bold">{d.title}</h5>
              <p className="en-sub text-muted-foreground">{d.fullName}</p>
            </div>
            <dl className="space-y-2.5 text-[15px] sm:text-[16px]">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-0.5 sm:gap-2">
                <dt className="sm:col-span-4 font-bold text-muted-foreground">বিস্তৃতি</dt>
                <dd className="sm:col-span-8">{d.range}</dd>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-0.5 sm:gap-2">
                <dt className="sm:col-span-4 font-bold text-muted-foreground">গতি</dt>
                <dd className="sm:col-span-8 font-semibold text-teal">{d.speed}</dd>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-0.5 sm:gap-2">
                <dt className="sm:col-span-4 font-bold text-muted-foreground">ত্রুটির হার</dt>
                <dd className="sm:col-span-8">{d.errorRate}</dd>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-0.5 sm:gap-2">
                <dt className="sm:col-span-4 font-bold text-muted-foreground">মাধ্যম</dt>
                <dd className="sm:col-span-8">{d.media}</dd>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-0.5 sm:gap-2">
                <dt className="sm:col-span-4 font-bold text-muted-foreground">মালিকানা</dt>
                <dd className="sm:col-span-8">{d.ownership}</dd>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-0.5 sm:gap-2">
                <dt className="sm:col-span-4 font-bold text-muted-foreground">উদাহরণ</dt>
                <dd className="sm:col-span-8">{d.example}</dd>
              </div>
            </dl>
          </div>

          {/* Active Architecture Mode Detail Card */}
          <div className="rounded-lg border border-border bg-surface-inset p-3.5 space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-[15px] font-bold text-accent">{arch.title}</p>
              <span className="rounded border border-border bg-card px-2 py-0.5 font-mono text-[11px] font-semibold text-teal">
                {arch.badge}
              </span>
            </div>
            <p className="text-[14px] sm:text-[15px] leading-relaxed">
              <strong>নিয়ন্ত্রণ:</strong> {arch.control}
            </p>
            <p className="text-[14px] text-muted-foreground leading-relaxed">{arch.costSecurity}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
