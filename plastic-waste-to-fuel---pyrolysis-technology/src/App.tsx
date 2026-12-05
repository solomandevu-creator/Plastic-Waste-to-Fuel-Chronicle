/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AbstractSection } from './components/AbstractSection';
import { MethodologySection } from './components/MethodologySection';
import { ResultsSection } from './components/ResultsSection';
import { CalculatorSection } from './components/CalculatorSection';
import { CaseStudySection } from './components/CaseStudySection';
import { PosterModal } from './components/PosterModal';
import { Flame, FileText, ArrowUp } from 'lucide-react';

export default function App() {
  const [posterModalOpen, setPosterModalOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('overview');

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActiveSection('overview');
  };

  return (
    <div className="min-h-screen bg-white text-stone-900 font-serif selection:bg-emerald-800 selection:text-white">
      
      <Navbar
        onOpenPoster={() => setPosterModalOpen(true)}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      <main>
        <Hero
          onOpenPoster={() => setPosterModalOpen(true)}
          onExplore={() => {
            const el = document.getElementById('abstract');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        <AbstractSection />

        <MethodologySection />

        <ResultsSection />

        <CalculatorSection />

        <CaseStudySection onOpenPoster={() => setPosterModalOpen(true)} />
      </main>

      {/* Footer */}
      <footer className="bg-emerald-950 text-emerald-100 py-12 border-t-2 border-emerald-800">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-emerald-800 flex items-center justify-center text-white shadow-md border border-emerald-700">
                <Flame className="w-5 h-5 text-emerald-200" />
              </div>
              <div>
                <div className="text-white font-serif font-bold">Plastic Waste to Fuel: Pyrolysis Technology</div>
                <div className="text-xs text-emerald-300 font-sans">ICRAMERD 2026 • ITER, Siksha ‘O’ Anusandhan</div>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <button
                onClick={() => setPosterModalOpen(true)}
                className="hover:text-white transition-colors flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-200"
              >
                <FileText className="w-4 h-4 text-emerald-400" />
                View Original Poster PDF
              </button>
              <button
                onClick={scrollToTop}
                className="bg-emerald-900 hover:bg-emerald-800 text-white p-2.5 rounded-xl transition-all shadow-md border border-emerald-700"
                title="Scroll to top"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
            </div>

          </div>

          <div className="mt-8 pt-8 border-t border-emerald-900 text-center text-xs text-emerald-400 font-sans">
            Research authors: Debadutta Priyadarshi & Akash Kumar (Department of Mechanical Engineering). Built for interactive web presentation.
          </div>
        </div>
      </footer>

      <PosterModal
        isOpen={posterModalOpen}
        onClose={() => setPosterModalOpen(false)}
      />

    </div>
  );
}
