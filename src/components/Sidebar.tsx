'use client';

import { Section } from '@/types';


interface SidebarProps {
  sections: Section[];
  activeSection: number;
  onSelect: (id: number) => void;
}

const dotMap: Record<string, string> = {
  blue:   'bg-blue-400',
  cyan:   'bg-cyan-400',
  green:  'bg-green-400',
  purple: 'bg-purple-400',
  orange: 'bg-orange-400',
  red:    'bg-red-400',
  yellow: 'bg-yellow-400',
};

const activeTextMap: Record<string, string> = {
  blue:   'text-blue-300',
  cyan:   'text-cyan-300',
  green:  'text-green-300',
  purple: 'text-purple-300',
  orange: 'text-orange-300',
  red:    'text-red-300',
  yellow: 'text-yellow-300',
};

export default function Sidebar({ sections, activeSection, onSelect }: SidebarProps) {
  
  return (
    <nav className="space-y-1">
      {sections.map((section) => {
        const isActive = section.id === activeSection;
        const dot = dotMap[section.color] ?? dotMap['blue'];
        const activeText = activeTextMap[section.color] ?? activeTextMap['blue'];
        const Icon = section.icon;


        return (
          <button
            key={section.id}
            onClick={() => onSelect(section.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all duration-200 group
              ${isActive
                ? 'bg-slate-700/60 border border-slate-600/50'
                : 'hover:bg-slate-800/50 border border-transparent'
              }`}
          >
            <span className="text-lg shrink-0"><Icon /></span>
            <div className="flex-1 min-w-0">
              <p className={`text-xs font-medium truncate transition-colors ${isActive ? activeText : 'text-slate-200 group-hover:text-slate-300'}`}>
                Section {section.id}
              </p>
              <p className={`text-sm font-semibold truncate transition-colors ${isActive ? 'text-white' : 'text-slate-200 group-hover:text-slate-200'}`}>
                {section.title}
              </p>
            </div>
            {isActive && <span className={`shrink-0 w-1.5 h-6 rounded-full ${dot}`} />}
          </button>
        );
      })}
    </nav>
  );
}
