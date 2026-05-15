import React from 'react';
import ReactDiffViewer from 'react-diff-viewer-continued';
import { Code2 } from 'lucide-react';

interface DiffViewerProps {
  oldCode: string;
  newCode: string;
}

export const DiffViewer: React.FC<DiffViewerProps> = ({ oldCode, newCode }) => {
  return (
    <div className="card">
      <div className="p-4 border-b border-dark-border flex justify-between items-center bg-slate-900/50">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <Code2 size={20} className="text-blue-500" />
          Patch Comparison (Original vs. Refactored)
        </h3>
        <div className="flex gap-4 text-xs font-medium">
          <span className="flex items-center gap-1.5 text-red-400">
            <span className="w-2 h-2 bg-red-400 rounded-full"></span> Original
          </span>
          <span className="flex items-center gap-1.5 text-green-400">
            <span className="w-2 h-2 bg-green-400 rounded-full"></span> Refactored
          </span>
        </div>
      </div>
      <div className="bg-slate-950 max-h-[600px] overflow-auto text-xs">
        <ReactDiffViewer
          oldValue={oldCode}
          newValue={newCode}
          splitView={true}
          useDarkTheme={true}
          styles={{
            variables: {
              dark: {
                diffViewerBackground: 'transparent',
                gutterBackground: '#0f172a',
                gutterColor: '#475569',
                addedBackground: 'rgba(34, 197, 94, 0.1)',
                addedGutterBackground: 'rgba(34, 197, 94, 0.2)',
                removedBackground: 'rgba(239, 68, 68, 0.1)',
                removedGutterBackground: 'rgba(239, 68, 68, 0.2)',
                wordAddedBackground: 'rgba(34, 197, 94, 0.3)',
                wordRemovedBackground: 'rgba(239, 68, 68, 0.3)',
              }
            },
            code: {
              fontFamily: 'JetBrains Mono, Menlo, Monaco, Consolas, Courier New, monospace',
              fontSize: '13px',
              lineHeight: '1.6'
            }
          }}
        />
      </div>
    </div>
  );
};
