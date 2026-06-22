import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useNotes } from './hooks/useNotes';
import { useCategories } from './hooks/useCategories';
import { NoteCard } from './components/NoteCard';
import { NoteForm } from './components/NoteForm';
import { CategoryChip } from './components/CategoryChip';
import { ConfirmDialog } from './components/ConfirmDialog';
import { ToastContainer } from './components/ToastContainer';
import { Note } from './types';

export default function App() {
  const [tab, setTab] = useState<'active' | 'archived'>('active');
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | undefined>();
  const [showForm, setShowForm] = useState(false);
  const [editingNote, setEditingNote] = useState<Note | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<number | null>(null);
  const [newCatName, setNewCatName] = useState('');

  const { notes, create, update, toggleArchive, remove, addCategory, removeCategory, refetch } =
    useNotes(tab === 'archived', selectedCategoryId);
  const { categories, create: createCategory, remove: removeCategory_cat } = useCategories();

  const handleRemoveCategory = async (id: number) => {
    await removeCategory_cat(id);
    await refetch();
  };

  const handleSave = async (payload: { title?: string; content?: string }) => {
    if (editingNote) {
      await update(editingNote.id, payload);
      setEditingNote(null);
    } else {
      await create(payload as { title: string; content?: string });
    }
    setShowForm(false);
  };

  const handleEdit = (note: Note) => {
    setEditingNote(note);
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingNote(null);
  };

  const handleCreateCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim()) return;
    await createCategory(newCatName.trim());
    setNewCatName('');
  };

  return (
    <div className="min-h-screen bg-[#080808] text-white">
      <div className="max-w-2xl mx-auto px-4 py-12">

        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-lg font-bold tracking-tight">Notes</h1>
          {tab === 'active' && !showForm && (
            <button
              onClick={() => { setShowForm(true); setEditingNote(null); }}
              className="text-xs font-medium bg-white text-black px-3 py-1.5 rounded-lg hover:bg-zinc-100 transition-colors"
            >
              + New
            </button>
          )}
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-1 mb-6 bg-white/5 rounded-full p-1 w-fit">
          {(['active', 'archived'] as const).map(t => (
            <button
              key={t}
              onClick={() => { setTab(t); setShowForm(false); setEditingNote(null); }}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200
                ${tab === t ? 'bg-white text-black' : 'text-zinc-500 hover:text-zinc-300'}`}
            >
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>

        {/* Category filter chips */}
        {categories.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            <CategoryChip
              label="All"
              active={!selectedCategoryId}
              onClick={() => setSelectedCategoryId(undefined)}
            />
            {categories.map(c => (
              <CategoryChip
                key={c.id}
                label={c.name}
                active={selectedCategoryId === c.id}
                onClick={() => setSelectedCategoryId(prev => prev === c.id ? undefined : c.id)}
              />
            ))}
          </div>
        )}

        {/* Inline form */}
        <AnimatePresence>
          {showForm && (
            <div className="mb-4">
              <NoteForm
                editingNote={editingNote}
                onSave={handleSave}
                onCancel={handleCancel}
              />
            </div>
          )}
        </AnimatePresence>

        {/* Notes list */}
        <div className="flex flex-col gap-3">
          <AnimatePresence initial={false}>
            {notes.map(note => (
              <NoteCard
                key={note.id}
                note={note}
                allCategories={categories}
                onEdit={handleEdit}
                onArchive={toggleArchive}
                onDelete={id => setDeleteTarget(id)}
                onAddCategory={addCategory}
                onRemoveCategory={removeCategory}
              />
            ))}
          </AnimatePresence>

          {notes.length === 0 && !showForm && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16 text-zinc-700 text-sm"
            >
              {tab === 'active' ? 'No active notes. Create one above.' : 'No archived notes.'}
            </motion.div>
          )}
        </div>

        {/* Manage categories section */}
        <div className="mt-12 pt-8 border-t border-white/5">
          <p className="text-xs font-medium text-zinc-600 mb-3 uppercase tracking-widest">Categories</p>
          <form onSubmit={handleCreateCategory} className="flex gap-2 mb-3">
            <input
              value={newCatName}
              onChange={e => setNewCatName(e.target.value)}
              placeholder="New category..."
              className="flex-1 bg-[#111] border border-white/5 rounded-lg px-3 py-2 text-xs text-white placeholder-zinc-700 outline-none focus:border-white/15 transition-colors"
            />
            <button
              type="submit"
              disabled={!newCatName.trim()}
              className="text-xs text-zinc-400 hover:text-white px-3 py-2 bg-white/5 rounded-lg disabled:opacity-30 transition-colors"
            >
              Add
            </button>
          </form>
          <div className="flex flex-wrap gap-2">
            {categories.map(c => (
              <span
                key={c.id}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs text-zinc-500 bg-white/5 rounded-full border border-white/5"
              >
                {c.name}
                <button
                  onClick={() => handleRemoveCategory(c.id)}
                  className="text-zinc-700 hover:text-red-400 transition-colors leading-none ml-0.5"
                  title="Delete category"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Delete confirmation */}
      <ConfirmDialog
        open={deleteTarget !== null}
        message="Delete this note permanently? This action cannot be undone."
        onConfirm={async () => {
          if (deleteTarget !== null) {
            await remove(deleteTarget);
            setDeleteTarget(null);
          }
        }}
        onCancel={() => setDeleteTarget(null)}
      />

      <ToastContainer />
    </div>
  );
}
