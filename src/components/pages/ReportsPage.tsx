import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Filter, PlusCircle, ArrowRight, FolderOpen, Calendar, CheckCircle2, ChevronRight, BarChart2 } from 'lucide-react';
import { AnalysisResult } from '../../types';

interface ReportsPageProps {
  reports: AnalysisResult[];
  onSelectReport: (report: AnalysisResult) => void;
  onAnalyzeNew: () => void;
}

export const ReportsPage: React.FC<ReportsPageProps> = ({ reports, onSelectReport, onAnalyzeNew }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRec, setFilterRec] = useState<string>('ALL');

  const filteredReports = reports.filter((r) => {
    const matchesSearch =
      r.product.product_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (r.product.description && r.product.description.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (r.product.category && r.product.category.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesFilter = filterRec === 'ALL' || r.recommendation === filterRec;

    return matchesSearch && matchesFilter;
  });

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

  return (
    <div id="reports-page-container" className="max-w-6xl mx-auto px-4 py-8 space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">Validation Reports</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Access, export, and review your historic AI market demand evaluations.
          </p>
        </div>

        <button
          id="reports-analyze-new-btn"
          onClick={onAnalyzeNew}
          className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs sm:text-sm shadow-xs transition-colors cursor-pointer"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Analyze New Idea</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-4 shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            id="reports-search-input"
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search reports by name, category..."
            className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
          />
        </div>

        <div className="flex items-center gap-1.5 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
          {['ALL', 'BUILD', 'REFINE', 'PIVOT', 'STOP'].map((tag) => (
            <button
              key={tag}
              onClick={() => setFilterRec(tag)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                filterRec === tag
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Reports Grid / Empty State */}
      {filteredReports.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredReports.map((report, idx) => (
            <motion.div
              key={report.id || idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              onClick={() => onSelectReport(report)}
              className="bg-white rounded-2xl border border-slate-200 hover:border-indigo-300 hover:shadow-md transition-all p-5 flex flex-col justify-between cursor-pointer group"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                    {report.product.category || 'Startup Idea'}
                  </span>
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${getBadgeStyle(report.recommendation)}`}>
                    {report.recommendation}
                  </span>
                </div>

                <h3 className="font-bold text-base text-slate-900 group-hover:text-indigo-600 transition-colors mb-1.5">
                  {report.product.product_name}
                </h3>
                <p className="text-xs text-slate-600 line-clamp-2 mb-4 leading-relaxed">
                  {report.product.description || report.explanation}
                </p>
              </div>

              <div>
                <div className="grid grid-cols-3 gap-2 py-2.5 px-3 bg-slate-50 rounded-xl mb-3 text-[11px]">
                  <div>
                    <div className="text-slate-400">Demand</div>
                    <div className="font-bold text-slate-800">{report.metrics?.marketDemand?.score ?? 80}/100</div>
                  </div>
                  <div>
                    <div className="text-slate-400">Competition</div>
                    <div className="font-bold text-slate-800">{report.metrics?.competitivePosition?.score ?? 75}/100</div>
                  </div>
                  <div>
                    <div className="text-slate-400">Score</div>
                    <div className="font-bold text-indigo-600">{report.overallScore}/100</div>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    <span>{report.timestamp ? new Date(report.timestamp).toLocaleDateString() : 'Recent'}</span>
                  </div>
                  <div className="flex items-center font-semibold text-indigo-600 group-hover:translate-x-0.5 transition-transform">
                    <span>View Report</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-dashed border-slate-300 p-12 text-center">
          <FolderOpen className="w-10 h-10 text-slate-400 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-900 mb-1">No validation reports found</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto mb-6">
            {searchTerm || filterRec !== 'ALL'
              ? 'Try clearing your search filters to find matching validation reports.'
              : 'You have not run any idea validations yet. Start your first validation in under 60 seconds.'}
          </p>
          <button
            onClick={onAnalyzeNew}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-xs shadow-xs transition-colors cursor-pointer"
          >
            <PlusCircle className="w-4 h-4" />
            <span>Validate an Idea Now</span>
          </button>
        </div>
      )}
    </div>
  );
};
