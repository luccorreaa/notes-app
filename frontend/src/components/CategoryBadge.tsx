import React from 'react';
import { Category } from '../types';

interface Props {
  category: Category;
  onRemove?: (id: number) => void;
}

export function CategoryBadge({ category, onRemove }: Props) {
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] bg-white/5 text-zinc-400 border border-white/5">
      {category.name}
      {onRemove && (
        <button
          onClick={(e) => { e.stopPropagation(); onRemove(category.id); }}
          className="text-zinc-600 hover:text-zinc-300 transition-colors leading-none"
        >
          ×
        </button>
      )}
    </span>
  );
}
