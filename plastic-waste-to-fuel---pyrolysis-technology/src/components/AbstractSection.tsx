import React from 'react';
import { AlertTriangle, Lightbulb, Target, ShieldAlert } from 'lucide-react';

export const AbstractSection: React.FC = () => {
  return (
    <section id="abstract" className="py-24 bg-white text-stone-900 relative border-b-2 border-emerald-900">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-emerald-800 font-bold text-xs uppercase tracking-widest bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-300">
            Executive Summary
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-black text-stone-950 mt-4 mb-4">
            Abstract & Background
          </h2>
          <p className="text-stone-700 text-base sm:text-lg leading-relaxed font-sans">
            Addressing the global plastic crisis and escalating fuel costs through an innovative, low-cost thermal pyrolysis solution.
          </p>
        </div>

        {/* 3 Core Abstract Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          
          <div className="bg-emerald-50/30 border-2 border-emerald-800 rounded-3xl p-8 shadow-sm hover:shadow-md transition-all">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 border border-emerald-300 flex items-center justify-center text-emerald-800 mb-6">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-serif font-bold text-stone-950 mb-3">
              The Core Problem
            </h3>
            <p className="text-stone-700 text-sm leading-relaxed font-sans">
              Over <strong className="text-stone-950">400 million tons</strong> of plastic waste are discarded yearly while global conflicts drive up crude oil prices and disrupt fuel supply chains. Over 90% of plastic waste piles up in landfills and oceans.
            </p>
          </div>

          <div className="bg-emerald-50/30 border-2 border-emerald-800 rounded-3xl p-8 shadow-sm hover:shadow-md transition-all">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 border border-emerald-300 flex items-center justify-center text-emerald-800 mb-6">
              <Lightbulb className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-serif font-bold text-stone-950 mb-3">
              What We Did
            </h3>
            <p className="text-stone-700 text-sm leading-relaxed font-sans">
              Evaluated a simple, <strong className="text-stone-950">low-pressure thermal pyrolysis system</strong> that converts unwashed waste plastics (HDPE, LDPE, PP, PS) into clean liquid fuels without requiring expensive catalysts.
            </p>
          </div>

          <div className="bg-emerald-50/30 border-2 border-emerald-800 rounded-3xl p-8 shadow-sm hover:shadow-md transition-all">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 border border-emerald-300 flex items-center justify-center text-emerald-800 mb-6">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-serif font-bold text-stone-950 mb-3">
              The Main Takeaway
            </h3>
            <p className="text-stone-700 text-sm leading-relaxed font-sans">
              This <strong className="text-stone-950">self-running process</strong> turns up to 92% of waste plastic into usable fuel, producing high-octane petrol (92–93 RON) with zero extra heating fuel needed after startup.
            </p>
          </div>

        </div>

        {/* Detailed Background & Context */}
        <div className="bg-emerald-50/30 border-2 border-emerald-800 rounded-3xl p-8 md:p-14 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            <div className="space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-800">
                Geopolitical & Environmental Context
              </span>
              <h3 className="text-2xl md:text-3xl font-serif font-bold text-stone-950">
                Why Pyrolysis is Critical Now
              </h3>
              <p className="text-stone-700 text-base leading-relaxed font-sans">
                Conflicts such as Iran-USA tensions push crude oil prices up and disrupt energy markets. Traditional recycling struggles with dirty, mixed, or unwashed plastics and consumes high energy.
              </p>
              <p className="text-stone-700 text-base leading-relaxed font-sans">
                Our research objective is to evaluate a low-cost, catalyst-free heating method that transforms municipal and ocean plastic waste into petrol, diesel, kerosene, and wax while operating self-sustainably on its own leftover syngas.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="bg-white p-5 rounded-2xl border-2 border-emerald-800 shadow-sm">
                  <div className="text-3xl font-serif font-black text-emerald-800 mb-1">400M+</div>
                  <div className="text-xs font-bold text-stone-700 uppercase">Tons Plastic Waste / Yr</div>
                </div>
                <div className="bg-white p-5 rounded-2xl border-2 border-emerald-800 shadow-sm">
                  <div className="text-3xl font-serif font-black text-emerald-800 mb-1">92%</div>
                  <div className="text-xs font-bold text-stone-700 uppercase">Convertible to Fuel</div>
                </div>
              </div>
            </div>

            {/* Visual breakdown box */}
            <div className="bg-white border-2 border-emerald-800 rounded-3xl p-8 space-y-6 shadow-sm">
              <h4 className="text-lg font-serif font-bold text-stone-950 flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-emerald-800" />
                Plastic Stream & Disposal Reality
              </h4>

              <div className="space-y-5">
                <div>
                  <div className="flex justify-between text-xs font-bold text-stone-800 mb-1.5">
                    <span>Landfill & Ocean Accumulation</span>
                    <span className="text-red-700 font-bold">91%</span>
                  </div>
                  <div className="w-full h-3 bg-stone-100 rounded-full overflow-hidden border border-stone-300">
                    <div className="h-full bg-red-600 rounded-full" style={{ width: '91%' }}></div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs font-bold text-stone-800 mb-1.5">
                    <span>Traditional Recycled</span>
                    <span className="text-amber-800 font-bold">&lt; 9%</span>
                  </div>
                  <div className="w-full h-3 bg-stone-100 rounded-full overflow-hidden border border-stone-300">
                    <div className="h-full bg-amber-600 rounded-full" style={{ width: '9%' }}></div>
                  </div>
                </div>

                <div className="pt-4 border-t border-stone-200">
                  <span className="text-xs font-bold text-stone-600 uppercase tracking-widest block mb-3">Target Raw Materials</span>
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-emerald-50 text-emerald-900 border border-emerald-300 px-3 py-1.5 rounded-xl text-xs font-bold">HDPE (#2)</span>
                    <span className="bg-emerald-50 text-emerald-900 border border-emerald-300 px-3 py-1.5 rounded-xl text-xs font-bold">LDPE (#4)</span>
                    <span className="bg-emerald-50 text-emerald-900 border border-emerald-300 px-3 py-1.5 rounded-xl text-xs font-bold">PP (#5)</span>
                    <span className="bg-emerald-50 text-emerald-900 border border-emerald-300 px-3 py-1.5 rounded-xl text-xs font-bold">PS (#6)</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
