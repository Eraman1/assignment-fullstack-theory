'use client';

import { ContentBlock } from '@/types';

interface ContentRendererProps {
  blocks: ContentBlock[];
}

const colorMap: Record<string, string> = {
  blue: 'bg-blue-500/10 border-blue-400/30 text-blue-300',
  cyan: 'bg-cyan-500/10 border-cyan-400/30 text-cyan-300',
  green: 'bg-green-500/10 border-green-400/30 text-green-300',
  purple: 'bg-purple-500/10 border-purple-400/30 text-purple-300',
  orange: 'bg-orange-500/10 border-orange-400/30 text-orange-300',
  red: 'bg-red-500/10 border-red-400/30 text-red-300',
  yellow: 'bg-yellow-500/10 border-yellow-400/30 text-yellow-300',
};

export default function ContentRenderer({ blocks }: ContentRendererProps) {
  let numberedCount = 0;

  return (
    <div className="space-y-3">
      {blocks.map((block, index) => {
        if (block.type === 'numbered') numberedCount++;
        else numberedCount = 0;

        switch (block.type) {
          case 'para':
            return (
              <p key={index} className="text-slate-300 leading-relaxed text-sm md:text-base">
                {block.text}
              </p>
            );

          case 'heading3':
            return (
              <h4 key={index} className="text-white font-semibold text-base mt-5 mb-2 flex items-center gap-2">
                <span className="w-1 h-4 bg-gradient-to-b from-blue-400 to-cyan-400 rounded-full inline-block" />
                {block.text}
              </h4>
            );

          case 'bullet':
            return (
              <div key={index} className="flex gap-3 items-start">
                <span className="mt-2 w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                <p className="text-slate-300 text-sm md:text-base leading-relaxed">{block.text}</p>
              </div>
            );

          case 'numbered':
            return (
              <div key={index} className="flex gap-3 items-start">
                <span className="shrink-0 w-6 h-6 rounded-full bg-blue-500/20 border border-blue-400/40 text-blue-300 text-xs flex items-center justify-center font-bold mt-0.5">
                  {blocks.slice(0, index + 1).filter(b => b.type === 'numbered').length}
                </span>
                <p className="text-slate-300 text-sm md:text-base leading-relaxed">{block.text}</p>
              </div>
            );

          case 'tip':
            return (
              <div
                key={index}
                className="mt-4 p-4 rounded-xl bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-400/20 flex gap-3 items-start"
              >
                <span className="text-xl shrink-0">{block.icon}</span>
                <p className="text-amber-200/90 text-sm leading-relaxed">{block.text}</p>
              </div>
            );

          case 'table':
            return (
              <div key={index} className="mt-4 overflow-x-auto rounded-xl border border-slate-700/50">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-slate-800/80">
                      {block.headers?.map((h, i) => (
                        <th
                          key={i}
                          className="px-4 py-3 text-left text-blue-300 font-semibold border-b border-slate-700/50 whitespace-nowrap"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows?.map((row, ri) => (
                      <tr
                        key={ri}
                        className={ri % 2 === 0 ? 'bg-slate-900/40' : 'bg-slate-800/30'}
                      >
                        {row.map((cell, ci) => (
                          <td
                            key={ci}
                            className={`px-4 py-3 border-b border-slate-700/30 text-slate-300 ${ci === 0 ? 'font-medium text-slate-200' : ''}`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );

          default:
            return null;
        }
      })}
    </div>
  );
}
