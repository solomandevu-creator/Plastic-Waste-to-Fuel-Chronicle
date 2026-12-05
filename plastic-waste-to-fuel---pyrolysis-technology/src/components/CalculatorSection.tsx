import React, { useState } from 'react';
import { Calculator, Droplet, Leaf, ShieldCheck } from 'lucide-react';

export const CalculatorSection: React.FC = () => {
  const [plasticTons, setPlasticTons] = useState<number>(1.36);

  const totalLiquidLiters = plasticTons * 992.65;
  const petrolLiters = totalLiquidLiters * 0.66;
  const dieselLiters = totalLiquidLiters * 0.18;
  const keroseneLiters = totalLiquidLiters * 0.10;
  const waxAndCokeKg = plasticTons * 1000 * 0.08;
  const co2SavedTons = plasticTons * 3.8;

  return (
    <section id="calculator" className="py-24 bg-white text-stone-900 relative border-b-2 border-emerald-900">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-emerald-800 font-bold text-xs uppercase tracking-widest bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-300">
            Interactive Tool
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-black text-stone-950 mt-4 mb-4">
            Plastic-to-Fuel Yield Calculator
          </h2>
          <p className="text-stone-700 text-base sm:text-lg font-sans">
            Estimate fuel production, product distribution, and environmental CO₂ reduction based on your quantity of waste plastic input.
          </p>
        </div>

        <div className="bg-emerald-50/30 border-2 border-emerald-800 rounded-3xl p-8 md:p-14 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Input Controls */}
            <div className="lg:col-span-5 space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 border border-emerald-300 flex items-center justify-center text-emerald-800">
                  <Calculator className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-serif font-bold text-stone-950">Input Plastic Waste</h3>
                  <p className="text-xs text-stone-600 font-bold">Adjust the slider or enter tonnage</p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm font-bold mb-2">
                    <span className="text-stone-800">Plastic Waste Quantity</span>
                    <span className="text-emerald-800">{plasticTons.toFixed(2)} Tonnes ({Math.round(plasticTons * 1000)} kg)</span>
                  </div>
                  <input
                    type="range"
                    min="0.1"
                    max="50"
                    step="0.1"
                    value={plasticTons}
                    onChange={(e) => setPlasticTons(parseFloat(e.target.value))}
                    className="w-full h-2 bg-emerald-200 rounded-lg appearance-none cursor-pointer accent-emerald-800"
                  />
                  <div className="flex justify-between text-xs text-stone-600 mt-1 font-bold">
                    <span>0.1 Ton (100 kg)</span>
                    <span>25 Tons</span>
                    <span>50 Tons</span>
                  </div>
                </div>

                {/* Preset buttons */}
                <div className="pt-2">
                  <span className="text-xs font-bold text-stone-600 uppercase tracking-widest block mb-2">Quick Presets</span>
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      onClick={() => setPlasticTons(1.36)}
                      className={`py-2 px-3 rounded-xl text-xs font-bold transition-all border-2 ${
                        plasticTons === 1.36 ? 'bg-emerald-800 text-white border-emerald-900 shadow-sm' : 'bg-white text-stone-800 border-stone-300 hover:bg-emerald-50'
                      }`}
                    >
                      1.36 Tons (Petgas)
                    </button>
                    <button
                      onClick={() => setPlasticTons(10)}
                      className={`py-2 px-3 rounded-xl text-xs font-bold transition-all border-2 ${
                        plasticTons === 10 ? 'bg-emerald-800 text-white border-emerald-900 shadow-sm' : 'bg-white text-stone-800 border-stone-300 hover:bg-emerald-50'
                      }`}
                    >
                      10 Tons / Batch
                    </button>
                    <button
                      onClick={() => setPlasticTons(25)}
                      className={`py-2 px-3 rounded-xl text-xs font-bold transition-all border-2 ${
                        plasticTons === 25 ? 'bg-emerald-800 text-white border-emerald-900 shadow-sm' : 'bg-white text-stone-800 border-stone-300 hover:bg-emerald-50'
                      }`}
                    >
                      25 Tons Industrial
                    </button>
                  </div>
                </div>
              </div>

              <div className="bg-white border-2 border-emerald-800 p-5 rounded-2xl space-y-2 shadow-sm">
                <div className="flex items-center gap-2 text-emerald-800 text-xs font-bold">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Energy Self-Sufficiency Guaranteed</span>
                </div>
                <p className="text-stone-700 text-xs leading-relaxed font-sans">
                  After a ~1.5 hour startup using initial heating, non-condensable syngas (propane/butane) reburns automatically to power the reactor.
                </p>
              </div>
            </div>

            {/* Results Output Dashboard */}
            <div className="lg:col-span-7 bg-white border-2 border-emerald-800 rounded-2xl p-6 md:p-8 space-y-6 shadow-sm">
              <h4 className="text-lg font-serif font-bold text-stone-950 flex items-center justify-between">
                <span>Estimated Pyrolysis Output & Impact</span>
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300">
                  ~92% Total Yield
                </span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                <div className="bg-emerald-50/40 p-5 rounded-2xl border-2 border-emerald-800/60 shadow-sm">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center">
                      <Droplet className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-bold text-stone-600 uppercase">Total Liquid Fuel (~92%)</span>
                  </div>
                  <div className="text-2xl font-serif font-black text-stone-950">
                    {Math.round(totalLiquidLiters).toLocaleString()} <span className="text-sm font-normal text-stone-600">Liters</span>
                  </div>
                </div>

                <div className="bg-emerald-50/40 p-5 rounded-2xl border-2 border-emerald-800/60 shadow-sm">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-800 flex items-center justify-center">
                      <Leaf className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-bold text-stone-600 uppercase">CO₂-Eq Emissions Avoided</span>
                  </div>
                  <div className="text-2xl font-serif font-black text-emerald-800">
                    {co2SavedTons.toFixed(2)} <span className="text-sm font-normal text-stone-600">Tonnes</span>
                  </div>
                </div>

              </div>

              {/* Breakdown of fuels */}
              <div className="space-y-3 pt-2">
                <span className="text-xs font-bold text-stone-600 uppercase tracking-widest block">Liquid Product Fractionation</span>
                
                <div className="space-y-3 font-sans">
                  <div>
                    <div className="flex justify-between text-xs font-bold text-stone-800 mb-1">
                      <span>Petrol-like Fuel (92-93 RON) (~66%)</span>
                      <span className="text-emerald-800">{Math.round(petrolLiters).toLocaleString()} Liters</span>
                    </div>
                    <div className="w-full h-2.5 bg-stone-100 rounded-full overflow-hidden border border-stone-300">
                      <div className="h-full bg-emerald-800 rounded-full" style={{ width: '66%' }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-bold text-stone-800 mb-1">
                      <span>Diesel-like Oil (~18%)</span>
                      <span className="text-emerald-700">{Math.round(dieselLiters).toLocaleString()} Liters</span>
                    </div>
                    <div className="w-full h-2.5 bg-stone-100 rounded-full overflow-hidden border border-stone-300">
                      <div className="h-full bg-emerald-700 rounded-full" style={{ width: '18%' }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-bold text-stone-800 mb-1">
                      <span>Kerosene (~10%)</span>
                      <span className="text-emerald-600">{Math.round(keroseneLiters).toLocaleString()} Liters</span>
                    </div>
                    <div className="w-full h-2.5 bg-stone-100 rounded-full overflow-hidden border border-stone-300">
                      <div className="h-full bg-emerald-600 rounded-full" style={{ width: '10%' }}></div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-bold text-stone-800 mb-1">
                      <span>Paraffin Wax & Furnace Coke (~8%)</span>
                      <span className="text-stone-600">{Math.round(waxAndCokeKg).toLocaleString()} kg</span>
                    </div>
                    <div className="w-full h-2.5 bg-stone-100 rounded-full overflow-hidden border border-stone-300">
                      <div className="h-full bg-stone-500 rounded-full" style={{ width: '8%' }}></div>
                    </div>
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
