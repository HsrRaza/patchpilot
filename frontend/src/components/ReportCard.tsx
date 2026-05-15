import React from 'react';
import { FileText, CheckCircle2, AlertTriangle, ShieldCheck, Zap } from 'lucide-react';
import type { Report } from '../types/refactor';

interface ReportCardProps {
  report: Report;
}

export const ReportCard: React.FC<ReportCardProps> = ({ report }) => {
  return (
    <div className="card">
      <div className="p-4 border-b border-dark-border flex items-center gap-3 bg-slate-900/50">
        <div className="p-2 bg-blue-500/10 text-blue-400 rounded-lg">
          <FileText size={24} />
        </div>
        <div>
          <h3 className="text-lg font-bold text-slate-200">{report.prTitle}</h3>
          <p className="text-sm text-slate-400">AI-Generated Pull Request Style Report</p>
        </div>
      </div>
      
      <div className="p-6 space-y-8">
        <section>
          <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3 flex items-center gap-2">
            <ShieldCheck size={14} className="text-blue-500" /> Summary
          </h4>
          <p className="text-slate-300 leading-relaxed">{report.summary}</p>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <section>
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
              <Zap size={14} className="text-yellow-500" /> Key Changes
            </h4>
            <ul className="space-y-3">
              {report.changes.map((change, i) => (
                <li key={i} className="flex gap-3 text-sm text-slate-400">
                  <span className="text-blue-500 font-bold">•</span> {change}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
              <CheckCircle2 size={14} className="text-green-500" /> Benefits
            </h4>
            <ul className="space-y-3">
              {report.benefits.map((benefit, i) => (
                <li key={i} className="flex gap-3 text-sm text-slate-400">
                  <span className="text-green-500 font-bold">•</span> {benefit}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section>
          <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
            <AlertTriangle size={14} className="text-red-500" /> Risks & Considerations
          </h4>
          <ul className="space-y-3">
            {report.risks.map((risk, i) => (
              <li key={i} className="flex gap-3 text-sm text-slate-400">
                <span className="text-red-500 font-bold">•</span> {risk}
              </li>
            ))}
          </ul>
        </section>

        <div className="p-4 bg-slate-900 rounded-xl border border-slate-800">
          <h4 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Reviewer Note</h4>
          <p className="text-sm text-slate-400 italic">"{report.reviewerNote}"</p>
        </div>
      </div>
    </div>
  );
};
