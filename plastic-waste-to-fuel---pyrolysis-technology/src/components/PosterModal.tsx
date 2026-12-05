import React from 'react';
import { X, ExternalLink, FileText } from 'lucide-react';
import { motion } from 'motion/react';

interface PosterModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PosterModal: React.FC<PosterModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const pdfUrl = '/assets/aistudio/ICRAMERD_2026_Poster_-_Plastic_Waste_to_Fuel_1__ba9838e4.pdf';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/80 backdrop-blur-sm p-4 md:p-8">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-white border-2 border-emerald-900 w-full max-w-5xl h-[90vh] rounded-3xl shadow-2xl flex flex-col overflow-hidden"
      >
        
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b-2 border-emerald-800 bg-emerald-50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 border border-emerald-300 flex items-center justify-center text-emerald-800">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-stone-950 font-serif font-bold text-base">ICRAMERD 2026 Original Conference Poster</h3>
              <p className="text-stone-700 text-xs font-sans">Plastic Waste to Fuel: Conversion through Pyrolysis Technology</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold uppercase tracking-wider px-4 py-2 rounded-xl transition-all shadow-sm"
            >
              <ExternalLink className="w-4 h-4" />
              Open in New Tab
            </a>
            <button
              onClick={onClose}
              className="p-2 rounded-xl text-stone-600 hover:text-stone-950 hover:bg-emerald-200 transition-all"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Modal Body / PDF Viewer */}
        <div className="flex-1 bg-emerald-50/20 p-4 relative flex items-center justify-center">
          <iframe
            src={pdfUrl}
            className="w-full h-full rounded-2xl border-2 border-emerald-800/60 bg-white shadow-inner"
            title="ICRAMERD 2026 Poster PDF"
          />
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 border-t-2 border-emerald-800 bg-emerald-50 flex items-center justify-between text-xs text-stone-700 font-bold">
          <span>Authors: Debadutta Priyadarshi & Akash Kumar (ITER, Siksha 'O' Anusandhan)</span>
          <span>ICRAMERD 2026 Official Research Poster</span>
        </div>

      </motion.div>
    </div>
  );
};
