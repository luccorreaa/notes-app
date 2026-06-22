import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Note, CreateNotePayload, UpdateNotePayload } from '../types';

interface Props {
  editingNote?: Note | null;
  onSave: (payload: CreateNotePayload | UpdateNotePayload) => Promise<void>;
  onCancel: () => void;
}

export function NoteForm({ editingNote, onSave, onCancel }: Props) {
  const [title, setTitle] = useState(editingNote?.title ?? '');
  const [content, setContent] = useState(editingNote?.content ?? '');
  const [saving, setSaving] = useState(false);
  const titleRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    titleRef.current?.focus();
  }, []);

  useEffect(() => {
    if (editingNote) {
      setTitle(editingNote.title);
      setContent(editingNote.content);
    }
  }, [editingNote]);

  const handleSave = async () => {
    if (!title.trim()) return;
    setSaving(true);
    await onSave({ title: title.trim(), content: content.trim() });
    setSaving(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') onCancel();
    if (e.key === 'Enter' && e.metaKey) handleSave();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.2 }}
      className="bg-[#111] border border-white/10 rounded-xl p-4 shadow-lg"
      onKeyDown={handleKeyDown}
    >
      <input
        ref={titleRef}
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="Note title..."
        className="w-full bg-transparent text-sm font-semibold text-white placeholder-zinc-700 outline-none mb-2"
      />
      <div className="h-px bg-white/5 mb-3" />
      <textarea
        value={content}
        onChange={e => setContent(e.target.value)}
        placeholder="Write something..."
        rows={4}
        className="w-full bg-transparent text-xs text-zinc-400 placeholder-zinc-700 outline-none resize-none leading-relaxed"
      />
      <div className="flex items-center justify-end gap-2 mt-3 pt-3 border-t border-white/5">
        <span className="text-[10px] text-zinc-700 mr-auto">⌘↵ to save · Esc to cancel</span>
        <button
          onClick={onCancel}
          className="text-xs text-zinc-600 hover:text-zinc-300 transition-colors px-3 py-1.5"
        >
          Cancel
        </button>
        <button
          onClick={handleSave}
          disabled={!title.trim() || saving}
          className="text-xs font-medium bg-white text-black px-4 py-1.5 rounded-lg disabled:opacity-30 hover:bg-zinc-100 transition-colors"
        >
          {saving ? 'Saving…' : editingNote ? 'Update' : 'Save'}
        </button>
      </div>
    </motion.div>
  );
}
