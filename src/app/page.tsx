'use client';

import { useState } from 'react';
import { assignmentData } from '@/data/assignmentData';
import Sidebar from '@/components/Sidebar';
import SectionPanel from '@/components/SectionPanel';

export default function Home() {
  const [activeSection, setActiveSection] = useState(1);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const currentSection = assignmentData.sections.find(s => s.id === activeSection);
  const totalQuestions = assignmentData.sections.reduce((acc, s) => acc + s.questions.length, 0);

  return (
    <div className="min-h-screen bg-gray-50 text-black">
      {/* Background effects */}
      {/* <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-600/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-purple-600/5 rounded-full blur-3xl" />
      </div> */}

      {/* Top header */}
      <header className="sticky top-0 z-40 border-b border-slate-800/60 bg-slate-200 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center gap-4">
          <div className="flex items-center gap-3 flex-1">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold text-sm shrink-0">
              FS
            </div>
            <div className="hidden sm:block">
              <p className="text-black font-bold text-sm leading-none">
                Full Stack Developer
              </p>
              <p className="text-slate-700 text-xs mt-0.5">
                React + Node.js — Theory Assignment
              </p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-4 text-xs text-slate-500">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
              {assignmentData.sections.length} Sections
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
              {totalQuestions} Questions
            </span>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg bg-slate-800/50 border border-slate-700/50"
          >
            <svg
              className="w-5 h-5 text-slate-300"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {mobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile nav dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-800/60 bg-slate-950/95 px-4 py-3">
            <div className="grid grid-cols-2 gap-2">
              {assignmentData.sections.map((s) => (
                <button
                  key={s.id}
                  onClick={() => {
                    setActiveSection(s.id);
                    setMobileMenuOpen(false);
                  }}
                  
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-left text-sm transition-all border
                    ${
                      activeSection === s.id
                        ? "bg-slate-700/60 border-slate-600/50 text-white"
                        : "border-transparent bg-slate-800/30 text-slate-400"
                    }`}
                >
                  
                  <span><s.icon /></span>
                  <span className="font-medium truncate">{s.title}</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </header>

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-8">
        {/* Hero */}
        <div className="mb-8 text-center md:text-left">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-slate-700 leading-tight">
            Full Stack{" "}
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-300 bg-clip-text text-transparent">
              Developer
            </span>
          </h1>
          <p className="text-slate-600 mt-2 text-base md:text-lg">
            React + Node.js — Lifecycle, Architecture, Deployment, Security &
            More
          </p>
        </div>

        {/* Main layout */}
        <div className="flex gap-6 lg:gap-8">
          {/* Sidebar — desktop */}
          <aside className="hidden md:block w-64 lg:w-72 shrink-0">
            <div className="sticky top-24 rounded-2xl border border-slate-800/60 bg-slate-800/60 backdrop-blur-sm p-3">
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-100 px-3 py-2">
                Sections
              </p>
              <Sidebar
                sections={assignmentData.sections}
                activeSection={activeSection}
                onSelect={setActiveSection}
              />
            </div>
          </aside>

          {/* Content */}
          <main className="flex-1 min-w-0">
            {assignmentData.sections.map((section) => (
              <SectionPanel
                key={section.id}
                section={section}
                isActive={section.id === activeSection}
              />
            ))}

            {/* Navigation buttons */}
            <div className="flex justify-between mt-6 gap-3">
              <button
                onClick={() => setActiveSection(Math.max(1, activeSection - 1))}
                disabled={activeSection === 1}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-700/50 bg-slate-800/40 text-black text-sm font-medium hover:bg-slate-700/50 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
                Previous
              </button>

              <span className="flex items-center text-slate-500 text-sm">
                {activeSection} / {assignmentData.sections.length}
              </span>

              <button
                onClick={() =>
                  setActiveSection(
                    Math.min(assignmentData.sections.length, activeSection + 1),
                  )
                }
                disabled={activeSection === assignmentData.sections.length}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-300 text-sm font-medium hover:bg-blue-500/20 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
              >
                Next
                <svg
                  className="w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
