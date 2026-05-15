import React from 'react';
import { Lightbulb, CheckCircle } from 'lucide-react';

interface SuggestionsPanelProps {
  suggestions: string[];
}

export const SuggestionsPanel: React.FC<SuggestionsPanelProps> = ({ suggestions }) => {
  return (
    <div className="card p-6">
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2 text-yellow-400">
        <Lightbulb size={20} />
        AI Refactoring Suggestions
      </h3>
      <ul className="space-y-3">
        {suggestions.map((suggestion, index) => (
          <li key={index} className="flex gap-3 text-slate-300 group">
            <CheckCircle size={18} className="text-slate-600 mt-1 shrink-0 group-hover:text-blue-500 transition-colors" />
            <span className="text-sm leading-relaxed">{suggestion}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};
