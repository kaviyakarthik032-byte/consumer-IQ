import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Edit3, ArrowRight, ArrowLeft, CheckCircle2, ShieldCheck, Tag, DollarSign, MapPin, Layers, Users, Zap, HelpCircle } from 'lucide-react';
import { ProductInput, PageId } from '../../types';

interface ReviewPageProps {
  input: ProductInput;
  onEditSection: (targetPage: PageId) => void;
  onAnalyze: () => void;
  onBack: () => void;
}

export const ReviewPage: React.FC<ReviewPageProps> = ({
  input,
  onEditSection,
  onAnalyze,
  onBack
}) => {
  return (
    <div id="review-page" className="max-w-4xl mx-auto px-4 py-8">
      {/* Header bar */}
      <div className="flex items-center justify-between text-xs font-semibold text-slate-500 mb-6">
        <span className="text-indigo-600 font-bold">IDEA SUMMARY</span>
        <span>READY FOR VALIDATION</span>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Your idea is ready for validation.
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              Review your startup concept before launching the autonomous validation engine.
            </p>
          </div>

          <button
            id="review-quick-analyze-btn"
            type="button"
            onClick={onAnalyze}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-md hover:shadow-indigo-500/25 transition-all cursor-pointer shrink-0"
          >
            <Sparkles className="w-4 h-4" />
            <span>Analyze My Idea →</span>
          </button>
        </div>

        {/* 9 Summary Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {/* Card 1: Product */}
          <div className="bg-white rounded-xl border border-slate-200 p-4.5 shadow-2xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Product
                </span>
                <button
                  type="button"
                  onClick={() => onEditSection('idea')}
                  className="text-xs font-medium text-indigo-600 hover:text-indigo-700 flex items-center gap-1 cursor-pointer"
                >
                  <Edit3 className="w-3 h-3" />
                  <span>Edit</span>
                </button>
              </div>
              <h3 className="font-bold text-slate-900 text-sm mb-1">{input.product_name || 'Untitled Idea'}</h3>
              <div className="inline-block bg-indigo-50 text-indigo-700 text-xs font-semibold px-2 py-0.5 rounded-md mb-2">
                {input.build_type || 'Product'}
              </div>
              {input.description && (
                <p className="text-xs text-slate-500 line-clamp-2">{input.description}</p>
              )}
            </div>
          </div>

          {/* Card 2: Problem */}
          <div className="bg-white rounded-xl border border-slate-200 p-4.5 shadow-2xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Problem
                </span>
                <button
                  type="button"
                  onClick={() => onEditSection('problem')}
                  className="text-xs font-medium text-indigo-600 hover:text-indigo-700 flex items-center gap-1 cursor-pointer"
                >
                  <Edit3 className="w-3 h-3" />
                  <span>Edit</span>
                </button>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed line-clamp-3">
                {input.problem_solved || 'No specific problem provided.'}
              </p>
            </div>
          </div>

          {/* Card 3: Target Customer */}
          <div className="bg-white rounded-xl border border-slate-200 p-4.5 shadow-2xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Target Customer
                </span>
                <button
                  type="button"
                  onClick={() => onEditSection('target_customer')}
                  className="text-xs font-medium text-indigo-600 hover:text-indigo-700 flex items-center gap-1 cursor-pointer"
                >
                  <Edit3 className="w-3 h-3" />
                  <span>Edit</span>
                </button>
              </div>
              <p className="text-xs font-semibold text-slate-800">
                {input.target_audience || 'General Consumers'}
              </p>
            </div>
          </div>

          {/* Card 4: Unique Value */}
          <div className="bg-white rounded-xl border border-slate-200 p-4.5 shadow-2xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Unique Value
                </span>
                <button
                  type="button"
                  onClick={() => onEditSection('differentiator' as PageId)}
                  className="text-xs font-medium text-indigo-600 hover:text-indigo-700 flex items-center gap-1 cursor-pointer"
                >
                  <Edit3 className="w-3 h-3" />
                  <span>Edit</span>
                </button>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed line-clamp-3">
                {input.differentiator || 'Proprietary approach / specialized features'}
              </p>
            </div>
          </div>

          {/* Card 5: Price */}
          <div className="bg-white rounded-xl border border-slate-200 p-4.5 shadow-2xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Price
                </span>
                <button
                  type="button"
                  onClick={() => onEditSection('market_pricing')}
                  className="text-xs font-medium text-indigo-600 hover:text-indigo-700 flex items-center gap-1 cursor-pointer"
                >
                  <Edit3 className="w-3 h-3" />
                  <span>Edit</span>
                </button>
              </div>
              <div className="text-base font-bold text-slate-900">
                {input.price || '₹499'}
              </div>
            </div>
          </div>

          {/* Card 6: Location */}
          <div className="bg-white rounded-xl border border-slate-200 p-4.5 shadow-2xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Location
                </span>
                <button
                  type="button"
                  onClick={() => onEditSection('market_pricing')}
                  className="text-xs font-medium text-indigo-600 hover:text-indigo-700 flex items-center gap-1 cursor-pointer"
                >
                  <Edit3 className="w-3 h-3" />
                  <span>Edit</span>
                </button>
              </div>
              <div className="text-xs font-semibold text-slate-800">
                {input.target_location || 'India (Pan-India)'}
              </div>
            </div>
          </div>

          {/* Card 7: Business Model */}
          <div className="bg-white rounded-xl border border-slate-200 p-4.5 shadow-2xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Business Model
                </span>
                <button
                  type="button"
                  onClick={() => onEditSection('market_pricing')}
                  className="text-xs font-medium text-indigo-600 hover:text-indigo-700 flex items-center gap-1 cursor-pointer"
                >
                  <Edit3 className="w-3 h-3" />
                  <span>Edit</span>
                </button>
              </div>
              <div className="text-xs font-semibold text-slate-800">
                {input.monetization_model || 'One-time Purchase'}
              </div>
            </div>
          </div>

          {/* Card 8: Competitors */}
          <div className="bg-white rounded-xl border border-slate-200 p-4.5 shadow-2xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Competitors
                </span>
                <button
                  type="button"
                  onClick={() => onEditSection('competition')}
                  className="text-xs font-medium text-indigo-600 hover:text-indigo-700 flex items-center gap-1 cursor-pointer"
                >
                  <Edit3 className="w-3 h-3" />
                  <span>Edit</span>
                </button>
              </div>
              <p className="text-xs text-slate-700 line-clamp-2">
                {input.knows_competitors === 'yes' && input.competitor_names
                  ? input.competitor_names
                  : 'Find competitors for me (Automated Market Research)'}
              </p>
            </div>
          </div>

          {/* Card 9: Validation Stage */}
          <div className="bg-white rounded-xl border border-slate-200 p-4.5 shadow-2xs flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Validation Stage
                </span>
                <button
                  type="button"
                  onClick={() => onEditSection('validation_status')}
                  className="text-xs font-medium text-indigo-600 hover:text-indigo-700 flex items-center gap-1 cursor-pointer"
                >
                  <Edit3 className="w-3 h-3" />
                  <span>Edit</span>
                </button>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-800 bg-slate-100 px-2 py-0.5 rounded-md">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>{input.validation_stage || 'Just an idea'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Action button */}
        <div className="flex items-center justify-between pt-6 border-t border-slate-100">
          <button
            id="review-back-btn"
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>

          <button
            id="review-analyze-bottom-btn"
            type="button"
            onClick={onAnalyze}
            className="inline-flex items-center gap-2 px-8 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold shadow-md hover:shadow-indigo-500/20 transition-all cursor-pointer"
          >
            <span>Analyze My Idea →</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </div>
  );
};
