import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Note, Category } from '../types';
import { CategoryBadge } from './CategoryBadge';

interface Props {
  note: Note;
  allCategories: Category[];
  onEdit: (note: Note) => void;
  onArchive: (id: number) => void;
  onDelete: (id: number) => void;
  onAddCategory: (noteId: number, categoryId: number) => void;
  onRemoveCategory: (noteId: number, categoryId: number) => void;
}

export function NoteCard({ note, allCategories, onEdit, onArchive, onDelete, onAddCategory, onRemoveCategory }: Props) {
  const [hovered, setHovered] = useState(false);
  const [showCatMenu, setShowCatMenu] = useState(false);
  const catMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!showCatMenu) return;
    const handler = (e: MouseEvent) => {
      if (catMenuRef.current && !catMenuRef.current.contains(e.target as Node)) {
        setShowCatMenu(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [showCatMenu]);

  const availableCategories = allCategories.filter(
    c => !note.categories.some(nc => nc.id === c.id)
  );

  const formattedDate = new Date(note.updatedAt).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric',
  });

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.2 }}
      className="relative bg-[#111] border border-white/5 rounded-xl p-4 group"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setHovered(false); }}
    >
      {/* Hover actions */}
      <motion.div
        initial={false}
        animate={{ opacity: (hovered || showCatMenu) ? 1 : 0 }}
        transition={{ duration: 0.15 }}
        className="absolute top-3 right-3 flex items-center gap-1"
      >
        {/* Edit */}
        <Tooltip label="Edit">
          <ActionButton onClick={() => onEdit(note)}>
            <PencilIcon />
          </ActionButton>
        </Tooltip>
        {/* Add category */}
        <div className="relative" ref={catMenuRef}>
          <Tooltip label="Add tag">
            <ActionButton onClick={() => setShowCatMenu(v => !v)}>
              <TagIcon />
            </ActionButton>
          </Tooltip>
          {showCatMenu && allCategories.length > 0 && (
            <div className="absolute right-0 top-8 z-20 bg-[#1a1a1a] border border-white/10 rounded-lg py-1 min-w-[120px] shadow-xl">
              {availableCategories.length > 0 ? (
                availableCategories.map(c => (
                  <button
                    key={c.id}
                    onClick={() => { onAddCategory(note.id, c.id); setShowCatMenu(false); }}
                    className="w-full text-left px-3 py-1.5 text-xs text-zinc-400 hover:text-white hover:bg-white/5 transition-colors"
                  >
                    {c.name}
                  </button>
                ))
              ) : (
                <p className="px-3 py-1.5 text-xs text-zinc-600 italic">All tags applied</p>
              )}
            </div>
          )}
        </div>
        {/* Archive */}
        <Tooltip label={note.isArchived ? 'Unarchive' : 'Archive'}>
          <ActionButton onClick={() => onArchive(note.id)}>
            {note.isArchived ? <UnarchiveIcon /> : <ArchiveIcon />}
          </ActionButton>
        </Tooltip>
        {/* Delete */}
        <Tooltip label="Delete">
          <ActionButton onClick={() => onDelete(note.id)} danger>
            <TrashIcon />
          </ActionButton>
        </Tooltip>
      </motion.div>

      {/* Content */}
      <h3 className="text-sm font-semibold text-white leading-snug pr-24 mb-1">{note.title}</h3>
      {note.content && (
        <p className="text-xs text-zinc-500 leading-relaxed line-clamp-3 mb-3">{note.content}</p>
      )}

      <div className="flex items-center justify-between mt-2">
        <div className="flex flex-wrap gap-1.5">
          {note.categories.map(c => (
            <CategoryBadge
              key={c.id}
              category={c}
              onRemove={(id) => onRemoveCategory(note.id, id)}
            />
          ))}
        </div>
        <span className="text-[11px] text-zinc-700 ml-2 shrink-0">{formattedDate}</span>
      </div>
    </motion.div>
  );
}

function ActionButton({ onClick, danger = false, children }: {
  onClick: () => void; danger?: boolean; children: React.ReactNode;
}) {
  return (
    <button
      onClick={(e) => { e.stopPropagation(); onClick(); }}
      className={`w-7 h-7 flex items-center justify-center rounded-md transition-colors
        ${danger
          ? 'text-zinc-600 hover:text-red-400 hover:bg-red-400/10'
          : 'text-zinc-600 hover:text-zinc-200 hover:bg-white/[0.08]'
        }`}
    >
      {children}
    </button>
  );
}

function Tooltip({ label, children }: { label: string; children: React.ReactNode }) {
  const [show, setShow] = useState(false);
  return (
    <div className="relative" onMouseEnter={() => setShow(true)} onMouseLeave={() => setShow(false)}>
      {children}
      {show && (
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 px-2 py-1 bg-[#2a2a2a] border border-white/10 rounded text-[10px] text-zinc-300 whitespace-nowrap pointer-events-none z-30">
          {label}
        </div>
      )}
    </div>
  );
}

function PencilIcon() {
  return <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>;
}
function ArchiveIcon() {
  return <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/></svg>;
}
function UnarchiveIcon() {
  return <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><polyline points="10 12 12 10 14 12"/></svg>;
}
function TrashIcon() {
  return <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/></svg>;
}
function TagIcon() {
  return <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>;
}
