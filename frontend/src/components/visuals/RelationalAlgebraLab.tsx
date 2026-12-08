'use client';

import React, { useState } from 'react';

type TAlgOp = 'select' | 'project' | 'union' | 'diff' | 'product';

const STUDENTS_A = [
  { id: '101', name: 'Rahim', dept: 'CST' },
  { id: '102', name: 'Karim', dept: 'Civil' },
  { id: '103', name: 'Tanvir', dept: 'CST' },
];

const STUDENTS_B = [
  { id: '103', name: 'Tanvir', dept: 'CST' },
  { id: '104', name: 'Nadia', dept: 'Electrical' },
];

const OPS: Record<
  TAlgOp,
  {
    label: string;
    expr: string;
    desc: string;
    headers: string[];
    rows: string[][];
  }
> = {
  select: {
    label: 'σ Select (Unary)',
    expr: 'σ_dept="CST"(Student_A)',
    desc: 'শুধুমাত্র যে সারিগুলোর dept = "CST" সেই সারিগুলো (Tuples) বাছাই করে।',
    headers: ['id', 'name', 'dept'],
    rows: STUDENTS_A.filter((s) => s.dept === 'CST').map((s) => [s.id, s.name, s.dept]),
  },
  project: {
    label: 'π Project (Unary)',
    expr: 'π_name,dept(Student_A)',
    desc: 'টেবিল থেকে id কলাম বাদ দিয়ে শুধুমাত্র name এবং dept কলাম (Attributes) দেখায়।',
    headers: ['name', 'dept'],
    rows: STUDENTS_A.map((s) => [s.name, s.dept]),
  },
  union: {
    label: '∪ Union (Binary)',
    expr: 'Student_A ∪ Student_B',
    desc: 'উভয় টেবিলের সব সারি একত্র করে (ডুপ্লিকেট "Tanvir" একবারই দেখাবে)।',
    headers: ['id', 'name', 'dept'],
    rows: [
      ['101', 'Rahim', 'CST'],
      ['102', 'Karim', 'Civil'],
      ['103', 'Tanvir', 'CST'],
      ['104', 'Nadia', 'Electrical'],
    ],
  },
  diff: {
    label: '− Difference (Binary)',
    expr: 'Student_A − Student_B',
    desc: 'Student_A-তে আছে কিন্তু Student_B-তে নেই এমন সারিগুলো বের করে।',
    headers: ['id', 'name', 'dept'],
    rows: [
      ['101', 'Rahim', 'CST'],
      ['102', 'Karim', 'Civil'],
    ],
  },
  product: {
    label: '× Cartesian (Binary)',
    expr: 'π_name(Student_A) × π_name(Student_B)',
    desc: 'প্রথম টেবিলের প্রতিটি সারির সাথে দ্বিতীয় টেবিলের প্রতিটি সারিকে জোড়া লাগায় (৩ × ২ = ৬ সারি)।',
    headers: ['A.name', 'B.name'],
    rows: [
      ['Rahim', 'Tanvir'],
      ['Rahim', 'Nadia'],
      ['Karim', 'Tanvir'],
      ['Karim', 'Nadia'],
      ['Tanvir', 'Tanvir'],
      ['Tanvir', 'Nadia'],
    ],
  },
};

export function RelationalAlgebraLab() {
  const [op, setOp] = useState<TAlgOp>('select');
  const active = OPS[op];

  return (
    <div className="figure-frame rounded-xl border border-border bg-card p-4 sm:p-7 space-y-5">
      <div>
        <p className="text-[15px] font-bold text-accent">চিত্র ৪ · ইন্টারেক্টিভ রিলেশনাল অ্যালজেবরা ল্যাব</p>
        <h4 className="text-xl sm:text-2xl font-bold mt-0.5">
          Select (σ), Project (π), Union (∪), Difference (−) ও Product (×) সিমুলেটর
        </h4>
        <p className="text-base text-muted-foreground mt-0.5">
          অপারেশনে ক্লিক করে দেখো ইনপুট টেবিল Student_A ও Student_B থেকে আউটপুট টেবিল কীভাবে বদলে যায়।
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {(Object.keys(OPS) as TAlgOp[]).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setOp(k)}
            className={`rounded border px-3.5 py-1.5 text-[14px] sm:text-[15px] font-semibold transition ${
              op === k
                ? 'border-accent bg-accent text-white'
                : 'border-border bg-background hover:bg-surface-inset'
            }`}
          >
            {OPS[k].label}
          </button>
        ))}
      </div>

      {/* Expression Banner */}
      <div className="rounded-lg border border-border bg-surface-inset p-4 space-y-1">
        <p className="font-mono text-base sm:text-lg font-bold text-teal">{active.expr}</p>
        <p className="text-[16px]">{active.desc}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Input Tables */}
        <div className="lg:col-span-6 space-y-4">
          <div className="overflow-x-auto rounded-lg border border-border bg-background">
            <p className="bg-surface-inset px-3 py-1.5 font-mono text-[13px] font-bold border-b border-border">
              Input Table: Student_A
            </p>
            <table className="w-full text-left font-mono text-[13px]">
              <thead className="border-b border-border">
                <tr><th className="px-3 py-1.5">id</th><th className="px-3 py-1.5">name</th><th className="px-3 py-1.5">dept</th></tr>
              </thead>
              <tbody className="divide-y divide-border">
                {STUDENTS_A.map((s) => (
                  <tr
                    key={s.id}
                    className={
                      op === 'select' && s.dept === 'CST' ? 'bg-teal/15 font-semibold' : undefined
                    }
                  >
                    <td className="px-3 py-1.5">{s.id}</td>
                    <td className="px-3 py-1.5">{s.name}</td>
                    <td className="px-3 py-1.5">{s.dept}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div
            className={`overflow-x-auto rounded-lg border border-border bg-background transition ${
              op === 'select' || op === 'project' ? 'opacity-55' : ''
            }`}
          >
            <p className="bg-surface-inset px-3 py-1.5 font-mono text-[13px] font-bold border-b border-border">
              {op === 'select' || op === 'project'
                ? 'Input Table: Student_B (Unary — এখানে ব্যবহৃত নয়)'
                : 'Input Table: Student_B'}
            </p>
            <table className="w-full text-left font-mono text-[13px]">
              <thead className="border-b border-border">
                <tr><th className="px-3 py-1.5">id</th><th className="px-3 py-1.5">name</th><th className="px-3 py-1.5">dept</th></tr>
              </thead>
              <tbody className="divide-y divide-border">
                {STUDENTS_B.map((s) => (
                  <tr key={s.id}><td className="px-3 py-1.5">{s.id}</td><td className="px-3 py-1.5">{s.name}</td><td className="px-3 py-1.5">{s.dept}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Result Output Table */}
        <div className="lg:col-span-6 rounded-lg p-4 text-[#f5efe2]" style={{ backgroundColor: 'var(--stage-bg)' }}>
          <p className="font-mono text-[14px] font-bold text-[#f6c64f] mb-3">
            Output Relation ({active.rows.length} rows)
          </p>
          <div className="overflow-x-auto rounded border border-white/20 bg-black/20">
            <table className="w-full text-left font-mono text-[14px]">
              <thead className="border-b border-white/20 text-[#2dd4bf]">
                <tr>
                  {active.headers.map((h) => (
                    <th key={h} className="px-3 py-2">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {active.rows.map((r, idx) => (
                  <tr key={idx}>
                    {r.map((cell, ci) => (
                      <td key={ci} className="px-3 py-2">{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
