import React, { useEffect } from 'react';
import {
  ArrowRight,
  TrendingUp,
  Users,
  ShieldCheck,
  BarChart3,
  Compass,
  Cpu,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  ArrowUpRight,
  Printer,
  Share2,
  Check,
  Lock,
  Layers,
  Zap,
  Target,
  DollarSign
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { AnalysisResult, RecommendationType } from '../types';
import { ValidationCharts } from './ValidationCharts';

interface ResultsDashboardProps {
  analysis: AnalysisResult;
  onAnalyzeAnother: () => void;
}

export const ResultsDashboard: React.FC<ResultsDashboardProps> = ({
  analysis,
  onAnalyzeAnother
}) => {
  const {
    product,
    overallScore,
    recommendation,
    confidence,
    explanation,
    metrics,
    insights,
    strengths,
    risks,
    nextSteps
  } = analysis;

  // Trigger celebration confetti if recommendation is BUILD
  useEffect(() => {
    if (recommendation === 'BUILD' && overallScore >= 80) {
      try {
        confetti({
          particleCount: 70,
          spread: 60,
          origin: { y: 0.6 }
        });
      } catch {
        // Safe fallback if canvas is restricted
      }
    }
  }, [recommendation, overallScore]);

  // Recommendation Badge Config
  const getRecommendationBadge = (rec: RecommendationType) => {
    switch (rec) {
      case 'BUILD':
        return {
          label: 'BUILD',
          color: 'bg-emerald-500 text-white',
          badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
          dot: 'bg-emerald-500',
          iconColor: 'text-emerald-600',
          tag: '🟢 Proceed to Prototype'
        };
      case 'REFINE':
        return {
          label: 'REFINE',
          color: 'bg-amber-500 text-white',
          badgeClass: 'bg-amber-50 text-amber-700 border-amber-200',
          dot: 'bg-amber-500',
          iconColor: 'text-amber-600',
          tag: '🟡 Iterate Value Proposition'
        };
      case 'PIVOT':
        return {
          label: 'PIVOT',
          color: 'bg-orange-500 text-white',
          badgeClass: 'bg-orange-50 text-orange-700 border-orange-200',
          dot: 'bg-orange-500',
          iconColor: 'text-orange-600',
          tag: '🟠 Shift Niche or Approach'
        };
      case 'STOP':
        return {
          label: 'STOP',
          color: 'bg-rose-500 text-white',
          badgeClass: 'bg-rose-50 text-rose-700 border-rose-200',
          dot: 'bg-rose-500',
          iconColor: 'text-rose-600',
          tag: '🔴 High Commercial Risk'
        };
    }
  };

  const recConfig = getRecommendationBadge(recommendation);

  // SVG Circular Gauge Calculations
  const radius = 58;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (overallScore / 100) * circumference;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 space-y-10">
      {/* 1. PRODUCT INFORMATION HEADER */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-violet-50 px-2.5 py-1 text-xs font-bold text-violet-700">
                {product.category}
              </span>
              <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
                Target: {product.target_audience}
              </span>
              <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-900">
                Price: {product.price}
              </span>
            </div>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {product.product_name}
            </h1>
            <p className="mt-1 text-sm text-slate-600 max-w-3xl leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Quick Actions */}
          <div className="flex items-center gap-2 sm:self-start">
            <button
              id="btn-print-report"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100 active:scale-95"
            >
              <Printer className="h-3.5 w-3.5 text-slate-500" />
              <span>Print Report</span>
            </button>
            <button
              id="btn-analyze-another-top"
              onClick={onAnalyzeAnother}
              className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-bold text-white shadow-xs transition-all hover:bg-violet-700 active:scale-95"
            >
              <span>Analyze Another</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* 2. OVERALL RESULT CARD */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
          {/* Circular Gauge */}
          <div className="flex flex-col items-center justify-center lg:col-span-4 border-b lg:border-b-0 lg:border-r border-slate-100 pb-6 lg:pb-0 lg:pr-8">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Overall Score
            </span>
            <div className="relative mt-4 flex items-center justify-center">
              <svg className="h-40 w-40 -rotate-90 transform">
                {/* Background Ring */}
                <circle
                  cx="80"
                  cy="80"
                  r={radius}
                  stroke="#f1f5f9"
                  strokeWidth="12"
                  fill="transparent"
                />
                {/* Progress Ring */}
                <circle
                  cx="80"
                  cy="80"
                  r={radius}
                  stroke="url(#scoreGradient)"
                  strokeWidth="12"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                  fill="transparent"
                  className="transition-all duration-1000 ease-out"
                />
                <defs>
                  <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#7c3aed" />
                    <stop offset="100%" stopColor="#3b82f6" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute flex flex-col items-center justify-center text-center">
                <span className="text-4xl font-extrabold tracking-tight text-slate-900">
                  {overallScore}
                </span>
                <span className="text-xs font-semibold text-slate-400">/ 100</span>
              </div>
            </div>
            <div className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-slate-500">
              <Sparkles className="h-3.5 w-3.5 text-violet-600" />
              <span>Multi-Factor Weighted Index</span>
            </div>
          </div>

          {/* Recommendation & Explanation */}
          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Decision Recommendation:
              </span>
              <div
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-1.5 text-sm font-extrabold shadow-sm ${recConfig.color}`}
              >
                <span className="h-2 w-2 rounded-full bg-white animate-pulse" />
                <span>{recConfig.label}</span>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-bold text-slate-700">
                Confidence: <span className="text-violet-600 font-extrabold">{confidence}%</span>
              </div>
            </div>

            <h3 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {recommendation === 'BUILD' && 'High Validation: Green light to proceed.'}
              {recommendation === 'REFINE' && 'Moderate Validation: Refine specific elements.'}
              {recommendation === 'PIVOT' && 'Caution: Pivot required before commitment.'}
              {recommendation === 'STOP' && 'Severe Friction: Reconsider business model.'}
            </h3>

            <p className="text-base text-slate-600 leading-relaxed font-normal">
              {explanation}
            </p>

            {/* Recommendation Legend Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-3 border-t border-slate-100 text-xs">
              <div
                className={`p-2 rounded-lg border text-center ${
                  recommendation === 'BUILD'
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-900 font-bold'
                    : 'border-slate-100 bg-slate-50 text-slate-500'
                }`}
              >
                <p className="font-semibold">80–100</p>
                <p className="text-[10px]">BUILD</p>
              </div>
              <div
                className={`p-2 rounded-lg border text-center ${
                  recommendation === 'REFINE'
                    ? 'border-amber-300 bg-amber-50 text-amber-900 font-bold'
                    : 'border-slate-100 bg-slate-50 text-slate-500'
                }`}
              >
                <p className="font-semibold">60–79</p>
                <p className="text-[10px]">REFINE</p>
              </div>
              <div
                className={`p-2 rounded-lg border text-center ${
                  recommendation === 'PIVOT'
                    ? 'border-orange-300 bg-orange-50 text-orange-900 font-bold'
                    : 'border-slate-100 bg-slate-50 text-slate-500'
                }`}
              >
                <p className="font-semibold">40–59</p>
                <p className="text-[10px]">PIVOT</p>
              </div>
              <div
                className={`p-2 rounded-lg border text-center ${
                  recommendation === 'STOP'
                    ? 'border-rose-300 bg-rose-50 text-rose-900 font-bold'
                    : 'border-slate-100 bg-slate-50 text-slate-500'
                }`}
              >
                <p className="font-semibold">0–39</p>
                <p className="text-[10px]">STOP</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. VALIDATION METRICS (6 Professional Cards) */}
      <div>
        <div className="mb-4">
          <h3 className="text-xl font-bold tracking-tight text-slate-900">
            6 Core Validation Metrics
          </h3>
          <p className="text-xs text-slate-500">
            Individual quantitative breakdowns across commercial viability dimensions.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {/* Card 1: Market Viability */}
          <div
            id="metric-card-viability"
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:border-violet-300 hover:shadow-md transition-all"
          >
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <DollarSign className="h-5 w-5" />
              </div>
              <div className="text-right">
                <span className="text-2xl font-extrabold text-slate-900">
                  {metrics?.marketViability?.score ?? overallScore ?? 78}
                </span>
                <span className="text-xs font-medium text-slate-400"> / 100</span>
              </div>
            </div>
            <h4 className="mt-4 text-base font-bold text-slate-900">Market Viability</h4>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full bg-emerald-500 rounded-full"
                style={{ width: `${metrics?.marketViability?.score ?? overallScore ?? 78}%` }}
              />
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-600">
              {metrics?.marketViability?.explanation ?? explanation ?? 'Strong commercial viability and sustainable unit economics.'}
            </p>
          </div>

          {/* Card 2: Market Demand */}
          <div
            id="metric-card-demand"
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:border-violet-300 hover:shadow-md transition-all"
          >
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <TrendingUp className="h-5 w-5" />
              </div>
              <div className="text-right">
                <span className="text-2xl font-extrabold text-slate-900">
                  {metrics?.marketDemand?.score ?? 80}
                </span>
                <span className="text-xs font-medium text-slate-400"> / 100</span>
              </div>
            </div>
            <h4 className="mt-4 text-base font-bold text-slate-900">Market Demand</h4>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full bg-blue-600 rounded-full"
                style={{ width: `${metrics?.marketDemand?.score ?? 80}%` }}
              />
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-600">
              {metrics?.marketDemand?.explanation ?? 'Search and customer volume signals indicate strong category momentum.'}
            </p>
          </div>

          {/* Card 3: Customer Desirability */}
          <div
            id="metric-card-desirability"
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:border-violet-300 hover:shadow-md transition-all"
          >
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                <Users className="h-5 w-5" />
              </div>
              <div className="text-right">
                <span className="text-2xl font-extrabold text-slate-900">
                  {metrics?.customerDesirability?.score ?? 78}
                </span>
                <span className="text-xs font-medium text-slate-400"> / 100</span>
              </div>
            </div>
            <h4 className="mt-4 text-base font-bold text-slate-900">Customer Desirability</h4>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full bg-purple-600 rounded-full"
                style={{ width: `${metrics?.customerDesirability?.score ?? 78}%` }}
              />
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-600">
              {metrics?.customerDesirability?.explanation ?? 'Target customers express willingness to switch and solve existing friction.'}
            </p>
          </div>

          {/* Card 4: Competitive Position */}
          <div
            id="metric-card-competition"
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:border-violet-300 hover:shadow-md transition-all"
          >
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                <BarChart3 className="h-5 w-5" />
              </div>
              <div className="text-right">
                <span className="text-2xl font-extrabold text-slate-900">
                  {metrics?.competitivePosition?.score ?? 75}
                </span>
                <span className="text-xs font-medium text-slate-400"> / 100</span>
              </div>
            </div>
            <h4 className="mt-4 text-base font-bold text-slate-900">Competitive Position</h4>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full bg-amber-500 rounded-full"
                style={{ width: `${metrics?.competitivePosition?.score ?? 75}%` }}
              />
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-600">
              {metrics?.competitivePosition?.explanation ?? 'Distinct competitive advantages identified in the core customer workflow.'}
            </p>
          </div>

          {/* Card 5: Market Trend */}
          <div
            id="metric-card-trend"
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:border-violet-300 hover:shadow-md transition-all"
          >
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                <Compass className="h-5 w-5" />
              </div>
              <div className="text-right">
                <span className="text-2xl font-extrabold text-slate-900">
                  {metrics?.marketTrend?.score ?? 82}
                </span>
                <span className="text-xs font-medium text-slate-400"> / 100</span>
              </div>
            </div>
            <h4 className="mt-4 text-base font-bold text-slate-900">Market Trend</h4>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full bg-violet-600 rounded-full"
                style={{ width: `${metrics?.marketTrend?.score ?? 82}%` }}
              />
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-600">
              {metrics?.marketTrend?.explanation ?? 'Expanding industry projections and favorable long-term tailwinds.'}
            </p>
          </div>

          {/* Card 6: Execution Feasibility */}
          <div
            id="metric-card-execution"
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:border-violet-300 hover:shadow-md transition-all"
          >
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
                <Cpu className="h-5 w-5" />
              </div>
              <div className="text-right">
                <span className="text-2xl font-extrabold text-slate-900">
                  {metrics?.executionFeasibility?.score ?? 80}
                </span>
                <span className="text-xs font-medium text-slate-400"> / 100</span>
              </div>
            </div>
            <h4 className="mt-4 text-base font-bold text-slate-900">Execution Feasibility</h4>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full bg-teal-600 rounded-full"
                style={{ width: `${metrics?.executionFeasibility?.score ?? 80}%` }}
              />
            </div>
            <p className="mt-3 text-xs leading-relaxed text-slate-600">
              {metrics?.executionFeasibility?.explanation ?? 'Straightforward MVP build roadmap with established toolchains.'}
            </p>
          </div>
        </div>
      </div>

      {/* 4. CHARTS SECTION (Interactive Recharts) */}
      <ValidationCharts analysis={analysis} />

      {/* 5. AI INSIGHTS */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold tracking-tight text-slate-900">
                ConsumerIQ Insights
              </h3>
              <p className="text-xs text-slate-500">
                Autonomous qualitative synthesis from consumer signal patterns.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {insights.map((insight) => (
            <div
              key={insight.id}
              className="rounded-2xl border border-slate-100 bg-slate-50/70 p-4 transition-all hover:bg-white hover:border-violet-200 hover:shadow-xs"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-violet-700 bg-violet-50 px-2 py-0.5 rounded-md">
                  {insight.tag}
                </span>
                <span className="text-[10px] font-semibold uppercase text-slate-400">Signal</span>
              </div>
              <h4 className="mt-2 text-sm font-bold text-slate-900">{insight.title}</h4>
              <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                {insight.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 6. STRENGTHS & RISKS (Two Separate Cards) */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Strengths Card */}
        <div className="rounded-3xl border border-emerald-200/80 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-center gap-2.5 border-b border-emerald-100 pb-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <CheckCircle2 className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">Strengths</h3>
              <p className="text-xs text-slate-500">Key commercial advantages & positive drivers</p>
            </div>
          </div>

          <ul className="mt-5 space-y-3">
            {strengths.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                <Check className="h-4 w-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Risks Card */}
        <div className="rounded-3xl border border-amber-200/80 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-center gap-2.5 border-b border-amber-100 pb-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
              <AlertTriangle className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900">Risks & Headwinds</h3>
              <p className="text-xs text-slate-500">Critical vulnerabilities to address early</p>
            </div>
          </div>

          <ul className="mt-5 space-y-3">
            {risks.map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                <div className="h-1.5 w-1.5 rounded-full bg-amber-500 flex-shrink-0 mt-2" />
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 7. RECOMMENDED NEXT STEPS */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <div className="flex items-center gap-2.5 border-b border-slate-100 pb-4">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
            <Target className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">What should you do next?</h3>
            <p className="text-xs text-slate-500">Actionable execution roadmap for the founder</p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {nextSteps.map((step, idx) => (
            <div
              key={idx}
              className="relative rounded-2xl border border-slate-100 bg-slate-50/70 p-4 transition-all hover:bg-violet-50/30 hover:border-violet-200"
            >
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-violet-600 text-xs font-bold text-white shadow-xs">
                {idx + 1}
              </div>
              <p className="mt-3 text-xs sm:text-sm font-medium text-slate-800 leading-relaxed">
                {step}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 8. V1 (CURRENT) vs V2 (COMING SOON) ROADMAP */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* V1 — CURRENT VERSION */}
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div className="flex items-center gap-2">
              <span className="flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
              <h3 className="text-base font-bold text-slate-900">ConsumerIQ V1 — Current Release</h3>
            </div>
            <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-700">
              Live Active
            </span>
          </div>

          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-700">
            <div className="flex items-center gap-2">
              <Check className="h-3.5 w-3.5 text-emerald-600 flex-shrink-0" />
              <span>Product idea input</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="h-3.5 w-3.5 text-emerald-600 flex-shrink-0" />
              <span>Product scoring</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="h-3.5 w-3.5 text-emerald-600 flex-shrink-0" />
              <span>Market demand evaluation</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="h-3.5 w-3.5 text-emerald-600 flex-shrink-0" />
              <span>Customer desirability</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="h-3.5 w-3.5 text-emerald-600 flex-shrink-0" />
              <span>Competition evaluation</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="h-3.5 w-3.5 text-emerald-600 flex-shrink-0" />
              <span>Trend evaluation</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="h-3.5 w-3.5 text-emerald-600 flex-shrink-0" />
              <span>Execution feasibility</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="h-3.5 w-3.5 text-emerald-600 flex-shrink-0" />
              <span>Build/Refine/Pivot/Stop verdict</span>
            </div>
            <div className="flex items-center gap-2 sm:col-span-2">
              <Check className="h-3.5 w-3.5 text-emerald-600 flex-shrink-0" />
              <span>Visual analytics dashboard & interactive charts</span>
            </div>
          </div>
        </div>

        {/* V2 — FUTURE ROADMAP */}
        <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50/70 p-6">
          <div className="flex items-center justify-between border-b border-slate-200 pb-4">
            <div className="flex items-center gap-2">
              <Lock className="h-4 w-4 text-slate-400" />
              <h3 className="text-base font-bold text-slate-800">ConsumerIQ V2 — Coming Soon</h3>
            </div>
            <span className="rounded-full bg-violet-50 px-2.5 py-0.5 text-xs font-bold text-violet-700">
              In Development
            </span>
          </div>

          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-600">
            <div className="flex items-center justify-between p-2 rounded-lg bg-white border border-slate-200/70">
              <span>Real-time social media trend</span>
              <span className="text-[10px] font-bold text-violet-600 bg-violet-50 px-1.5 py-0.5 rounded">Soon</span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-lg bg-white border border-slate-200/70">
              <span>Advanced sentiment analysis</span>
              <span className="text-[10px] font-bold text-violet-600 bg-violet-50 px-1.5 py-0.5 rounded">Soon</span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-lg bg-white border border-slate-200/70">
              <span>Sales forecasting model</span>
              <span className="text-[10px] font-bold text-violet-600 bg-violet-50 px-1.5 py-0.5 rounded">Soon</span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-lg bg-white border border-slate-200/70">
              <span>Revenue prediction</span>
              <span className="text-[10px] font-bold text-violet-600 bg-violet-50 px-1.5 py-0.5 rounded">Soon</span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-lg bg-white border border-slate-200/70">
              <span>Startup risk prediction</span>
              <span className="text-[10px] font-bold text-violet-600 bg-violet-50 px-1.5 py-0.5 rounded">Soon</span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-lg bg-white border border-slate-200/70">
              <span>Investor readiness score</span>
              <span className="text-[10px] font-bold text-violet-600 bg-violet-50 px-1.5 py-0.5 rounded">Soon</span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-lg bg-white border border-slate-200/70">
              <span>Personalized strategy guide</span>
              <span className="text-[10px] font-bold text-violet-600 bg-violet-50 px-1.5 py-0.5 rounded">Soon</span>
            </div>
            <div className="flex items-center justify-between p-2 rounded-lg bg-white border border-slate-200/70">
              <span>Live market data API feeds</span>
              <span className="text-[10px] font-bold text-violet-600 bg-violet-50 px-1.5 py-0.5 rounded">Soon</span>
            </div>
          </div>
        </div>
      </div>

      {/* 9. ANALYZE ANOTHER IDEA (Bottom Action) */}
      <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-900 via-violet-950 to-slate-900 p-8 sm:p-10 text-white text-center shadow-xl shadow-violet-950/20">
        <h3 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Want to test another product concept?
        </h3>
        <p className="mt-2 text-sm text-slate-300 max-w-xl mx-auto">
          Clear the workspace and validate your next startup hypothesis with full 6-pillar analysis.
        </p>
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
          <button
            id="btn-bottom-analyze-another"
            onClick={onAnalyzeAnother}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-violet-500/30 transition-all hover:bg-violet-500 active:scale-95"
          >
            <span>Analyze Another Idea →</span>
          </button>
        </div>
      </div>
    </div>
  );
};
