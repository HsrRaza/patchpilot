import React from 'react';
import { AlertTriangle } from 'lucide-react';
import type { Issue } from '../types/refactor';

interface IssuesPanelProps {
  issues: Issue[];
}

export const IssuesPanel: React.FC<IssuesPanelProps> = ({ issues }) => {
  if (issues.length === 0) return null;

  return (
    <div className="card p-6">
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-red-400">
        <AlertTriangle size={20} />
        Detected Code Smells ({issues.length})
      </h3>
      <div className="flex flex-col gap-3 max-h-[400px] overflow-y-auto pr-2">
        {issues.map((issue, index) => (
          <div key={index} className="bg-slate-900/50 border border-slate-800 rounded-lg p-4 hover:border-slate-700 transition-all">
            <div className="flex justify-between items-start mb-2">
              <span className={`text-xs font-bold uppercase px-2 py-0.5 rounded ${
                issue.severity === 'high' ? 'bg-red-500/20 text-red-400' :
                issue.severity === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                'bg-blue-500/20 text-blue-400'
              }`}>
                {issue.severity} priority
              </span>
              <span className="text-xs font-mono text-slate-500">{issue.lineHint}</span>
            </div>
            <h4 className="font-semibold text-slate-200 mb-1">{issue.type}</h4>
            <p className="text-sm text-slate-400 leading-relaxed">{issue.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
