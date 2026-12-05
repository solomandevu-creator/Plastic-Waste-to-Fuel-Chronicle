import React from 'react';
import { Award, Building2, ArrowDown, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onOpenPoster: () => void;
  onExplore: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenPoster, onExplore }) => {
  return (
    <section id="overview" className="relative pt-36 pb-24 md:pt-48 md:pb-32 bg-white text-stone-950 overflow-hidden border-b-2 border-emerald-900">
      
      {/* Newspaper double line border effect */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-emerald-800"></div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          
          {/* Newspaper dateline / badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs md:text-sm font-bold uppercase tracking-widest mb-8 shadow-sm"
          >
            <Award className="w-4 h-4 text-emerald-700" />
            <span>7th International Conference on Recent Advances in Mechanical Engineering Research and Development (ICRAMERD – 2026)</span>
          </motion.div>

          {/* Newspaper Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-serif font-black text-stone-950 tracking-tight leading-[1.1] mb-8"
          >
            PLASTIC WASTE TO FUEL: <br />
            <span className="italic font-normal text-emerald-800">
              Conversion of Plastic Waste into Oil through Pyrolysis Technology
            </span>
          </motion.h1>

          {/* Authors & Affiliation (Newspaper Bylines) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-emerald-50/60 border-y-2 border-emerald-800 py-5 px-6 max-w-3xl mx-auto mb-10"
          >
            <div className="flex flex-wrap items-center justify-center gap-3 text-sm md:text-base font-bold text-stone-900 mb-2 uppercase tracking-wide">
              <span>Author 1: Debadutta Priyadarshi</span>
              <span className="text-emerald-700">•</span>
              <span>Author 2: Akash Kumar</span>
            </div>
            <div className="flex items-center justify-center gap-2 text-stone-700 text-xs md:text-sm italic">
              <Building2 className="w-4 h-4 text-emerald-800 flex-shrink-0" />
              <span>Department of Mechanical Engineering, ITER, Siksha ‘O’ Anusandhan (Deemed to be University), Bhubaneswar</span>
            </div>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-4 mb-20"
          >
            <button
              onClick={onExplore}
              className="flex items-center gap-3 bg-emerald-800 hover:bg-emerald-900 text-white font-bold uppercase tracking-wider px-8 py-4 rounded-2xl shadow-md transition-all hover:scale-105 active:scale-95 text-xs"
            >
              <span>Explore Research Chronicle</span>
              <ArrowDown className="w-4 h-4 text-emerald-200" />
            </button>
            <button
              onClick={onOpenPoster}
              className="flex items-center gap-3 bg-white hover:bg-emerald-50 text-emerald-900 font-bold uppercase tracking-wider px-8 py-4 rounded-2xl border-2 border-emerald-800 shadow-sm transition-all hover:scale-105 active:scale-95 text-xs"
            >
              <ExternalLink className="w-4 h-4 text-emerald-700" />
              View Original Poster PDF
            </button>
          </motion.div>

          {/* Key Metric Cards (Newspaper Columns) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left"
          >
            <div className="bg-emerald-50/40 border-2 border-emerald-800 rounded-3xl p-8 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-100/50 rounded-bl-full pointer-events-none group-hover:scale-110 transition-transform"></div>
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-800 mb-2 block">Conversion Efficiency</span>
              <div className="text-4xl font-serif font-black text-stone-950 mb-2">Up to 92%</div>
              <p className="text-stone-700 text-sm leading-relaxed font-sans">
                Turns unwashed municipal & ocean plastic waste into usable high-octane liquid fuel.
              </p>
            </div>

            <div className="bg-emerald-50/40 border-2 border-emerald-800 rounded-3xl p-8 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-100/50 rounded-bl-full pointer-events-none group-hover:scale-110 transition-transform"></div>
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-800 mb-2 block">Fuel Quality</span>
              <div className="text-4xl font-serif font-black text-stone-950 mb-2">92–93 RON</div>
              <p className="text-stone-700 text-sm leading-relaxed font-sans">
                High-octane petrol-range fuel exceeding standard 91 RON petrol, powering vehicles without modifications.
              </p>
            </div>

            <div className="bg-emerald-50/40 border-2 border-emerald-800 rounded-3xl p-8 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-100/50 rounded-bl-full pointer-events-none group-hover:scale-110 transition-transform"></div>
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-800 mb-2 block">Energy Self-Sufficiency</span>
              <div className="text-4xl font-serif font-black text-stone-950 mb-2">0 Extra Fuel</div>
              <p className="text-stone-700 text-sm leading-relaxed font-sans">
                Reburning non-condensable syngas (propane/butane) after 1.5h startup eliminates external heating fuel.
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
