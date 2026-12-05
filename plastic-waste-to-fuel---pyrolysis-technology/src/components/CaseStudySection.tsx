import React from 'react';
import { BookOpen, CheckCircle, Factory, FileText, ShieldCheck } from 'lucide-react';

interface CaseStudySectionProps {
  onOpenPoster: () => void;
}

export const CaseStudySection: React.FC<CaseStudySectionProps> = ({ onOpenPoster }) => {
  return (
    <section id="casestudy" className="py-24 bg-white text-stone-900 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-emerald-800 font-bold text-xs uppercase tracking-widest bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-300">
            Real-World Implementation
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-black text-stone-950 mt-4 mb-4">
            Case Study & Conclusions
          </h2>
          <p className="text-stone-700 text-base sm:text-lg font-sans">
            Examining industrial validation through Petgas (Mexico) and summarizing core takeaways and references.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          
          {/* Petgas Case Study */}
          <div className="bg-emerald-50/30 border-2 border-emerald-800 rounded-3xl p-8 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 border border-emerald-300 flex items-center justify-center text-emerald-800">
                  <Factory className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-emerald-800">Industrial Pilot</span>
                  <h3 className="text-xl font-serif font-bold text-stone-950">Petgas (Mexico) Case Study</h3>
                </div>
              </div>

              <p className="text-stone-700 text-sm leading-relaxed mb-6 font-sans">
                Patented non-catalytic pyrolysis converting <strong className="text-stone-950">~1.36 tons/week</strong> of waste plastic into <strong className="text-emerald-800">~1,350 L</strong> of low-sulfur fuel using modular P-1000/P-5000 reactors in an oxygen-free chamber.
              </p>

              <div className="space-y-3 mb-8 text-sm">
                <div className="flex items-start gap-3 bg-white p-4 rounded-xl border-2 border-emerald-800/60 shadow-sm">
                  <CheckCircle className="w-4 h-4 text-emerald-700 mt-0.5 flex-shrink-0" />
                  <div className="text-stone-800 font-sans">
                    <strong className="text-stone-950">System & Operation:</strong> Modular P-1000/P-5000 reactors reusing non-condensable syngas as fuel after ~1.5-hour startup.
                  </div>
                </div>
                <div className="flex items-start gap-3 bg-white p-4 rounded-xl border-2 border-emerald-800/60 shadow-sm">
                  <CheckCircle className="w-4 h-4 text-emerald-700 mt-0.5 flex-shrink-0" />
                  <div className="text-stone-800 font-sans">
                    <strong className="text-stone-950">Product Yield:</strong> ~92% liquid fuel (~900 L petrol, ~250 L diesel, ~130 L kerosene) and ~8% byproducts.
                  </div>
                </div>
                <div className="flex items-start gap-3 bg-white p-4 rounded-xl border-2 border-emerald-800/60 shadow-sm">
                  <CheckCircle className="w-4 h-4 text-emerald-700 mt-0.5 flex-shrink-0" />
                  <div className="text-stone-800 font-sans">
                    <strong className="text-stone-950">Impact:</strong> Eliminates catalyst costs, cuts ~3.8 tons of CO₂-equivalent per ton of plastic, and scales for local landfill sites.
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={onOpenPoster}
              className="w-full bg-emerald-800 hover:bg-emerald-900 text-white font-bold uppercase tracking-wider py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-md text-xs"
            >
              <FileText className="w-4 h-4 text-emerald-200" />
              View Full Paper & Dataset on Poster
            </button>
          </div>

          {/* Conclusions */}
          <div className="bg-emerald-50/30 border-2 border-emerald-800 rounded-3xl p-8 shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 border border-emerald-300 flex items-center justify-center text-emerald-800">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-emerald-800">Research Takeaways</span>
                  <h3 className="text-xl font-serif font-bold text-stone-950">Conclusions</h3>
                </div>
              </div>

              <div className="space-y-4 mb-6 text-sm">
                <div className="bg-white p-4 rounded-xl border-2 border-emerald-800/60 shadow-sm">
                  <h4 className="font-serif font-bold text-stone-950 mb-1 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-800"></span>
                    Clean Waste-to-Fuel
                  </h4>
                  <p className="text-stone-700 font-sans">Efficiently converts unwashed polyolefin plastics into high-grade transport fuels without catalysts.</p>
                </div>

                <div className="bg-white p-4 rounded-xl border-2 border-emerald-800/60 shadow-sm">
                  <h4 className="font-serif font-bold text-stone-950 mb-1 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-800"></span>
                    Energy Self-Sufficiency
                  </h4>
                  <p className="text-stone-700 font-sans">Reburning non-condensible gases eliminates external heating fuel after startup, cutting operational costs.</p>
                </div>

                <div className="bg-white p-4 rounded-xl border-2 border-emerald-800/60 shadow-sm">
                  <h4 className="font-serif font-bold text-stone-950 mb-1 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-800"></span>
                    Energy Security & Scope
                  </h4>
                  <p className="text-stone-700 font-sans">Buffers local fuel shortages during global crises while diverting plastic from landfills. Best suited for non-recyclable plastic where PVC/PET are separated.</p>
                </div>
              </div>
            </div>

            <div className="text-xs text-stone-600 font-bold text-center italic">
              Presented at ICRAMERD 2026 • ITER, Siksha ‘O’ Anusandhan, Bhubaneswar
            </div>
          </div>

        </div>

        {/* References Section */}
        <div className="bg-emerald-50/40 border-2 border-emerald-800 rounded-3xl p-8">
          <h3 className="text-lg font-serif font-bold text-stone-950 mb-4 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-emerald-800" />
            Academic References
          </h3>

          <ol className="list-decimal list-inside space-y-2 text-stone-700 text-sm font-sans">
            <li>Geyer, R., et al. (2017). Production, use, and fate of all plastics ever made. <span className="italic">Science Advances</span>, 3(7), e1700782.</li>
            <li>Sharuddin, S. D. A., et al. (2016). A review on pyrolysis of plastic wastes. <span className="italic">Energy Conversion and Management</span>, 115, 308–326.</li>
            <li>Kunwar, B., et al. (2016). Plastics recovery to energy: A review. <span className="italic">Renewable and Sustainable Energy Reviews</span>, 54, 421–428.</li>
            <li>Petgas (Mexico) & Tube Da Vinci (2025). Pilot plant pyrolysis field analysis and P-5000 technical specifications.</li>
          </ol>
        </div>

      </div>
    </section>
  );
};
