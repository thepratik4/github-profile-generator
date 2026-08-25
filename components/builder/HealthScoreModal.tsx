'use client';

import React from 'react';
import { X, CheckCircle2, AlertTriangle, ArrowUpRight, Award, Sparkles } from 'lucide-react';
import { ProfileHealthReport } from '@/types/profile';
import { Badge } from '@/components/ui/Badge';

interface HealthScoreModalProps {
  isOpen: boolean;
  onClose: () => void;
  report: ProfileHealthReport;
}

export function HealthScoreModal({ isOpen, onClose, report }: HealthScoreModalProps) {
  if (!isOpen) return null;

  const getScoreColor = (score: number) => {
    if (score >= 85) return 'text-emerald-400 border-emerald-500/50 bg-emerald-950/30';
    if (score >= 65) return 'text-blue-400 border-blue-500/50 bg-blue-950/30';
    return 'text-amber-400 border-amber-500/50 bg-amber-950/30';
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-2xl max-h-[85vh] flex flex-col rounded-2xl bg-zinc-950 border border-zinc-800 shadow-2xl overflow-hidden text-zinc-100">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800 bg-zinc-900/80">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">GitHub Profile Health & Quality Score</h3>
              <p className="text-xs text-zinc-400">Algorithmic analysis of narrative strength and discoverability</p>
            </div>
          </div>
          <button
            id="btn-close-health-modal"
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-zinc-800 text-zinc-400 hover:text-zinc-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Overall Score Badge */}
          <div className="flex flex-col sm:flex-row items-center gap-6 p-5 rounded-xl border border-zinc-800 bg-zinc-900/50">
            <div
              className={`w-24 h-24 rounded-full border-4 flex flex-col items-center justify-center shrink-0 shadow-lg ${getScoreColor(
                report.overallScore
              )}`}
            >
              <span className="text-3xl font-extrabold">{report.overallScore}</span>
              <span className="text-[10px] uppercase font-bold tracking-wider opacity-80">/ 100</span>
            </div>
            <div className="space-y-1.5 text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start gap-2">
                <h4 className="font-bold text-white text-base">
                  {report.overallScore >= 85
                    ? 'Excellent Profile Quality'
                    : report.overallScore >= 70
                    ? 'Solid Foundation & Impact'
                    : 'Good Start with Room for Polish'}
                </h4>
                <Badge variant={report.overallScore >= 80 ? 'success' : 'accent'}>
                  {report.overallScore >= 80 ? 'Top 10% Tier' : 'High Potential'}
                </Badge>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Your profile balances clear technical competencies with real GitHub repositories and contact channels.
              </p>
            </div>
          </div>

          {/* Metric Breakdown */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400">Detailed Metric Breakdown</h4>
            <div className="grid gap-2.5">
              {report.metrics.map((metric) => (
                <div
                  key={metric.id}
                  className="p-3.5 rounded-xl bg-zinc-900/40 border border-zinc-800/80 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {metric.score >= 75 ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      ) : (
                        <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
                      )}
                      <span className="text-xs font-semibold text-zinc-200">{metric.title}</span>
                    </div>
                    <span className="text-xs font-bold font-mono text-zinc-300">{metric.score}%</span>
                  </div>

                  {/* Score Bar */}
                  <div className="w-full h-1.5 rounded-full bg-zinc-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        metric.score >= 80 ? 'bg-emerald-500' : metric.score >= 60 ? 'bg-blue-500' : 'bg-amber-500'
                      }`}
                      style={{ width: `${metric.score}%` }}
                    />
                  </div>

                  <p className="text-[11px] text-zinc-400">{metric.recommendation}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Key Strengths & Recommendations */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-800/40 space-y-2">
              <span className="font-bold text-emerald-400 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                Key Profile Strengths
              </span>
              <ul className="list-disc pl-4 space-y-1 text-zinc-300 text-[11px]">
                {report.strengths.map((s, idx) => (
                  <li key={idx}>{s}</li>
                ))}
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-blue-950/20 border border-blue-800/40 space-y-2">
              <span className="font-bold text-blue-400 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" />
                Actionable Recommendations
              </span>
              <ul className="list-disc pl-4 space-y-1 text-zinc-300 text-[11px]">
                {report.improvements.map((imp, idx) => (
                  <li key={idx}>{imp}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end px-6 py-3 border-t border-zinc-800 bg-zinc-900/60">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs shadow-md transition-colors"
          >
            Got It
          </button>
        </div>
      </div>
    </div>
  );
}
