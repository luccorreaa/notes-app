import React from 'react';

interface Props {
  label: string;
  active: boolean;
  onClick: () => void;
}

export function CategoryChip({ label, active, onClick }: Props) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-150 border
        ${active
          ? 'bg-white text-black border-white'
          : 'bg-transparent text-zinc-500 border-white/10 hover:border-white/20 hover:text-zinc-300'
        }`}
    >
      {label}
    </button>
  );
}
