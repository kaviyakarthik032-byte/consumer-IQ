import React from 'react';
import { Sparkles } from 'lucide-react';
import { PageId } from '../types';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onReset: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onReset }) => {
  return (
    <footer className="border-t border-slate-200/60 bg-white/70 backdrop-blur-md py-10 mt-auto relative z-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <div className="relative flex h-6 w-6 items-center justify-center rounded-lg bg-linear-to-tr from-amber-400 via-rose-400 to-indigo-500 text-white shadow-xs">
                <span className="text-[11px] font-black">C</span>
              </div>
              <span className="text-base font-bold text-slate-900">
                Consumer<span className="text-indigo-600">IQ</span>
              </span>
              <span className="rounded-md bg-indigo-50 px-1.5 py-0.5 text-[10px] font-bold text-indigo-700">
                v2.0
              </span>
            </div>
            <p className="text-xs text-slate-500 max-w-sm">
              AI-Powered Startup Demand Validation Engine for founders and product creators.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs text-slate-600 font-semibold">
            <button
              onClick={() => onNavigate('landing')}
              className="hover:text-indigo-600 transition-colors cursor-pointer"
            >
              Home
            </button>
            <button
              onClick={() => onNavigate('auth')}
              className="hover:text-indigo-600 transition-colors cursor-pointer"
            >
              Founder Login
            </button>
            <button
              onClick={onReset}
              className="hover:text-indigo-600 transition-colors cursor-pointer"
            >
              Analyze Idea
            </button>
            <button
              onClick={() => onNavigate('reports')}
              className="hover:text-indigo-600 transition-colors cursor-pointer"
            >
              Reports
            </button>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between border-t border-slate-100/80 pt-5 text-xs text-slate-400 sm:flex-row">
          <p>© {new Date().getFullYear()} ConsumerIQ. Validating before you build.</p>
          <div className="mt-2 sm:mt-0 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-slate-500 font-medium">Validation Pipeline Operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
