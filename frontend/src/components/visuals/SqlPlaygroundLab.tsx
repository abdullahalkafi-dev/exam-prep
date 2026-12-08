'use client';

import React, { useState } from 'react';

type TSqlPreset = 'where' | 'groupby' | 'orderby' | 'aggregate' | 'set';

const EMPLOYEES = [
  { id: 1, name: 'Ami', dept: 'HR', salary: 50000 },
  { id: 2, name: 'Ankhi', dept: 'Marketing', salary: 52000 },
  { id: 3, name: 'Shahima', dept: 'HR', salary: 55000 },
  { id: 4, name: 'Boishakhi', dept: 'IT', salary: 60000 },
  { id: 5, name: 'Hafsa', dept: 'Marketing', salary: 48000 },
];

const PRESETS: Record<
  TSqlPreset,
  {
    label: string;
    sql: string;
    explanation: string;
    headers: string[];
    rows: (string | number)[][];
  }
> = {
  where: {
    label: 'SELECT + WHERE',
    sql: 'SELECT Name, Salary\nFROM Employees\nWHERE Salary > 50000;',
    explanation: 'শুধুমাত্র যাদের বেতন ৫০,০০০-এর বেশি সেই ৩ জন কর্মচারীর নাম ও বেতন দেখাবে।',
    headers: ['Name', 'Salary'],
    rows: EMPLOYEES.filter((e) => e.salary > 50000).map((e) => [e.name, e.salary]),
  },
  groupby: {
    label: 'GROUP BY + HAVING',
    sql: 'SELECT Department, COUNT(Employee_ID) AS Total\nFROM Employees\nGROUP BY Department\nHAVING COUNT(Employee_ID) > 1;',
    explanation: 'প্রতিটি ডিপার্টমেন্ট গ্রুপ করে যেখানে ১ জনের বেশি কর্মচারী আছে (HR ও Marketing) তা ফিল্টার করবে।',
    headers: ['Department', 'Total'],
    rows: [
      ['HR', 2],
      ['Marketing', 2],
    ],
  },
  orderby: {
    label: 'ORDER BY DESC',
    sql: 'SELECT Name, Department, Salary\nFROM Employees\nORDER BY Salary DESC;',
    explanation: 'সবচেয়ে বেশি বেতন থেকে সবচেয়ে কম বেতন ক্রমে (Descending) সাজিয়ে দেখাবে।',
    headers: ['Name', 'Department', 'Salary'],
    rows: [...EMPLOYEES]
      .sort((a, b) => b.salary - a.salary)
      .map((e) => [e.name, e.dept, e.salary]),
  },
  aggregate: {
    label: 'Aggregate (5 Functions)',
    sql: 'SELECT COUNT(Employee_ID), SUM(Salary), AVG(Salary), MIN(Salary), MAX(Salary)\nFROM Employees;',
    explanation: 'বইয়ের পৃষ্ঠা ৯৯ অনুযায়ী ৫টি অ্যাগ্রিগেট ফাংশনের একত্র ফলাফল (Count=5, Sum=265000, Avg=53000, Min=48000, Max=60000)।',
    headers: ['COUNT', 'SUM', 'AVG', 'MIN', 'MAX'],
    rows: [[5, 265000, 53000, 48000, 60000]],
  },
  set: {
    label: 'Set Operations (UNION / INTERSECT)',
    sql: "SELECT Name, Department FROM Employees WHERE Department = 'HR'\nUNION\nSELECT Name, Department FROM Employees WHERE Salary >= 55000;",
    explanation:
      'প্রথম শর্তে (Ami, Shahima) এবং দ্বিতীয় শর্তে (Shahima, Boishakhi) পাওয়া যায়; UNION ডুপ্লিকেট Shahima বাদ দিয়ে ৩ সারি দেখায় (UNION ALL দিলে ৪ সারি, INTERSECT দিলে শুধু Shahima, আর EXCEPT দিলে শুধু Ami)।',
    headers: ['Name', 'Department'],
    rows: [
      ['Ami', 'HR'],
      ['Shahima', 'HR'],
      ['Boishakhi', 'IT'],
    ],
  },
};

