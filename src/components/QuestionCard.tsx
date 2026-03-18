'use client';

import { useState } from 'react';
import { Question } from '@/types';
import ContentRenderer from './ContentRenderer';

interface QuestionCardProps {
  question: Question;
  sectionColor: string;
}

const accentMap: Record<string, { border: string; badge: string; glow: string }> = {
  blue:   { border: 'border-blue-500/30',   badge: 'bg-blue-500/20 text-blue-300 border-blue-400/30',   glow: 'hover:border-blue-400/50' },
  cyan:   { border: 'border-cyan-500/30',   badge: 'bg-cyan-500/20 text-cyan-300 border-cyan-400/30',   glow: 'hover:border-cyan-400/50' },
  green:  { border: 'border-green-500/30',  badge: 'bg-green-500/20 text-green-300 border-green-400/30',  glow: 'hover:border-green-400/50' },
  purple: { border: 'border-purple-500/30', badge: 'bg-purple-500/20 text-purple-300 border-purple-400/30', glow: 'hover:border-purple-400/50' },
  orange: { border: 'border-orange-500/30', badge: 'bg-orange-500/20 text-orange-300 border-orange-400/30', glow: 'hover:border-orange-400/50' },
  red:    { border: 'border-red-500/30',    badge: 'bg-red-500/20 text-red-300 border-red-400/30',    glow: 'hover:border-red-400/50' },
  yellow: { border: 'border-yellow-500/30', badge: 'bg-yellow-500/20 text-yellow-300 border-yellow-400/30', glow: 'hover:border-yellow-400/50' },
};

export default function QuestionCard({ question, sectionColor }: QuestionCardProps) {
  const [open, setOpen] = useState(false);
  const accent = accentMap[sectionColor] ?? accentMap['blue'];

  return (
    <div
      className={`rounded-2xl border bg-slate-900/60 backdrop-blur-sm transition-all duration-300 ${accent.border} ${accent.glow}`}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left px-6 py-5 flex items-start gap-4 group"
        aria-expanded={open}
      >
        <span className={`shrink-0 text-xs font-bold px-2.5 py-1 rounded-lg border mt-0.5 ${accent.badge}`}>
          Q{question.id}
        </span>
        <span className="flex-1 text-white font-semibold text-base md:text-lg leading-snug group-hover:text-blue-200 transition-colors">
          {question.question}
        </span>
        <span
          className={`shrink-0 w-7 h-7 rounded-full border flex items-center justify-center transition-all duration-300 mt-0.5 ${accent.border} ${open ? 'rotate-180 bg-slate-700/50' : 'bg-slate-800/50'}`}
        >
          <svg className="w-3.5 h-3.5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </span>
      </button>

      {open && (
        <div className="px-6 pb-6 pt-1 border-t border-slate-700/40">
          <ContentRenderer blocks={question.blocks} />
        </div>
      )}
    </div>
  );
}
