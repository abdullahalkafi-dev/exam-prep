'use client';

import React, { useState } from 'react';
import { Pencil, Pin, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog } from '@/components/ui/dialog';
import { Input, Textarea } from '@/components/ui/input';
import { useApp } from '@/context/AppContext';
import { apiFetch } from '@/lib/api';
import { INote } from '@/types';

interface NotesSectionProps {
  title: string;
  subtitle?: string;
  semesterId: string;
  subjectId?: string | null;
  notes: INote[];
  onRefresh: () => void;
}

export function NotesSection({
  title,
  subtitle,
  semesterId,
  subjectId = null,
  notes,
  onRefresh,
}: NotesSectionProps) {
  const { isSuperAdmin, notify } = useApp();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingNote, setEditingNote] = useState<INote | null>(null);
  const [noteTitle, setNoteTitle] = useState('');
  const [noteContent, setNoteContent] = useState('');
  const [isPinned, setIsPinned] = useState(false);
  const [saving, setSaving] = useState(false);

  const openCreate = () => {
    setEditingNote(null);
    setNoteTitle('');
    setNoteContent('');
    setIsPinned(false);
    setModalOpen(true);
  };

  const openEdit = (note: INote) => {
    setEditingNote(note);
    setNoteTitle(note.title);
    setNoteContent(note.content);
    setIsPinned(note.isPinned);
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editingNote) {
        await apiFetch(`/notes/${editingNote._id}`, {
          method: 'PATCH',
          body: JSON.stringify({
            title: noteTitle,
            content: noteContent,
            isPinned,
          }),
        });
        notify('নোট আপডেট করা হয়েছে');
      } else {
        await apiFetch('/notes', {
          method: 'POST',
          body: JSON.stringify({
            semesterId,
            subjectId: subjectId || null,
            title: noteTitle,
            content: noteContent,
            isPinned,
          }),
        });
        notify('নতুন নোট যোগ করা হয়েছে');
      }
      setModalOpen(false);
      onRefresh();
    } catch (err) {
      notify(err instanceof Error ? err.message : 'নোট সেভ করা যায়নি');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('এই নোটটি ডিলিট করতে চান?')) return;
    try {
      await apiFetch(`/notes/${id}`, { method: 'DELETE' });
      notify('নোট ডিলিট করা হয়েছে');
      onRefresh();
    } catch (err) {
      notify(err instanceof Error ? err.message : 'ডিলিট করা যায়নি');
    }
  };

  return (
    <section className="rounded-xl border border-border bg-card p-6 sm:p-7 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold">{title}</h2>
          {subtitle && <p className="text-base text-muted-foreground">{subtitle}</p>}
        </div>

        {isSuperAdmin && (
          <Button onClick={openCreate} size="sm">
            <Plus className="h-4 w-4" />
            <span>নতুন নোট</span>
          </Button>
        )}
      </div>

      {notes.length === 0 ? (
        <p className="rounded-lg border border-dashed border-border bg-background px-5 py-6 text-center text-base text-muted-foreground">
          এখনো কোনো নোট যোগ করা হয়নি।
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {notes.map((note) => (
            <div key={note._id} className="callout-keylines rounded-lg p-5 space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2">
                  {note.isPinned && <Pin className="h-4 w-4 text-accent shrink-0" />}
                  <h3 className="text-lg font-bold">{note.title}</h3>
                </div>
                {isSuperAdmin && (
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => openEdit(note)}
                      className="rounded p-1.5 text-muted-foreground hover:bg-card hover:text-foreground transition"
                      title="এডিট"
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(note._id)}
                      className="rounded p-1.5 text-accent hover:bg-card transition"
                      title="ডিলিট"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                )}
              </div>
              <p className="text-[17px] leading-[1.8] whitespace-pre-line">{note.content}</p>
            </div>
          ))}
        </div>
      )}

      <Dialog
        open={modalOpen}
        onOpenChange={setModalOpen}
        title={editingNote ? 'নোট এডিট করুন' : 'নতুন নোট যোগ করুন'}
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="block text-[15px] font-semibold mb-1.5">শিরোনাম</label>
            <Input
              required
              value={noteTitle}
              onChange={(e) => setNoteTitle(e.target.value)}
              placeholder="নোটের শিরোনাম লিখুন"
            />
          </div>
          <div>
            <label className="block text-[15px] font-semibold mb-1.5">বিস্তারিত নোট</label>
            <Textarea
              required
              rows={5}
              value={noteContent}
              onChange={(e) => setNoteContent(e.target.value)}
              placeholder="বিস্তারিত লিখুন..."
            />
          </div>
          <label className="flex items-center gap-2 text-[15px] font-medium cursor-pointer">
            <input
              type="checkbox"
              checked={isPinned}
              onChange={(e) => setIsPinned(e.target.checked)}
              className="h-4 w-4 accent-[#0f766e]"
            />
            <span>উপরে পিন করে রাখুন (Pin)</span>
          </label>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setModalOpen(false)}>
              বাতিল
            </Button>
            <Button type="submit" disabled={saving}>
              {saving ? 'সেভ হচ্ছে...' : 'সেভ করুন'}
            </Button>
          </div>
        </form>
      </Dialog>
    </section>
  );
}