export function SqlPlaygroundLab() {
  const [preset, setPreset] = useState<TSqlPreset>('aggregate');
  const active = PRESETS[preset];

  return (
    <div className="figure-frame rounded-xl border border-border bg-card p-4 sm:p-7 space-y-5">
      <div>
        <p className="text-[15px] font-bold text-accent">চিত্র ৫ · ইন্টারেক্টিভ SQL কুয়েরি ও আউটপুট ল্যাব</p>
        <h4 className="text-xl sm:text-2xl font-bold mt-0.5">
          SQL Clauses, Aggregate Functions ও Set Operations প্লেগ্রাউন্ড
        </h4>
        <p className="text-base text-muted-foreground mt-0.5">
          বইয়ের Employees টেবিলের ওপর ভিত্তি করে নিচের কুয়েরিগুলোতে ক্লিক করে লাইভ ফলাফল দেখো।
        </p>
      </div>

      {/* Preset Tabs */}
      <div className="flex flex-wrap gap-2">
        {(Object.keys(PRESETS) as TSqlPreset[]).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setPreset(k)}
            className={`rounded border px-3.5 py-1.5 text-[14px] sm:text-[15px] font-semibold transition ${
              preset === k
                ? 'border-accent bg-accent text-white'
                : 'border-border bg-background hover:bg-surface-inset'
            }`}
          >
            {PRESETS[k].label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left: Source Employees Table */}
        <div className="lg:col-span-5 rounded-lg border border-border bg-background overflow-x-auto">
          <p className="bg-surface-inset px-3.5 py-2 font-mono text-[13px] font-bold border-b border-border">
            Source Table: Employees (পৃষ্ঠা ৯৯)
          </p>
          <table className="w-full text-left font-mono text-[13px]">
            <thead className="border-b border-border">
              <tr>
                <th className="px-3 py-2">ID</th>
                <th className="px-3 py-2">Name</th>
                <th className="px-3 py-2">Dept</th>
                <th className="px-3 py-2">Salary</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {EMPLOYEES.map((e) => {
                const isHighlighted =
                  (preset === 'where' && e.salary > 50000) ||
                  (preset === 'set' && (e.dept === 'HR' || e.salary >= 55000));
                return (
                  <tr
                    key={e.id}
                    className={isHighlighted ? 'bg-teal/15 font-semibold' : undefined}
                  >
                    <td className="px-3 py-1.5">{e.id}</td>
                    <td className="px-3 py-1.5">{e.name}</td>
                    <td className="px-3 py-1.5">{e.dept}</td>
                    <td className="px-3 py-1.5">{e.salary}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Right: SQL Query + Computed Output */}
        <div className="lg:col-span-7 rounded-lg p-4 sm:p-5 text-[#f5efe2] space-y-4" style={{ backgroundColor: 'var(--stage-bg)' }}>
          <div>
            <p className="font-mono text-[12px] text-[#f6c64f] mb-1">SQL Query:</p>
            <pre className="rounded border border-white/15 bg-black/30 p-3 font-mono text-[13px] sm:text-[14px] overflow-x-auto whitespace-pre">
              {active.sql}
            </pre>
          </div>

          <p className="text-[15px] text-[#f5efe2]/90">{active.explanation}</p>

          <div className="overflow-x-auto rounded border border-white/20 bg-black/20">
            <table className="w-full text-left font-mono text-[13px] sm:text-[14px]">
              <thead className="border-b border-white/20 text-[#2dd4bf]">
                <tr>
                  {active.headers.map((h) => (
                    <th key={h} className="px-3 py-2">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {active.rows.map((r, i) => (
                  <tr key={i}>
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
