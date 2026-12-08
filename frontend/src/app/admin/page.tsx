'use client';

import React, { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { ShieldCheck, Trash2, UserPlus } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useApp } from '@/context/AppContext';
import { apiFetch } from '@/lib/api';
import { IAuthUser, TUserRole } from '@/types';

export default function AdminDashboardPage() {
  const { user, authLoading, isSuperAdmin, setLoginModalOpen, notify } = useApp();
  const [users, setUsers] = useState<IAuthUser[]>([]);
  const [loading, setLoading] = useState(false);

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [role, setRole] = useState<TUserRole>('student');
  const [creating, setCreating] = useState(false);

  const loadUsers = useCallback(async () => {
    if (!isSuperAdmin) return;
    setLoading(true);
    try {
      const list = await apiFetch<IAuthUser[]>('/users');
      setUsers(list);
    } catch (err) {
      notify(err instanceof Error ? err.message : 'ইউজার তালিকা লোড করা যায়নি');
    } finally {
      setLoading(false);
    }
  }, [isSuperAdmin, notify]);

  useEffect(() => {
    loadUsers();
  }, [loadUsers]);

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);
    try {
      await apiFetch('/users', {
        method: 'POST',
        body: JSON.stringify({
          username: username.trim(),
          password,
          displayName: displayName.trim() || undefined,
          role,
        }),
      });
      notify(`"${username.trim()}" অ্যাকাউন্ট তৈরি হয়েছে`);
      setUsername('');
      setPassword('');
      setDisplayName('');
      setRole('student');
      loadUsers();
    } catch (err) {
      notify(err instanceof Error ? err.message : 'অ্যাকাউন্ট তৈরি করা যায়নি');
    } finally {
      setCreating(false);
    }
  };

  const handleDeleteUser = async (id: string, uname: string) => {
    if (!window.confirm(`"${uname}" অ্যাকাউন্টটি ডিলিট করতে চান?`)) return;
    try {
      await apiFetch(`/users/${id}`, { method: 'DELETE' });
      notify(`"${uname}" ডিলিট করা হয়েছে`);
      loadUsers();
    } catch (err) {
      notify(err instanceof Error ? err.message : 'ডিলিট করা যায়নি');
    }
  };

  if (authLoading) {
    return (
      <div className="rounded-xl border border-border bg-card p-8 text-center text-lg">
        সেশন যাচাই হচ্ছে...
      </div>
    );
  }

  if (!isSuperAdmin) {
    return (
      <div className="rounded-xl border border-border bg-card p-8 sm:p-12 text-center space-y-4 max-w-xl mx-auto">
        <ShieldCheck className="h-12 w-12 mx-auto text-accent" />
        <h1 className="text-2xl font-bold">সুপার অ্যাডমিন ড্যাশবোর্ড</h1>
        <p className="text-base text-muted-foreground">
          বন্ধুদের অ্যাকাউন্ট তৈরি, নোট এডিট, ★ গুরুত্বপূর্ণ মার্ক ও প্র্যাকটিক্যাল ম্যানেজ করতে Super Admin হিসেবে লগইন করুন।
        </p>
        <Button onClick={() => setLoginModalOpen(true)} size="lg">
          সুপার অ্যাডমিন লগইন
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="border-b border-border pb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[15px] font-bold text-accent">সুপার অ্যাডমিন কন্ট্রোল প্যানেল</p>
          <h1 className="text-[2rem] sm:text-[2.4rem] font-bold mt-1">
            ইউজার অ্যাকাউন্ট ও কনটেন্ট ম্যানেজমেন্ট
          </h1>
          <p className="text-base text-muted-foreground">
            বন্ধুদের জন্য সহজ Username ও Password অ্যাকাউন্ট তৈরি করুন — তারা নিজেদের পড়া শেষ ✓ অগ্রগতি সেভ করতে পারবে।
          </p>
        </div>
        <Link href="/semester/6th-semester">
          <Button variant="outline">৬ষ্ঠ সেমিস্টারে যান</Button>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Create Account Card */}
        <form
          onSubmit={handleCreateUser}
          className="lg:col-span-5 rounded-xl border border-border bg-card p-6 space-y-4"
        >
          <div className="flex items-center gap-2 border-b border-border pb-3">
            <UserPlus className="h-5 w-5 text-teal" />
            <h2 className="text-xl font-bold">নতুন অ্যাকাউন্ট তৈরি</h2>
          </div>

          <div>
            <label className="block text-[15px] font-semibold mb-1">ইউজারনেম (Username)</label>
            <Input
              required
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="যেমন: rahim"
            />
          </div>

          <div>
            <label className="block text-[15px] font-semibold mb-1">পাসওয়ার্ড (Password)</label>
            <Input
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="কমপক্ষে ৪ অক্ষর"
            />
          </div>

          <div>
            <label className="block text-[15px] font-semibold mb-1">প্রদর্শিত নাম (ঐচ্ছিক)</label>
            <Input
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="যেমন: Rahim Ahmed"
            />
          </div>

          <div>
            <label className="block text-[15px] font-semibold mb-1">রোল (Role)</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as TUserRole)}
              className="w-full rounded-lg border border-border bg-background px-3.5 py-2 text-[16px]"
            >
              <option value="student">Student (পড়া ও অগ্রগতি সেভ)</option>
              <option value="super_admin">Super Admin (সম্পূর্ণ এডিট ক্ষমতা)</option>
            </select>
          </div>

          <Button type="submit" disabled={creating} className="w-full" size="lg">
            {creating ? 'তৈরি হচ্ছে...' : 'অ্যাকাউন্ট তৈরি করুন'}
          </Button>
        </form>

        {/* Users Table */}
        <div className="lg:col-span-7 rounded-xl border border-border bg-card p-6 space-y-4">
          <h2 className="text-xl font-bold">সকল অ্যাকাউন্ট ({users.length})</h2>

          {loading ? (
            <p className="text-muted-foreground">লোড হচ্ছে...</p>
          ) : (
            <div className="overflow-x-auto rounded-lg border border-border">
              <table className="w-full text-left text-base">
                <thead className="bg-surface-inset border-b-2 border-[#1f2659] dark:border-[#6b82c9]">
                  <tr>
                    <th className="px-4 py-3 font-bold">Username</th>
                    <th className="px-4 py-3 font-bold">Role</th>
                    <th className="px-4 py-3 font-bold">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border bg-background">
                  {users.map((u) => (
                    <tr key={u._id}>
                      <td className="px-4 py-3">
                        <span className="font-mono font-semibold">{u.username}</span>
                        {u.displayName && (
                          <span className="block text-[14px] text-muted-foreground">
                            {u.displayName}
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <Badge variant={u.role === 'super_admin' ? 'ochre' : 'default'}>
                          {u.role}
                        </Badge>
                      </td>
                      <td className="px-4 py-3">
                        {u._id === user?._id ? (
                          <span className="text-[14px] text-teal font-semibold">আপনি</span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleDeleteUser(u._id, u.username)}
                            className="inline-flex items-center gap-1 rounded border border-border px-2.5 py-1 text-[14px] text-accent hover:bg-surface-inset transition"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            <span>ডিলিট</span>
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
