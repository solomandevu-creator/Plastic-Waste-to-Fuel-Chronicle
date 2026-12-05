import React, { useState, useEffect } from 'react';
import { Flame, FileText, Menu, X, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface NavbarProps {
  onOpenPoster: () => void;
  activeSection: string;
  setActiveSection: (section: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenPoster, activeSection, setActiveSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'overview', label: 'Overview' },
    { id: 'methodology', label: 'Methodology' },
    { id: 'results', label: 'Results' },
    { id: 'calculator', label: 'Yield Calculator' },
    { id: 'casestudy', label: 'Case Study' },
  ];

  const scrollTo = (id: string) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md border-b-2 border-emerald-800 py-3'
          : 'bg-white py-4 border-b-2 border-emerald-900'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between">
          
          {/* Newspaper Masthead Brand */}
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => scrollTo('overview')}>
            <div className="w-10 h-10 rounded-lg bg-emerald-800 flex items-center justify-center text-white shadow-sm group-hover:scale-105 transition-transform">
              <Flame className="w-5 h-5 text-emerald-100" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  ICRAMERD 2026 GAZETTE
                </span>
              </div>
              <span className="text-base font-serif font-extrabold text-stone-900 tracking-tight block mt-0.5">
                Plastic Waste to Fuel Chronicle
              </span>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-emerald-50/60 p-1.5 rounded-full border border-emerald-200">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                    isActive
                      ? 'bg-emerald-800 text-white shadow-sm'
                      : 'text-emerald-900 hover:text-emerald-950 hover:bg-emerald-100/60'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Action button */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={onOpenPoster}
              className="flex items-center gap-2 bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-xl shadow-sm transition-all hover:scale-105 active:scale-95"
            >
              <FileText className="w-4 h-4 text-emerald-200" />
              View Poster PDF
            </button>
          </div>

          {/* Mobile menu trigger */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={onOpenPoster}
              className="bg-emerald-800 text-white text-xs font-bold px-3 py-2 rounded-lg"
            >
              Poster
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-emerald-900 hover:bg-emerald-50"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-full left-0 right-0 bg-white border-b-2 border-emerald-800 shadow-xl px-6 py-6 space-y-3"
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className="w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-bold uppercase tracking-wider text-emerald-900 hover:bg-emerald-50"
            >
              <span>{item.label}</span>
              <ArrowRight className="w-4 h-4 text-emerald-700" />
            </button>
          ))}
          <button
            onClick={() => { setMobileMenuOpen(false); onOpenPoster(); }}
            className="w-full flex items-center justify-center gap-2 bg-emerald-800 text-white py-3 rounded-xl text-xs font-bold uppercase tracking-wider mt-2"
          >
            <FileText className="w-4 h-4" />
            View Poster PDF
          </button>
        </motion.div>
      )}
    </motion.header>
  );
};
