'use client';

import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, Cloud, Cpu, Droplets, Fan, Radio, Thermometer } from 'lucide-react';
import { PIN_KIND_META, RPI_PINS } from './rpiPinout';

type TChapter = 1 | 2 | 3 | 4 | 5;

const BN = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
const bn = (n: number | string) => String(n).replace(/\d/g, (d) => BN[Number(d)]);

function LabHeader({ chapter, kicker, title, hint }: { chapter: TChapter; kicker: string; title: string; hint: string }) {
  return (
    <div>
      <p className="text-[15px] font-bold text-accent">অধ্যায় {bn(chapter)} · {kicker}</p>
      <h4 className="text-xl sm:text-2xl font-bold mt-0.5">{title}</h4>
      <p className="text-base text-muted-foreground mt-0.5">{hint}</p>
    </div>
  );
}

function Toggle({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded border px-3 py-1.5 text-[13.5px] font-semibold transition ${
        active ? 'border-accent bg-accent text-white' : 'border-border bg-card hover:bg-surface-inset'
      }`}
    >
      {children}
    </button>
  );
}

// ---------------- Chapter 1: IoT 5-layer architecture + Edge vs Cloud ----------------
const LAYERS = [
  { key: 'B', name: 'বিজনেস লেয়ার', eng: 'Business Layer', role: 'পুরো IoT সিস্টেম পরিচালনা, রিপোর্ট, ব্যবসায়িক মডেল ও সিদ্ধান্ত।', example: 'মাসিক বিদ্যুৎ খরচের রিপোর্ট দেখে কোম্পানি নতুন নীতি ঠিক করে।' },
  { key: 'A', name: 'অ্যাপ্লিকেশন লেয়ার', eng: 'Application Layer', role: 'ব্যবহারকারীকে অ্যাপ/ড্যাশবোর্ডে সেবা দেয়।', example: 'মোবাইল অ্যাপে ঘরের তাপমাত্রা দেখা ও এসি চালু করা।' },
  { key: 'D', name: 'ডাটা (মিডলওয়্যার) লেয়ার', eng: 'Middleware Layer', role: 'ডাটা সংরক্ষণ, ফিল্টার ও প্রক্রিয়াকরণ (Edge/Cloud)।', example: 'ক্লাউড ডাটাবেসে প্রতি মিনিটের তাপমাত্রা জমা হয় ও গড় হিসাব হয়।' },
  { key: 'N', name: 'নেটওয়ার্ক লেয়ার', eng: 'Network Layer', role: 'Wi-Fi, ব্লুটুথ, সেলুলার ও MQTT/CoAP দিয়ে ডাটা পাঠায়।', example: 'সেন্সরের মান Wi-Fi রাউটার হয়ে MQTT দিয়ে সার্ভারে যায়।' },
  { key: 'P', name: 'পারসেপশন লেয়ার', eng: 'Perception (Physical) Layer', role: 'সেন্সর ও অ্যাকচুয়েটর দিয়ে পরিবেশ থেকে Raw ডাটা সংগ্রহ।', example: 'DHT11 সেন্সর ঘরের তাপমাত্রা ৩২°C মাপে।' },
];

function Chapter1Lab() {
  const [active, setActive] = useState(4);
  const [mode, setMode] = useState<'edge' | 'cloud'>('edge');
  const layer = LAYERS[active];
  return (
    <div className="figure-frame rounded-xl border border-border bg-card p-4 sm:p-7 space-y-5">
      <LabHeader chapter={1} kicker="ইন্টারেক্টিভ IoT আর্কিটেকচার ল্যাব" title="৫-লেয়ার স্তূপ (P-N-D-A-B) ও Edge বনাম Cloud" hint="যেকোনো লেয়ারে ক্লিক করে তার কাজ ও উদাহরণ দেখো, তারপর Edge/Cloud টগল করে লেটেন্সি তুলনা করো।" />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 space-y-1.5">
          {LAYERS.map((l, i) => (
            <button
              key={l.key}
              type="button"
              onClick={() => setActive(i)}
              className={`w-full flex items-center gap-3 rounded-lg border px-3 py-2.5 text-left transition ${
                active === i ? 'border-accent bg-accent/10' : 'border-border bg-background hover:bg-surface-inset'
              }`}
            >
              <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md font-mono font-extrabold ${active === i ? 'bg-accent text-white' : 'bg-surface-inset'}`}>{l.key}</span>
              <span>
                <span className="block text-[15px] font-bold">{bn(5 - i)}। {l.name}</span>
                <span className="block text-[12.5px] text-muted-foreground">{l.eng}</span>
              </span>
            </button>
          ))}
          <p className="text-[12.5px] text-muted-foreground pt-1">ডাটা নিচ থেকে ওপরে যায়: P → N → D → A → B</p>
        </div>
        <div className="lg:col-span-6 space-y-4">
          <div className="rounded-lg bg-surface-inset p-4 space-y-1.5 text-[15px]">
            <p className="font-bold">{layer.name} ({layer.eng})</p>
            <p>{layer.role}</p>
            <p className="text-foreground/80"><span className="font-semibold">উদাহরণ:</span> {layer.example}</p>
          </div>
          <div className="rounded-lg p-4 text-[#f5efe2] space-y-3" style={{ backgroundColor: 'var(--stage-bg)' }}>
            <div className="flex gap-2">
              {(['edge', 'cloud'] as const).map((m) => (
                <button key={m} type="button" onClick={() => setMode(m)} className={`rounded px-3 py-1.5 text-[13.5px] font-bold transition ${mode === m ? 'bg-[#f6c64f] text-[#131a3a]' : 'bg-white/10 hover:bg-white/20'}`}>
                  {m === 'edge' ? 'Edge কম্পিউটিং' : 'Cloud কম্পিউটিং'}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 text-[13.5px]">
              <Thermometer className="h-5 w-5 text-[#2dd4bf]" /> সেন্সর
              <span className="flex-1 border-t border-dashed border-white/40" />
              {mode === 'edge' ? <><Cpu className="h-5 w-5 text-[#f6c64f]" /> কাছের গেটওয়ে</> : <><Cloud className="h-5 w-5 text-[#f6c64f]" /> দূরের ডাটা সেন্টার</>}
            </div>
            <ul className="space-y-1 text-[14px]">
              {mode === 'edge' ? (
                <>
                  <li>⚡ লেটেন্সি কম (~৫ ms), রিয়েল-টাইমে উপযুক্ত</li>
                  <li>📴 ইন্টারনেট না থাকলেও কাজ চলে</li>
                  <li>🔒 ডাটা স্থানীয় থাকে, গোপনীয়তা ভালো</li>
                  <li>📦 স্কেলেবিলিটি সীমিত</li>
                </>
              ) : (
                <>
                  <li>🐢 লেটেন্সি বেশি (~১০০+ ms), দূরত্বের কারণে</li>
                  <li>🌐 স্থিতিশীল ইন্টারনেট প্রয়োজন</li>
                  <li>⚠️ দূরে ডাটা থাকায় গোপনীয়তার উদ্বেগ</li>
                  <li>📈 সার্ভার ও ভার্চুয়ালাইজেশনে উচ্চ স্কেলেবিলিটি</li>
                </>
              )}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------- Chapter 2: Sensor → Controller → Actuator ----------------
const SENSOR_SCENES = [
  { id: 'temp', sensor: 'তাপমাত্রা সেন্সর', unit: '°C', min: 15, max: 45, threshold: 30, actuator: 'ফ্যান/এসি (মোটর)', onText: 'তাপমাত্রা বেশি → ফ্যান চালু', offText: 'তাপমাত্রা স্বাভাবিক → ফ্যান বন্ধ', above: true },
  { id: 'soil', sensor: 'মাটির আর্দ্রতা সেন্সর', unit: '%', min: 0, max: 100, threshold: 35, actuator: 'পানির পাম্প (রিলে)', onText: 'মাটি শুকনো → পাম্প চালু', offText: 'মাটি ভেজা → পাম্প বন্ধ', above: false },
  { id: 'light', sensor: 'আলোক সেন্সর (LDR)', unit: ' lux', min: 0, max: 1000, threshold: 200, actuator: 'স্ট্রিট লাইট (রিলে)', onText: 'অন্ধকার → লাইট চালু', offText: 'দিনের আলো → লাইট বন্ধ', above: false },
];

function Chapter2Lab() {
  const [sceneIdx, setSceneIdx] = useState(0);
  const scene = SENSOR_SCENES[sceneIdx];
  const [value, setValue] = useState(26);
  const on = scene.above ? value > scene.threshold : value < scene.threshold;
  const pickScene = (i: number) => {
    setSceneIdx(i);
    const s = SENSOR_SCENES[i];
    setValue(Math.round((s.min + s.max) / 2));
  };
  return (
    <div className="figure-frame rounded-xl border border-border bg-card p-4 sm:p-7 space-y-5">
      <LabHeader chapter={2} kicker="ইন্টারেক্টিভ সেন্সর-অ্যাকচুয়েটর ল্যাব" title="সেন্সর অনুভব করে, অ্যাকচুয়েটর কাজ করে" hint="একটি দৃশ্য বেছে নাও, স্লাইডার দিয়ে পরিবেশ বদলাও এবং দেখো কখন অ্যাকচুয়েটর চালু হয়।" />
      <div className="flex flex-wrap gap-1.5">
        {SENSOR_SCENES.map((s, i) => (
          <Toggle key={s.id} active={sceneIdx === i} onClick={() => pickScene(i)}>{s.sensor}</Toggle>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-stretch text-center">
        <div className="rounded-lg border border-border bg-background p-4 space-y-2">
          <p className="text-[12.5px] font-bold text-muted-foreground">১. সেন্সর (ইনপুট)</p>
          <p className="font-bold">{scene.sensor}</p>
          <p className="font-mono text-2xl font-extrabold text-accent">{value}{scene.unit}</p>
          <input type="range" min={scene.min} max={scene.max} value={value} onChange={(e) => setValue(Number(e.target.value))} className="w-full accent-[var(--accent)]" aria-label="সেন্সরের মান" />
        </div>
        <div className="rounded-lg p-4 space-y-2 text-[#f5efe2]" style={{ backgroundColor: 'var(--stage-bg)' }}>
          <p className="text-[12.5px] font-bold text-white/70">২. মাইক্রোকন্ট্রোলার (সিদ্ধান্ত)</p>
          <Cpu className="mx-auto h-8 w-8 text-[#f6c64f]" />
          <p className="font-mono text-[13.5px]">
            if (value {scene.above ? '>' : '<'} {scene.threshold}) → ON
          </p>
        </div>
        <div className={`rounded-lg border p-4 space-y-2 transition ${on ? 'border-teal bg-teal/10' : 'border-border bg-background'}`}>
          <p className="text-[12.5px] font-bold text-muted-foreground">৩. অ্যাকচুয়েটর (আউটপুট)</p>
          <p className="font-bold">{scene.actuator}</p>
          <p className={`text-lg font-extrabold ${on ? 'text-teal' : 'text-muted-foreground'}`}>{on ? 'চালু (ON)' : 'বন্ধ (OFF)'}</p>
          <p className="text-[13.5px]">{on ? scene.onText : scene.offText}</p>
        </div>
      </div>
    </div>
  );
}

// ---------------- Chapter 3: Raspberry Pi GPIO explorer + Arduino vs Pi ----------------
type TPinKindKey = keyof typeof PIN_KIND_META;

function FullPinHeader({ pinNo, onPick }: { pinNo: number; onPick: (n: number) => void }) {
  const [focus, setFocus] = useState<TPinKindKey | null>(null);
  const rows = Array.from({ length: 20 }, (_, i) => [RPI_PINS[i * 2], RPI_PINS[i * 2 + 1]] as const);
  const kinds = Object.keys(PIN_KIND_META) as TPinKindKey[];
  const count = (k: TPinKindKey) => RPI_PINS.filter((p) => p.kind === k).length;
  const dim = (k: TPinKindKey) => (focus && focus !== k ? 'opacity-25' : '');
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1.5">
        <Toggle active={focus === null} onClick={() => setFocus(null)}>সব ধরন</Toggle>
        {kinds.map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setFocus(focus === k ? null : k)}
            className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-1.5 text-[13px] font-semibold transition ${
              focus === k ? 'border-accent bg-accent/10' : 'border-border bg-card hover:bg-surface-inset'
            }`}
          >
            <span className="inline-block h-3 w-3 rounded-full" style={{ backgroundColor: PIN_KIND_META[k].color }} />
            {PIN_KIND_META[k].name} ({bn(count(k))})
          </button>
        ))}
      </div>

      <div className="overflow-x-auto">
        <div className="mx-auto w-max rounded-lg p-3" style={{ backgroundColor: 'var(--stage-bg)' }}>
          {rows.map(([odd, even]) => (
            <div key={odd.pin} className="grid grid-cols-[minmax(0,1fr)_auto_auto_minmax(0,1fr)] items-center gap-x-1.5 py-[3px]">
              <button type="button" onClick={() => onPick(odd.pin)} className={`text-right font-mono text-[12px] sm:text-[13px] font-semibold text-[#f5efe2] transition ${dim(odd.kind)} ${pinNo === odd.pin ? 'text-[#f6c64f]' : ''}`}>
                {odd.label}
              </button>
              <button type="button" onClick={() => onPick(odd.pin)} className={`h-7 w-7 rounded-full text-[11px] font-bold text-white transition ${dim(odd.kind)} ${pinNo === odd.pin ? 'ring-2 ring-[#f6c64f]' : ''}`} style={{ backgroundColor: PIN_KIND_META[odd.kind].color }}>
                {odd.pin}
              </button>
              <button type="button" onClick={() => onPick(even.pin)} className={`h-7 w-7 rounded-full text-[11px] font-bold text-white transition ${dim(even.kind)} ${pinNo === even.pin ? 'ring-2 ring-[#f6c64f]' : ''}`} style={{ backgroundColor: PIN_KIND_META[even.kind].color }}>
                {even.pin}
              </button>
              <button type="button" onClick={() => onPick(even.pin)} className={`text-left font-mono text-[12px] sm:text-[13px] font-semibold text-[#f5efe2] transition ${dim(even.kind)} ${pinNo === even.pin ? 'text-[#f6c64f]' : ''}`}>
                {even.label}
              </button>
            </div>
          ))}
          <p className="pt-2 text-center text-[11.5px] text-white/60">বিজোড় পিন (১, ৩, ৫ …) বামে · জোড় পিন (২, ৪, ৬ …) ডানে</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {kinds.map((k) => (
          <div key={k} className={`rounded-lg border border-border bg-background p-3 text-[14px] transition ${dim(k)}`}>
            <p className="inline-flex items-center gap-1.5 font-bold">
              <span className="inline-block h-3 w-3 rounded-full" style={{ backgroundColor: PIN_KIND_META[k].color }} />
              {PIN_KIND_META[k].name}
            </p>
            <p className="font-mono text-[12.5px] text-muted-foreground">
              পিন: {RPI_PINS.filter((p) => p.kind === k).map((p) => bn(p.pin)).join(', ')}
            </p>
            <p className="mt-0.5">{PIN_KIND_META[k].desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function Chapter3Lab() {
  const [pinNo, setPinNo] = useState(11);
  const [view, setView] = useState<'all' | 'click'>('all');
  const [compare, setCompare] = useState(false);
  const pin = RPI_PINS[pinNo - 1];
  const meta = PIN_KIND_META[pin.kind];
  const pinCard = (
    <div className="rounded-lg bg-surface-inset p-4 space-y-1.5 text-[15px]">
      <p className="font-mono text-lg font-extrabold">পিন {bn(pin.pin)} · {pin.label}</p>
      <p className="inline-flex items-center gap-1.5 font-bold">
        <span className="inline-block h-3 w-3 rounded-full" style={{ backgroundColor: meta.color }} /> {meta.name}
      </p>
      <p>{meta.desc}</p>
    </div>
  );
  return (
    <div className="figure-frame rounded-xl border border-border bg-card p-4 sm:p-7 space-y-5">
      <LabHeader chapter={3} kicker="ইন্টারেক্টিভ GPIO ল্যাব" title="Raspberry Pi ৪০-পিন হেডার এক্সপ্লোরার" hint="‘সব পিন একসাথে’ দেখায় প্রতিটি পিনের নাম; ধরন বাছলে সেই পিনগুলো আলাদা হয়ে দেখা যায়। ‘ক্লিক করে দেখো’ মোডে একটি করে পিন বিস্তারিত দেখো।" />
      <div className="flex flex-wrap gap-1.5">
        <Toggle active={view === 'all'} onClick={() => setView('all')}>সব পিন একসাথে</Toggle>
        <Toggle active={view === 'click'} onClick={() => setView('click')}>ক্লিক করে দেখো</Toggle>
      </div>

      {view === 'all' ? (
        <div className="space-y-4">
          <FullPinHeader pinNo={pinNo} onPick={setPinNo} />
          {pinCard}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 flex justify-center">
            <div className="grid grid-cols-2 gap-1.5 rounded-lg p-3" style={{ backgroundColor: 'var(--stage-bg)' }}>
              {RPI_PINS.map((p) => (
                <button
                  key={p.pin}
                  type="button"
                  onClick={() => setPinNo(p.pin)}
                  title={p.label}
                  className={`h-8 w-8 rounded-full text-[11px] font-bold text-white transition ${pinNo === p.pin ? 'ring-2 ring-[#f6c64f] scale-110' : 'opacity-90 hover:opacity-100'}`}
                  style={{ backgroundColor: PIN_KIND_META[p.kind].color }}
                >
                  {p.pin}
                </button>
              ))}
            </div>
          </div>
          <div className="lg:col-span-7">{pinCard}</div>
        </div>
      )}

      <div className="space-y-4">
          <button type="button" onClick={() => setCompare((c) => !c)} className="rounded-lg border border-teal bg-teal px-3.5 py-1.5 text-[14px] font-bold text-white">
            {compare ? 'তুলনা লুকাও' : 'Arduino বনাম Raspberry Pi তুলনা দেখো'}
          </button>
          {compare && (
            <div className="overflow-x-auto">
              <table className="w-full text-[14px] border border-border">
                <thead className="bg-surface-inset">
                  <tr><th className="p-2 text-left">বিষয়</th><th className="p-2 text-left">Arduino Uno</th><th className="p-2 text-left">Raspberry Pi</th></tr>
                </thead>
                <tbody>
                  {[
                    ['ধরন', 'মাইক্রোকন্ট্রোলার বোর্ড', 'পূর্ণাঙ্গ মিনি কম্পিউটার'],
                    ['প্রসেসর', 'ATmega328P · 16 MHz', 'BCM2837 কোয়াড-কোর · 1.2 GHz'],
                    ['মেমরি', '32KB Flash, 2KB SRAM', '১ GB RAM + microSD'],
                    ['অপারেটিং সিস্টেম', 'নেই (একটি স্কেচ চলে)', 'আছে (Raspberry Pi OS/Linux)'],
                    ['অ্যানালগ ইনপুট', '৬টি (10-bit ADC)', 'নেই (বাহ্যিক ADC লাগে)'],
                    ['লজিক ভোল্টেজ', '5V', '3.3V'],
                    ['ভাষা', 'Arduino C/C++', 'Python, C/C++, Java ইত্যাদি'],
                  ].map((r) => (
                    <tr key={r[0]} className="border-t border-border"><td className="p-2 font-semibold">{r[0]}</td><td className="p-2">{r[1]}</td><td className="p-2">{r[2]}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
      </div>
    </div>
  );
}

// ---------------- Chapter 4: Predictive maintenance in a smart factory ----------------
function Chapter4Lab() {
  const [vibration, setVibration] = useState(3);
  const [temp, setTemp] = useState(55);
  const health = Math.max(0, Math.min(100, Math.round(100 - (vibration - 2) * 9 - Math.max(0, temp - 60) * 1.6)));
  const daysLeft = Math.max(0, Math.round(health / 3));
  const state = health > 70 ? 'ok' : health > 40 ? 'warn' : 'fail';
  return (
    <div className="figure-frame rounded-xl border border-border bg-card p-4 sm:p-7 space-y-5">
      <LabHeader chapter={4} kicker="ইন্টারেক্টিভ স্মার্ট ফ্যাক্টরি ল্যাব" title="প্রেডিকটিভ মেইনটেন্যান্স সিমুলেটর" hint="মেশিনের কম্পন ও তাপমাত্রা বাড়িয়ে দেখো IIoT সিস্টেম কীভাবে নষ্ট হওয়ার আগেই সতর্ক করে।" />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 rounded-lg border border-border bg-background p-4 sm:p-5 space-y-4 text-[15px]">
          <label className="block space-y-1">
            <span className="font-semibold">কম্পন সেন্সর: {bn(vibration)} mm/s</span>
            <input type="range" min={1} max={12} value={vibration} onChange={(e) => setVibration(Number(e.target.value))} className="w-full" />
          </label>
          <label className="block space-y-1">
            <span className="font-semibold">তাপমাত্রা সেন্সর: {bn(temp)}°C</span>
            <input type="range" min={40} max={95} value={temp} onChange={(e) => setTemp(Number(e.target.value))} className="w-full" />
          </label>
          <p className="text-[13.5px] text-muted-foreground">সেন্সর → IIoT গেটওয়ে → ক্লাউডে ML মডেল → রক্ষণাবেক্ষণ টিমকে সতর্কবার্তা</p>
        </div>
        <div className="lg:col-span-6 rounded-lg p-4 sm:p-5 text-[#f5efe2] space-y-3" style={{ backgroundColor: 'var(--stage-bg)' }}>
          <p className="text-[13px] font-bold text-white/70">মেশিনের স্বাস্থ্য (Health Score)</p>
          <div className="h-4 w-full rounded-full bg-white/10 overflow-hidden">
            <div className="h-full rounded-full transition-all" style={{ width: `${health}%`, backgroundColor: state === 'ok' ? '#2dd4bf' : state === 'warn' ? '#f6c64f' : '#f87171' }} />
          </div>
          <p className="font-mono text-2xl font-extrabold">{bn(health)}%</p>
          <div className="flex items-start gap-2 rounded-md bg-black/25 p-3 text-[14.5px]">
            {state === 'ok' ? <CheckCircle2 className="h-5 w-5 shrink-0 text-[#2dd4bf]" /> : <AlertTriangle className="h-5 w-5 shrink-0 text-[#f6c64f]" />}
            <span>
              {state === 'ok' && 'মেশিন স্বাভাবিক। পরবর্তী পরিকল্পিত রক্ষণাবেক্ষণ পর্যন্ত চলবে।'}
              {state === 'warn' && `সতর্কতা: আনুমানিক ${bn(daysLeft)} দিনের মধ্যে বিয়ারিং নষ্ট হতে পারে। আগেই রক্ষণাবেক্ষণের সময় নির্ধারণ করো।`}
              {state === 'fail' && 'জরুরি: নষ্ট হওয়ার ঝুঁকি খুব বেশি! উৎপাদন বন্ধের আগেই মেশিন থামিয়ে মেরামত করো।'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------- Chapter 5: Smart irrigation (precision farming) ----------------
function Chapter5Lab() {
  const [moisture, setMoisture] = useState(28);
  const [rain, setRain] = useState(false);
  const pumpOn = moisture < 35 && !rain;
  return (
    <div className="figure-frame rounded-xl border border-border bg-card p-4 sm:p-7 space-y-5">
      <LabHeader chapter={5} kicker="ইন্টারেক্টিভ স্মার্ট কৃষি ল্যাব" title="স্মার্ট সেচ ব্যবস্থা (যথার্থ চাষ)" hint="মাটির আর্দ্রতা বদলাও এবং বৃষ্টির পূর্বাভাস চালু করে দেখো IoT কীভাবে পানির অপচয় রোধ করে।" />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 rounded-lg border border-border bg-background p-4 sm:p-5 space-y-4 text-[15px]">
          <label className="block space-y-1">
            <span className="inline-flex items-center gap-1.5 font-semibold"><Droplets className="h-4 w-4 text-accent" /> মাটির আর্দ্রতা সেন্সর: {bn(moisture)}%</span>
            <input type="range" min={0} max={100} value={moisture} onChange={(e) => setMoisture(Number(e.target.value))} className="w-full" />
          </label>
          <label className="flex items-center gap-2 font-semibold">
            <input type="checkbox" checked={rain} onChange={(e) => setRain(e.target.checked)} className="h-4 w-4" />
            <Radio className="h-4 w-4 text-accent" /> আবহাওয়া API: আগামী ৬ ঘণ্টায় বৃষ্টির সম্ভাবনা
          </label>
          <p className="text-[13.5px] text-muted-foreground">নিয়ম: আর্দ্রতা &lt; ৩৫% এবং বৃষ্টির পূর্বাভাস নেই → পাম্প চালু</p>
        </div>
        <div className={`lg:col-span-6 rounded-lg border p-4 sm:p-5 space-y-2 transition ${pumpOn ? 'border-teal bg-teal/10' : 'border-border bg-surface-inset'}`}>
          <p className="inline-flex items-center gap-2 text-lg font-extrabold">
            <Fan className={`h-6 w-6 ${pumpOn ? 'animate-spin text-teal' : 'text-muted-foreground'}`} /> পানির পাম্প: {pumpOn ? 'চালু' : 'বন্ধ'}
          </p>
          <p className="text-[15px]">
            {pumpOn && 'মাটি শুকনো এবং বৃষ্টির সম্ভাবনা নেই, তাই শুধু প্রয়োজনীয় পরিমাণ পানি দেওয়া হচ্ছে।'}
            {!pumpOn && rain && moisture < 35 && 'মাটি শুকনো হলেও বৃষ্টি আসছে, তাই পাম্প বন্ধ রেখে পানি ও বিদ্যুৎ বাঁচানো হলো।'}
            {!pumpOn && moisture >= 35 && 'মাটিতে যথেষ্ট আর্দ্রতা আছে, সেচের প্রয়োজন নেই।'}
          </p>
          <p className="text-[13.5px] text-muted-foreground">যথার্থ চাষ = সঠিক জায়গায়, সঠিক সময়ে, সঠিক পরিমাণে সম্পদ ব্যবহার।</p>
        </div>
      </div>
    </div>
  );
}

export function SensorIotLab({ chapter }: { chapter: TChapter }) {
  if (chapter === 1) return <Chapter1Lab />;
  if (chapter === 2) return <Chapter2Lab />;
  if (chapter === 3) return <Chapter3Lab />;
  if (chapter === 4) return <Chapter4Lab />;
  return <Chapter5Lab />;
}
