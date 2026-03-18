'use client';

import { Section } from '@/types';
import QuestionCard from './QuestionCard';

interface SectionPanelProps {
  section: Section;
  isActive: boolean;
}

const gradientMap: Record<string, string> = {
  blue:   'from-blue-500/20 to-blue-600/5',
  cyan:   'from-cyan-500/20 to-cyan-600/5',
  green:  'from-green-500/20 to-green-600/5',
  purple: 'from-purple-500/20 to-purple-600/5',
  orange: 'from-orange-500/20 to-orange-600/5',
  red:    'from-red-500/20 to-red-600/5',
  yellow: 'from-yellow-500/20 to-yellow-600/5',
};

const textMap: Record<string, string> = {
  blue:   'text-blue-400',
  cyan:   'text-cyan-400',
  green:  'text-green-400',
  purple: 'text-purple-400',
  orange: 'text-orange-400',
  red:    'text-red-400',
  yellow: 'text-yellow-400',
};

export default function SectionPanel({ section, isActive }: SectionPanelProps) {
  if (!isActive) return null;

  const gradient = gradientMap[section.color] ?? gradientMap['blue'];
  const textColor = textMap[section.color] ?? textMap['blue'];
  const Icon = section.icon;

  return (
    <div
      className={`rounded-3xl p-6 md:p-8 bg-slate-800/60 border border-slate-700/40`}
    >
      <div className="flex items-center gap-3 mb-6">
        <span className="text-3xl">
          <Icon />
        </span>
        <div>
          <p
            className={`text-xs font-semibold uppercase tracking-widest ${textColor}`}
          >
            Section {section.id}
          </p>
          <h2 className="text-xl md:text-2xl font-bold text-white">
            {section.title}
          </h2>
        </div>
        <span
          className={`ml-auto text-xs font-medium px-3 py-1 rounded-full bg-slate-800/60 border border-slate-700/50 ${textColor}`}
        >
          {section.questions.length} question
          {section.questions.length > 1 ? "s" : ""}
        </span>
      </div>

      <div className="space-y-3">
        {section.questions.map((q) => (
          <QuestionCard key={q.id} question={q} sectionColor={section.color} />
        ))}
      </div>
    </div>
  );
}
