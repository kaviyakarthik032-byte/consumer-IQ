import React from 'react';
import { motion } from 'motion/react';
import {
  TrendingUp,
  Users,
  ShieldCheck,
  Zap,
  BarChart3,
  Search,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  AlertTriangle,
  Flame,
  HelpCircle
} from 'lucide-react';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { AnalysisResult } from '../../types';

interface ResultsPageProps {
  result: AnalysisResult;
  onNext: () => void;
  onBack: () => void;
}

export const ResultsPage: React.FC<ResultsPageProps> = ({ result, onNext, onBack }) => {
  const getBadgeStyle = (rec: string) => {
    switch (rec) {
      case 'BUILD':
        return {
          bg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
          pill: 'bg-emerald-600 text-white',
          title: 'Strong Market Signal — Recommended to Build MVP'
        };
      case 'REFINE':
        return {
          bg: 'bg-blue-50 text-blue-700 border-blue-200',
          pill: 'bg-blue-600 text-white',
          title: 'Viable with Refinements — Tune Value Proposition'
        };
      case 'PIVOT':
        return {
          bg: 'bg-amber-50 text-amber-700 border-amber-200',
          pill: 'bg-amber-600 text-white',
          title: 'High Market Resistance — Pivot Target Audience or Angle'
        };
      case 'STOP':
      default:
        return {
          bg: 'bg-rose-50 text-rose-700 border-rose-200',
          pill: 'bg-rose-600 text-white',
          title: 'Critical Headwinds — Re-evaluate Core Fundamentals'
        };
    }
  };

  const badge = getBadgeStyle(result.recommendation);

  const metricCards = [
    {
      title: 'Market Demand',
      icon: Search,
      score: result.metrics?.marketDemand?.score ?? 80,
      desc: result.metrics?.marketDemand?.explanation ?? 'Consistent customer interest and addressable search velocity.'
    },
    {
      title: 'Customer Desirability',
      icon: Users,
      score: result.metrics?.customerDesirability?.score ?? 78,
      desc: result.metrics?.customerDesirability?.explanation ?? 'Positive user intent and problem resonance.'
    },
    {
      title: 'Competitive Landscape',
      icon: ShieldCheck,
      score: result.metrics?.competitivePosition?.score ?? 75,
      desc: result.metrics?.competitivePosition?.explanation ?? 'Differentiated positioning against existing market alternatives.'
    },
    {
      title: 'Market Trend',
      icon: TrendingUp,
      score: result.metrics?.marketTrend?.score ?? 82,
      desc: result.metrics?.marketTrend?.explanation ?? 'Favorable long-term industry tailwinds and growing digital adoption.'
    },
    {
      title: 'Business Viability',
      icon: BarChart3,
      score: result.metrics?.marketViability?.score ?? result.overallScore ?? 78,
      desc: result.metrics?.marketViability?.explanation ?? result.explanation ?? 'Healthy commercial margins and unit economics potential.'
    },
    {
      title: 'Execution Feasibility',
      icon: Zap,
      score: result.metrics?.executionFeasibility?.score ?? 80,
      desc: result.metrics?.executionFeasibility?.explanation ?? 'Manageable delivery roadmap with standard modular architecture.'
    }
  ];

  return (
    <div id="results-page" className="max-w-4xl mx-auto px-4 py-8">
      {/* Header breadcrumb */}
      <div className="flex items-center justify-between text-xs font-semibold text-slate-500 mb-6">
        <div className="flex items-center gap-2">
          <span className="text-indigo-600 font-bold">ANALYSIS RESULTS</span>
          <span>•</span>
          <span>{result.product.product_name}</span>
        </div>
        <span className="bg-slate-100 text-slate-600 px-2.5 py-0.5 rounded-full text-[11px]">
          Confidence: {result.confidence}%
        </span>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        {/* Main Verdict Card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex-1">
              <div className="inline-flex items-center gap-2 mb-3">
                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${badge.pill}`}>
                  {result.recommendation}
                </span>
                <span className="text-xs font-semibold text-slate-500">
                  {badge.title}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-2">
                Validation Assessment
              </h1>
              <p className="text-sm text-slate-600 leading-relaxed font-normal">
                {result.explanation}
              </p>
            </div>

            {/* Score Ring */}
            <div className="flex flex-col items-center justify-center p-5 rounded-2xl bg-slate-50 border border-slate-200/80 shrink-0 min-w-[170px]">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">
                ConsumerIQ Score
              </span>
              <div className="text-5xl font-black text-slate-900 tracking-tight mb-1">
                {result.overallScore}
                <span className="text-xl text-slate-400 font-medium">/100</span>
              </div>
              <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden mt-1">
                <div
                  className={`h-full rounded-full ${
                    result.overallScore >= 75
                      ? 'bg-emerald-500'
                      : result.overallScore >= 55
                      ? 'bg-indigo-500'
                      : 'bg-amber-500'
                  }`}
                  style={{ width: `${result.overallScore}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* 6 Metric Cards Grid */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-slate-900">
              6 Core Demand Dimensions
            </h2>
            <span className="text-xs text-slate-400">Evaluated against category benchmarks</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {metricCards.map((metric) => (
              <div
                key={metric.title}
                className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
                      <metric.icon className="w-4 h-4" />
                    </div>
                    <div className="text-lg font-bold text-slate-900">
                      {metric.score}
                      <span className="text-xs text-slate-400 font-normal">/100</span>
                    </div>
                  </div>
                  <h3 className="text-sm font-semibold text-slate-900 mb-1">{metric.title}</h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{metric.desc}</p>
                </div>

                <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden mt-3">
                  <div
                    className={`h-full rounded-full ${
                      metric.score >= 75 ? 'bg-emerald-500' : metric.score >= 55 ? 'bg-indigo-500' : 'bg-amber-500'
                    }`}
                    style={{ width: `${metric.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Radar Comparison Chart */}
        {result.charts?.radarViability && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-2xs mb-8">
            <h3 className="text-sm font-bold text-slate-900 mb-1">Demand & Competitiveness Profile</h3>
            <p className="text-xs text-slate-500 mb-4">Visualizing your score vs industry benchmark baseline</p>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={result.charts.radarViability}>
                  <PolarGrid stroke="#e2e8f0" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 11 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#94a3b8', fontSize: 10 }} />
                  <Radar name="Idea Score" dataKey="score" stroke="#4f46e5" fill="#6366f1" fillOpacity={0.4} />
                  <Radar name="Benchmark" dataKey="benchmark" stroke="#94a3b8" fill="#cbd5e1" fillOpacity={0.2} strokeDasharray="3 3" />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between pt-6 border-t border-slate-100">
          <button
            id="results-back-to-review-btn"
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Review</span>
          </button>

          <button
            id="results-view-recommendation-btn"
            type="button"
            onClick={onNext}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold shadow-xs transition-all cursor-pointer"
          >
            <span>View Recommendation Breakdown →</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </div>
  );
};
