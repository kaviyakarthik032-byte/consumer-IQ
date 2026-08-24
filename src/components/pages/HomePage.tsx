import React from 'react';
import { motion } from 'motion/react';
import { Plus, ArrowRight, ChevronRight } from 'lucide-react';
import { UserAccount, AnalysisResult } from '../../types';

interface HomePageProps {
  user: UserAccount | null;
  recentReports: AnalysisResult[];
  onAnalyzeNewIdea: () => void;
  onViewReport: (report: AnalysisResult) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  user,
  recentReports,
  onAnalyzeNewIdea,
  onViewReport
}) => {
  const getBadgeStyle = (rec: string) => {
    switch (rec) {
      case 'BUILD':
        return 'bg-emerald-50 text-emerald-700 border-emerald-200';
      case 'REFINE':
        return 'bg-amber-50 text-amber-700 border-amber-200';
      case 'PIVOT':
        return 'bg-orange-50 text-orange-700 border-orange-200';
      case 'STOP':
        return 'bg-rose-50 text-rose-700 border-rose-200';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-200';
    }
  };

  const formatTimestamp = (timestamp?: string) => {
    if (!timestamp) return 'Recently';
    try {
      const date = new Date(timestamp);
      const now = new Date();
      const diffHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
      if (diffHours < 1) return 'Just now';
      if (diffHours < 24) return `${diffHours} hours ago`;
      if (diffHours < 48) return 'Yesterday';
      const days = Math.floor(diffHours / 24);
      return `${days} days ago`;
    } catch {
      return 'Recently';
    }
  };

  return (
    <div
      id="home-workspace-container"
      className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-12"
    >
      {/* Clean Hero Workspace Section */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="text-center max-w-2xl mx-auto pt-4"
      >
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-slate-900 mb-4">
          Ready to validate an idea{user?.name ? `, ${user.name}` : ''}?
        </h1>

        <p className="text-base sm:text-lg text-slate-600 font-medium mb-8 leading-relaxed">
          Describe what you&apos;re building and ConsumerIQ will evaluate its market potential.
        </p>

        {/* ONE Large Primary Button */}
        <div>
          <button
            id="home-primary-analyze-btn"
            onClick={onAnalyzeNewIdea}
            className="group inline-flex items-center justify-center gap-3 px-8 py-4.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 active:scale-98 text-white font-bold text-base sm:text-lg shadow-lg shadow-indigo-600/20 hover:shadow-indigo-600/30 transition-all duration-200 cursor-pointer"
          >
            <Plus className="w-5 h-5" />
            <span>+ Analyze New Idea</span>
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </motion.div>

      {/* Recent Validations Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.15 }}
        className="space-y-4 pt-4"
      >
        <div className="flex items-center justify-between px-1">
          <h2 className="text-lg sm:text-xl font-bold tracking-tight text-slate-900">
            Recent Validations
          </h2>
          <span className="text-xs font-semibold text-slate-500">
            {recentReports.length} {recentReports.length === 1 ? 'project' : 'projects'}
          </span>
        </div>

        {recentReports.length > 0 ? (
          <div className="space-y-2.5">
            {recentReports.map((report, index) => {
              const name = report.product?.product_name || 'Untitled Idea';
              const rec = report.recommendation || 'REFINE';
              const score = report.overallScore || 75;
              const time = formatTimestamp(report.timestamp);

              return (
                <motion.div
                  key={report.id || `report-${index}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.05 * index }}
                  onClick={() => onViewReport(report)}
                  className="group flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 p-4 sm:p-5 rounded-2xl bg-white/90 hover:bg-white border border-slate-200/80 hover:border-indigo-300 shadow-xs hover:shadow-md transition-all duration-200 cursor-pointer"
                >
                  {/* Left: Project Name */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors truncate">
                      {name}
                    </h3>
                    <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">
                      {report.product?.target_audience || report.product?.category || 'Consumer Product'}
                    </p>
                  </div>

                  {/* Right: Metrics & Badges */}
                  <div className="flex items-center gap-3 sm:gap-4 self-start sm:self-center shrink-0">
                    <span
                      className={`px-3 py-1 rounded-xl text-xs font-extrabold border ${getBadgeStyle(
                        rec
                      )}`}
                    >
                      {rec}
                    </span>

                    <div className="text-right">
                      <div className="text-sm sm:text-base font-extrabold text-slate-900">
                        {score}
                        <span className="text-xs text-slate-400 font-medium">/100</span>
                      </div>
                    </div>

                    <div className="text-xs text-slate-500 font-medium min-w-[70px] text-right hidden sm:block">
                      {time}
                    </div>

                    <div className="w-8 h-8 rounded-xl bg-slate-50 group-hover:bg-indigo-50 text-slate-400 group-hover:text-indigo-600 flex items-center justify-center transition-colors">
                      <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12 px-4 rounded-3xl bg-white/60 border border-dashed border-slate-300">
            <p className="text-sm font-medium text-slate-600 mb-4">
              No validation projects yet.
            </p>
            <button
              onClick={onAnalyzeNewIdea}
              className="inline-flex items-center gap-2 text-sm font-bold text-indigo-600 hover:text-indigo-700"
            >
              <span>Start your first validation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
};
