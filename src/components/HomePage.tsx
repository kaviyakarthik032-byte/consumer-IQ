import React from 'react';
import { 
  ArrowRight, 
  Sparkles, 
  TrendingUp, 
  Users, 
  ShieldCheck, 
  BarChart3, 
  Target, 
  Zap, 
  CheckCircle2, 
  Layers, 
  Cpu, 
  Compass,
  DollarSign,
  AlertCircle
} from 'lucide-react';
import { SAMPLE_IDEAS } from '../data/sampleIdeas';
import { SampleIdea } from '../types';

interface HomePageProps {
  onStartNewIdea: () => void;
  onSelectSample: (sample: SampleIdea) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onStartNewIdea, onSelectSample }) => {
  const scrollToSamples = () => {
    const el = document.getElementById('sample-ideas');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="flex flex-col gap-16 pb-20 pt-8 sm:gap-24 sm:pt-12">
      {/* Hero Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-200/80 bg-violet-50/80 px-3.5 py-1.5 text-xs font-bold text-violet-700 shadow-xs backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5 text-violet-600" />
            <span>AI-Powered Demand Validation Engine</span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Validate Your Idea{' '}
            <span className="bg-gradient-to-r from-violet-600 to-blue-600 bg-clip-text text-transparent">
              Before You Build It.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-6 text-lg leading-relaxed text-slate-600 sm:text-xl">
            ConsumerIQ analyzes your product idea across market demand, customer desirability,
            competition, trends, and execution feasibility to help you make better business
            decisions.
          </p>

          {/* CTA Buttons */}
          <div className="mt-9 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <button
              id="btn-hero-analyze-new"
              onClick={onStartNewIdea}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-violet-600 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-violet-200 transition-all hover:bg-violet-700 hover:shadow-violet-300 active:scale-[0.98] sm:w-auto"
            >
              <span>Analyze New Idea →</span>
            </button>
            <button
              id="btn-hero-try-sample"
              onClick={scrollToSamples}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-base font-semibold text-slate-700 shadow-sm transition-all hover:border-slate-300 hover:bg-slate-50 active:scale-[0.98] sm:w-auto"
            >
              <span>Try Sample Idea</span>
              <Sparkles className="h-4 w-4 text-violet-600" />
            </button>
          </div>

          {/* Trust Highlights */}
          <div className="mt-12 grid grid-cols-2 gap-4 border-t border-slate-200/80 pt-8 sm:grid-cols-4">
            <div className="text-center">
              <p className="text-2xl font-black text-slate-900">6-Pillar</p>
              <p className="text-xs font-semibold text-slate-500">Validation Matrix</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-black text-violet-600">3-5 Sec</p>
              <p className="text-xs font-semibold text-slate-500">Instant AI Analysis</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-black text-blue-600">4-Tier</p>
              <p className="text-xs font-semibold text-slate-500">Action Recommendation</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-black text-emerald-600">100%</p>
              <p className="text-xs font-semibold text-slate-500">Founders Oriented</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SAMPLE IDEAS SECTION */}
      <section id="sample-ideas" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 scroll-mt-20">
        <div className="mb-8 flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-md bg-violet-50 px-2.5 py-1 text-xs font-bold text-violet-700">
              <Zap className="h-3.5 w-3.5 text-violet-600" />
              <span>Interactive Benchmarks</span>
            </div>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Explore Sample Startup Ideas
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Click any verified sample to autofill the analyzer with real-world market metrics.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {SAMPLE_IDEAS.map((sample, idx) => {
            const badgeTheme =
              idx === 0
                ? 'text-violet-600 bg-violet-50 border-violet-100'
                : idx === 1
                ? 'text-blue-600 bg-blue-50 border-blue-100'
                : 'text-emerald-600 bg-emerald-50 border-emerald-100';

            return (
              <div
                key={sample.id}
                id={`card-sample-${sample.id}`}
                className="group relative flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-violet-300 hover:shadow-md cursor-pointer"
                onClick={() => onSelectSample(sample)}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className={`rounded-lg border px-2.5 py-1 text-xs font-bold uppercase tracking-wider ${badgeTheme}`}>
                      {sample.category}
                    </span>
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                      {sample.badge}
                    </span>
                  </div>

                  <h3 className="mt-4 text-xl font-bold text-slate-900 group-hover:text-violet-600 transition-colors">
                    {sample.name}
                  </h3>

                  <p className="mt-2 text-sm text-slate-600 line-clamp-3 leading-relaxed">
                    {sample.description}
                  </p>

                  <div className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-600">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-slate-500">Expected Price:</span>
                      <span className="font-bold text-slate-900">{sample.price}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-slate-500">Target Audience:</span>
                      <span className="font-semibold text-slate-800">{sample.target_audience}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-2">
                  <button
                    id={`btn-analyze-sample-${sample.id}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectSample(sample);
                    }}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-violet-600 group-hover:shadow-sm"
                  >
                    <span>Analyze Sample</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section id="how-it-works" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 scroll-mt-20">
        <div className="rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm sm:p-12">
          <div className="mx-auto max-w-2xl text-center">
            <span className="rounded-md bg-violet-50 px-2.5 py-1 text-xs font-bold text-violet-700">
              Core Workflow
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
              How ConsumerIQ Validates
            </h2>
            <p className="mt-2 text-base text-slate-600">
              From raw concept to quantitative market verdict in four streamlined steps.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <div className="relative rounded-2xl border border-slate-100 bg-slate-50/60 p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600 text-sm font-bold text-white shadow-md shadow-violet-200">
                1
              </div>
              <h3 className="mt-4 text-base font-bold text-slate-900">Product Blueprint</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Specify your concept, category, pricing hypothesis, target niche, and core value prop.
              </p>
            </div>

            <div className="relative rounded-2xl border border-slate-100 bg-slate-50/60 p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-sm font-bold text-white shadow-md shadow-blue-200">
                2
              </div>
              <h3 className="mt-4 text-base font-bold text-slate-900">Multi-Factor AI Engine</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Processes demand signals, customer search trends, competitors, and supply hurdles.
              </p>
            </div>

            <div className="relative rounded-2xl border border-slate-100 bg-slate-50/60 p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600 text-sm font-bold text-white shadow-md shadow-violet-200">
                3
              </div>
              <h3 className="mt-4 text-base font-bold text-slate-900">Visual Analytics</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Inspect 12-month demand trajectories, sentiment distribution, radar viability, and benchmark graphs.
              </p>
            </div>

            <div className="relative rounded-2xl border border-slate-100 bg-slate-50/60 p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-sm font-bold text-white shadow-md shadow-emerald-200">
                4
              </div>
              <h3 className="mt-4 text-base font-bold text-slate-900">Definitive Verdict</h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                Receive an authoritative BUILD / REFINE / PIVOT / STOP recommendation with tactical next steps.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION (6 Core Validation Pillars) */}
      <section id="features" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 scroll-mt-20">
        <div className="mx-auto max-w-2xl text-center">
          <span className="rounded-md bg-violet-50 px-2.5 py-1 text-xs font-bold text-violet-700">
            System Architecture
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            6 Core Validation Pillars
          </h2>
          <p className="mt-2 text-base text-slate-600">
            Every product idea undergoes mathematical analysis across six distinct commercial dimensions.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:border-violet-300 hover:shadow-md transition-all">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 shadow-xs">
              <TrendingUp className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-lg font-bold text-slate-900">Market Demand</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Evaluates organic search volume, category growth curves, and consumer willingness-to-pay velocity.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:border-violet-300 hover:shadow-md transition-all">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-50 text-purple-600 shadow-xs">
              <Users className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-lg font-bold text-slate-900">Customer Desirability</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Measures emotional resonance, workflow pain urgency, and feature appeal within target demographics.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:border-violet-300 hover:shadow-md transition-all">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-600 shadow-xs">
              <BarChart3 className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-lg font-bold text-slate-900">Competitive Position</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Maps incumbent density, feature parity gaps, and identifies defensible moat opportunities.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:border-violet-300 hover:shadow-md transition-all">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 shadow-xs">
              <DollarSign className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-lg font-bold text-slate-900">Market Viability</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Audits margin headroom, pricing feasibility, and customer acquisition cost sustainable ratios.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:border-violet-300 hover:shadow-md transition-all">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-600 shadow-xs">
              <Compass className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-lg font-bold text-slate-900">Market Trends</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Scans macro shifts, regulatory updates, and consumer lifestyle patterns to forecast long-term tailwinds.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:border-violet-300 hover:shadow-md transition-all">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-600 shadow-xs">
              <Cpu className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-lg font-bold text-slate-900">Execution Feasibility</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Calculates MVP engineering timeline, supply chain dependencies, and capital required to launch.
            </p>
          </div>
        </div>
      </section>

      {/* Bottom CTA Card */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-violet-950 to-slate-900 p-8 sm:p-12 text-white shadow-xl shadow-violet-950/20">
          <div className="relative z-10 max-w-2xl">
            <span className="rounded-md bg-violet-500/20 px-2.5 py-1 text-xs font-bold text-violet-300 ring-1 ring-inset ring-violet-500/30">
              Fast Validation
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              Ready to test your startup hypothesis?
            </h2>
            <p className="mt-3 text-slate-300 text-base leading-relaxed">
              Don't spend months building a product nobody wants. Run your concept through ConsumerIQ now.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <button
                id="btn-footer-cta-analyze"
                onClick={onStartNewIdea}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-violet-500/30 transition-all hover:bg-violet-500 active:scale-[0.98]"
              >
                <span>Analyze New Idea →</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
