import React from 'react';
import { Droplet, Award, ShieldCheck, Zap, Check } from 'lucide-react';

export const ResultsSection: React.FC = () => {
  return (
    <section id="results" className="py-24 bg-white text-stone-900 relative border-b-2 border-emerald-900">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-emerald-800 font-bold text-xs uppercase tracking-widest bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-300">
            Experimental Outcomes
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-black text-stone-950 mt-4 mb-4">
            Results and Discussion
          </h2>
          <p className="text-stone-700 text-base sm:text-lg font-sans">
            Empirical evaluation demonstrates high yield conversion, superior octane rating, and significant environmental emission reductions.
          </p>
        </div>

        {/* 3 Main Result Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          
          <div className="bg-emerald-50/30 border-2 border-emerald-800 rounded-3xl p-8 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 border border-emerald-300 flex items-center justify-center text-emerald-800 mb-6">
                <Droplet className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-800">Finding 01</span>
              <h3 className="text-xl font-serif font-bold text-stone-950 mt-1 mb-3">High Liquid Fuel Yield (~92%)</h3>
              <p className="text-stone-700 text-sm leading-relaxed mb-6 font-sans">
                The pyrolysis process achieved a reported liquid fuel yield of approximately <strong className="text-stone-950">92%</strong>, producing around <strong className="text-emerald-800">1,350 litres of fuel</strong> from <strong className="text-stone-950">1.36 tonnes</strong> of plastic waste.
              </p>
            </div>
            
            <div className="bg-white p-4 rounded-2xl border-2 border-emerald-800/60 text-xs space-y-2">
              <div className="flex justify-between text-stone-800 font-bold">
                <span>Liquid Fuel (Petrol/Diesel/Kerosene)</span>
                <span className="text-emerald-800">~92% (~1,350 L)</span>
              </div>
              <div className="flex justify-between text-stone-800 font-bold">
                <span>Paraffin Wax & Furnace Coke</span>
                <span className="text-stone-600">~5%</span>
              </div>
              <div className="flex justify-between text-stone-800 font-bold">
                <span>Non-Condensable Syngas</span>
                <span className="text-stone-600">~3% (Reused)</span>
              </div>
            </div>
          </div>

          <div className="bg-emerald-50/30 border-2 border-emerald-800 rounded-3xl p-8 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 border border-emerald-300 flex items-center justify-center text-emerald-800 mb-6">
                <Award className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-800">Finding 02</span>
              <h3 className="text-xl font-serif font-bold text-stone-950 mt-1 mb-3">High-Octane Performance (92-93 RON)</h3>
              <p className="text-stone-700 text-sm leading-relaxed mb-6 font-sans">
                The produced petrol-range fuel achieved an octane rating of <strong className="text-emerald-800">92–93 RON</strong>, higher than the 91 RON standard petrol rating, successfully powering cars, forklifts, and street sweepers without engine modifications.
              </p>
            </div>

            <div className="bg-white p-4 rounded-2xl border-2 border-emerald-800/60 text-xs space-y-2">
              <div className="flex items-center gap-2 text-stone-800 font-bold">
                <Check className="w-4 h-4 text-emerald-700" />
                <span>Standard Petrol Rating: 91 RON</span>
              </div>
              <div className="flex items-center gap-2 text-stone-800 font-bold">
                <Check className="w-4 h-4 text-emerald-700" />
                <span>Pyrolysis Petrol: 92–93 RON</span>
              </div>
              <div className="flex items-center gap-2 text-stone-800 font-bold">
                <Check className="w-4 h-4 text-emerald-700" />
                <span>Direct vehicle compatibility</span>
              </div>
            </div>
          </div>

          <div className="bg-emerald-50/30 border-2 border-emerald-800 rounded-3xl p-8 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-100 border border-emerald-300 flex items-center justify-center text-emerald-800 mb-6">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-800">Finding 03</span>
              <h3 className="text-xl font-serif font-bold text-stone-950 mt-1 mb-3">Lower Sulphur & Emissions</h3>
              <p className="text-stone-700 text-sm leading-relaxed mb-6 font-sans">
                Contains <strong className="text-emerald-800">50–60% less sulphur</strong> than conventional commercial fuels. Estimated emission reductions include 50% less CO₂, 30% less methane, and 60% less NOx.
              </p>
            </div>

            <div className="bg-white p-4 rounded-2xl border-2 border-emerald-800/60 text-xs space-y-2">
              <div className="flex justify-between text-stone-800 font-bold">
                <span>Sulphur Content</span>
                <span className="text-emerald-800">50–60% Reduction</span>
              </div>
              <div className="flex justify-between text-stone-800 font-bold">
                <span>CO₂ Emissions</span>
                <span className="text-emerald-800">50% Reduction</span>
              </div>
              <div className="flex justify-between text-stone-800 font-bold">
                <span>NOx Emissions</span>
                <span className="text-emerald-800">60% Reduction</span>
              </div>
            </div>
          </div>

        </div>

        {/* Note on Recycling vs Energy Recovery */}
        <div className="bg-emerald-50/50 border-2 border-emerald-800 rounded-3xl p-8 flex items-start gap-4">
          <div className="w-10 h-10 rounded-xl bg-emerald-100 border border-emerald-300 flex items-center justify-center text-emerald-800 flex-shrink-0 mt-1">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-base font-serif font-bold text-stone-950 mb-1">Important Scientific Note on Closed-Loop vs Energy Recovery</h4>
            <p className="text-stone-700 text-sm leading-relaxed font-sans">
              While pyrolysis successfully diverts waste from landfills and reduces greenhouse gas emissions compared to fossil extraction, this process represents <strong className="text-stone-950">energy recovery from plastic waste</strong> rather than traditional closed-loop recycling, as the plastic polymer is converted into high-grade fuel rather than new plastic manufacturing goods.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
