import React from 'react';
import { motion } from 'motion/react';
import {
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Clock,
  CheckCircle2,
  Tag,
  DollarSign,
  Users,
  Target,
  Shield,
  Layers,
  HelpCircle,
  Cpu
} from 'lucide-react';
import { ProductInput } from '../../types';

interface ReadyToValidatePageProps {
  product: ProductInput;
  chatAnswers: Record<string, string>;
  onStartValidation: () => void;
  onBack: () => void;
}

export const ReadyToValidatePage: React.FC<ReadyToValidatePageProps> = ({
  product,
  chatAnswers,
  onStartValidation,
  onBack
}) => {
  return (
    <div id="ready-to-validate-container" className="max-w-3xl mx-auto px-4 py-10 space-y-8">
      {/* Back Button */}
      <button
        id="btn-ready-back"
        onClick={onBack}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to AI Chat</span>
      </button>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-3"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold shadow-2xs">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
          <span>Research Dossier Assembled</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Ready to Validate
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto leading-relaxed">
          Everything is set. ConsumerIQ will now analyze your product idea across 8 comprehensive market dimensions.
        </p>
      </motion.div>

      {/* Consolidated Summary Dossier Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-8 shadow-sm space-y-6"
      >
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Product Dossier
            </span>
            <h2 className="text-xl font-bold text-slate-900 mt-0.5">
              {product.product_name || 'Untitled Concept'}
            </h2>
          </div>
          <span className="px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-bold">
            {product.category || 'Consumer Product'}
          </span>
        </div>

        {/* 2-Column Attributes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="bg-[#FAF8F5] p-4 rounded-2xl border border-slate-200/60 space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-slate-700 uppercase text-[10px] tracking-wider">
              <Users className="w-3.5 h-3.5 text-indigo-600" />
              <span>Target Customer</span>
            </div>
            <p className="font-semibold text-slate-900">{product.target_audience || 'General Consumers'}</p>
          </div>

          <div className="bg-[#FAF8F5] p-4 rounded-2xl border border-slate-200/60 space-y-1">
            <div className="flex items-center gap-1.5 font-bold text-slate-700 uppercase text-[10px] tracking-wider">
              <DollarSign className="w-3.5 h-3.5 text-emerald-600" />
              <span>Pricing Strategy</span>
            </div>
            <p className="font-semibold text-slate-900">{product.price || 'Market standard pricing'}</p>
          </div>

          <div className="bg-[#FAF8F5] p-4 rounded-2xl border border-slate-200/60 space-y-1 sm:col-span-2">
            <div className="flex items-center gap-1.5 font-bold text-slate-700 uppercase text-[10px] tracking-wider">
              <Target className="w-3.5 h-3.5 text-rose-600" />
              <span>Problem Solved</span>
            </div>
            <p className="text-slate-700 leading-relaxed font-medium">
              {product.problem_solved || product.description || 'Friction point addressed by this concept.'}
            </p>
          </div>

          <div className="bg-[#FAF8F5] p-4 rounded-2xl border border-slate-200/60 space-y-1 sm:col-span-2">
            <div className="flex items-center gap-1.5 font-bold text-slate-700 uppercase text-[10px] tracking-wider">
              <Shield className="w-3.5 h-3.5 text-purple-600" />
              <span>Key Differentiator / Moat</span>
            </div>
            <p className="text-slate-700 leading-relaxed font-medium">
              {product.differentiator || 'Competitive feature advantage and unique customer value.'}
            </p>
          </div>
        </div>

        {/* AI Chat Insights Summary */}
        {Object.keys(chatAnswers).length > 0 && (
          <div className="bg-[#EDE9FE]/40 border border-purple-200/70 rounded-2xl p-4 space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-bold text-purple-950">
              <Cpu className="w-4 h-4 text-purple-600" />
              <span>AI Chat Context Incorporated:</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-slate-700">
              {Object.entries(chatAnswers).map(([key, val], idx) => (
                <div key={idx} className="bg-white/80 p-2.5 rounded-xl border border-purple-100">
                  <span className="font-semibold text-slate-900 block truncate">{val}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Estimated Runtime Notice */}
        <div className="flex items-center justify-center gap-2 text-xs font-semibold text-slate-500 pt-2">
          <Clock className="w-4 h-4 text-slate-400" />
          <span>Estimated deep validation runtime: ~15-20 seconds</span>
        </div>
      </motion.div>

      {/* ONLY ONE PRIMARY BUTTON ON THIS PAGE */}
      <div className="text-center pt-2">
        <button
          id="btn-start-8-stage-validation"
          onClick={onStartValidation}
          className="group inline-flex items-center justify-center gap-3 px-10 py-4.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 active:scale-98 text-white font-extrabold text-base shadow-lg shadow-indigo-600/25 hover:shadow-indigo-600/35 transition-all cursor-pointer"
        >
          <Sparkles className="w-5 h-5 text-indigo-200" />
          <span>START 8-STAGE VALIDATION</span>
          <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </div>
  );
};
