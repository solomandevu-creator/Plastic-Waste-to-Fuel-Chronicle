import React, { useState } from 'react';
import { Layers, Flame, Wind, CheckCircle2, Thermometer, Gauge } from 'lucide-react';
import { motion } from 'motion/react';

export const MethodologySection: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      id: 'feedstock',
      title: '1. Feedstock Selection & Preparation',
      icon: Layers,
      subtitle: 'Sorting, Shredding, and Raw Material Handling',
      description: 'Waste plastics such as HDPE (#2), LDPE (#4), polypropylene (PP #5), and polystyrene (PS #6) are carefully selected as raw materials. The plastics are sorted to remove PVC and PET, then shredded into small pieces for easier processing. Washing is not strictly necessary.',
      specs: [
        { label: 'Accepted Polymers', value: 'HDPE, LDPE, PP, PS' },
        { label: 'Excluded Contaminants', value: 'PVC and PET removed' },
        { label: 'Preprocessing', value: 'Shredded into small pieces (Washing optional)' }
      ]
    },
    {
      id: 'pyrolysis',
      title: '2. Oxygen-Free Thermal Pyrolysis',
      icon: Flame,
      subtitle: 'Catalyst-Free Thermal Cracking at ~190°C',
      description: 'The prepared plastics are placed inside a sealed stainless-steel reactor, where they are heated without oxygen and without any chemical catalyst. At around 190°C in the gas phase and under low pressure (~0.5 kg/cm²), long plastic polymer chains break down into smaller hydrocarbon molecules.',
      specs: [
        { label: 'Reactor Environment', value: 'Sealed stainless-steel, Oxygen-free' },
        { label: 'Operating Temperature', value: '~190°C (Gas phase)' },
        { label: 'Operating Pressure', value: 'Low pressure (~0.5 kg/cm²)' },
        { label: 'Catalyst Required', value: 'None (Catalyst-free process)' }
      ]
    },
    {
      id: 'condensation',
      title: '3. Condensation & Fuel Collection',
      icon: Wind,
      subtitle: 'Cooling Vapours & Syngas Energy Recirculation',
      description: 'Hot vapours pass through a series of cooling units (condensers) where they condense into liquid products including wax, kerosene, diesel-like oil, and petrol-like oil. Remaining non-condensable gases (primarily propane and butane) are recycled as furnace fuel after a ~1.5 hour startup period.',
      specs: [
        { label: 'Cooling Equipment', value: 'Series of cooling condensers' },
        { label: 'Liquid Products', value: 'Petrol, diesel, kerosene, paraffin wax' },
        { label: 'Byproduct Gas (Syngas)', value: 'Propane & butane (Reused as furnace fuel)' },
        { label: 'Startup Duration', value: '~1.5 hours before self-sustaining heating' }
      ]
    }
  ];

  const current = steps[activeStep];
  const IconComponent = current.icon;

  return (
    <section id="methodology" className="py-24 bg-white text-stone-900 relative border-b-2 border-emerald-900">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-emerald-800 font-bold text-xs uppercase tracking-widest bg-emerald-50 px-3 py-1.5 rounded-full border border-emerald-300">
            Process Architecture
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif font-black text-stone-950 mt-4 mb-4">
            Methods and Materials
          </h2>
          <p className="text-stone-700 text-base sm:text-lg font-sans">
            Explore the 3-stage thermal pyrolysis methodology designed for high conversion efficiency and energy self-sufficiency.
          </p>
        </div>

        {/* Step Navigation Tabs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          {steps.map((step, idx) => {
            const StepIcon = step.icon;
            const isActive = activeStep === idx;
            return (
              <button
                key={step.id}
                onClick={() => setActiveStep(idx)}
                className={`p-6 rounded-2xl text-left transition-all border-2 flex items-start gap-4 ${
                  isActive
                    ? 'bg-emerald-50/60 border-emerald-800 shadow-sm ring-2 ring-emerald-800/20'
                    : 'bg-white border-stone-300 hover:bg-emerald-50/20 hover:border-emerald-600'
                }`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                  isActive ? 'bg-emerald-800 text-white shadow-sm' : 'bg-emerald-100 text-emerald-800'
                }`}>
                  <StepIcon className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold text-emerald-800 uppercase tracking-widest">Stage 0{idx + 1}</span>
                  <h3 className="text-sm font-serif font-bold text-stone-950 mt-1 leading-snug">{step.title.replace(/^\d\.\s*/, '')}</h3>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Step Detailed Showcase */}
        <motion.div
          key={activeStep}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="bg-emerald-50/30 border-2 border-emerald-800 rounded-3xl p-8 md:p-14 shadow-sm"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300">
                  Stage {activeStep + 1} of 3
                </span>
                <span className="text-stone-600 text-sm font-medium">{current.subtitle}</span>
              </div>

              <h3 className="text-2xl md:text-3xl font-serif font-bold text-stone-950">
                {current.title}
              </h3>

              <p className="text-stone-700 text-base md:text-lg leading-relaxed font-sans">
                {current.description}
              </p>

              <div className="pt-4 border-t border-stone-300">
                <h4 className="text-xs font-bold uppercase tracking-widest text-emerald-800 mb-4">Key Parameters & Conditions</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {current.specs.map((spec, sIdx) => (
                    <div key={sIdx} className="bg-white border-2 border-emerald-800/80 p-4 rounded-xl shadow-sm">
                      <div className="text-xs text-stone-600 font-bold mb-1">{spec.label}</div>
                      <div className="text-sm font-bold text-stone-950 flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-700 flex-shrink-0" />
                        {spec.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Visual illustration box */}
            <div className="lg:col-span-5 bg-white border-2 border-emerald-800 rounded-2xl p-8 flex flex-col justify-center items-center text-center space-y-6 shadow-sm">
              <div className="w-20 h-20 rounded-2xl bg-emerald-50 border-2 border-emerald-300 flex items-center justify-center shadow-sm text-emerald-800">
                <IconComponent className="w-10 h-10" />
              </div>

              <div>
                <h4 className="text-base font-serif font-bold text-stone-950 mb-2">Reactor Dynamics</h4>
                <p className="text-stone-700 text-sm leading-relaxed font-sans">
                  {activeStep === 0 && 'Polyolefin selection ensures maximum liquid fuel yield without chlorine interference.'}
                  {activeStep === 1 && 'Oxygen-free thermal cracking prevents combustion, converting solid polymers directly to rich hydrocarbon vapours at 190°C.'}
                  {activeStep === 2 && 'Complete condensation fractionation yields petrol, diesel, and wax while syngas self-fuels the reactor.'}
                </p>
              </div>

              <div className="flex items-center gap-4 w-full pt-4 border-t border-stone-200">
                <div className="flex-1 text-center">
                  <div className="text-xs font-bold text-stone-600">Temperature</div>
                  <div className="text-sm font-black text-emerald-800 flex items-center justify-center gap-1 mt-0.5">
                    <Thermometer className="w-4 h-4" /> ~190°C
                  </div>
                </div>
                <div className="w-px h-8 bg-stone-300"></div>
                <div className="flex-1 text-center">
                  <div className="text-xs font-bold text-stone-600">Pressure</div>
                  <div className="text-sm font-black text-emerald-800 flex items-center justify-center gap-1 mt-0.5">
                    <Gauge className="w-4 h-4" /> 0.5 kg/cm²
                  </div>
                </div>
              </div>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};
