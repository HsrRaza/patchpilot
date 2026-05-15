import React from 'react';
import { History, Calendar, Code, ChevronRight, Hash } from 'lucide-react';
import type { RefactorJob } from '../types/refactor';
import { motion } from 'framer-motion';

interface HistoryPanelProps {
  history: RefactorJob[];
  onSelect: (job: RefactorJob) => void;
  activeId?: string;
}

export const HistoryPanel: React.FC<HistoryPanelProps> = ({ history, onSelect, activeId }) => {
  return (
    <div className="glass-card flex flex-col h-full premium-scrollbar">
      <div className="p-5 border-b border-white/5 flex items-center justify-between bg-slate-900/20 backdrop-blur-sm sticky top-0 z-10 rounded-t-2xl">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 bg-slate-800 rounded-lg">
            <History size={18} className="text-slate-400" />
          </div>
          <h3 className="font-bold text-slate-200 tracking-tight">Recent Jobs</h3>
        </div>
        <span className="text-[10px] font-black text-slate-600 bg-slate-800/50 px-2 py-0.5 rounded-full uppercase tracking-tighter">
          {history.length} Saved
        </span>
      </div>
      
      <div className="flex-1 overflow-y-auto premium-scrollbar">
        {history.length === 0 ? (
          <div className="p-10 text-center flex flex-col items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-slate-900/50 flex items-center justify-center text-slate-700 border border-white/5">
              <History size={28} />
            </div>
            <div className="space-y-1">
              <p className="text-sm font-bold text-slate-400">Archive Empty</p>
              <p className="text-xs text-slate-600 leading-relaxed max-w-[140px]">Past refactors will appear here for quick access.</p>
            </div>
          </div>
        ) : (
          <div className="p-2 space-y-1">
            {history.map((job, idx) => (
              <motion.button
                key={job.jobId}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
                onClick={() => onSelect(job)}
                className={`w-full p-4 text-left rounded-xl transition-all duration-300 flex flex-col gap-2.5 group relative overflow-hidden ${
                  activeId === job.jobId 
                    ? 'bg-blue-600/10 border border-blue-500/20' 
                    : 'hover:bg-slate-800/40 border border-transparent'
                }`}
              >
                {activeId === job.jobId && (
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500"></div>
                )}
                
                <div className="flex justify-between items-start gap-3">
                  <div className="space-y-1">
                    <span className="text-[9px] text-blue-500 font-black uppercase tracking-tighter flex items-center gap-1">
                       <Hash size={8} /> {job.jobId.substring(0, 8)}
                    </span>
                    <h4 className="font-bold text-slate-200 text-sm line-clamp-1 group-hover:text-blue-400 transition-colors">
                      {job.title}
                    </h4>
                  </div>
                  <ChevronRight size={14} className={`mt-1 transition-transform group-hover:translate-x-1 ${activeId === job.jobId ? 'text-blue-500' : 'text-slate-700'}`} />
                </div>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                  <div className="flex items-center gap-1.5">
                    <div className="w-3.5 h-3.5 rounded-md bg-slate-800 flex items-center justify-center">
                      <Code size={10} className="text-slate-500" />
                    </div>
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter">{job.language}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-3.5 h-3.5 rounded-md bg-slate-800 flex items-center justify-center">
                      <Calendar size={10} className="text-slate-500" />
                    </div>
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter">
                      {new Date(job.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                    </span>
                  </div>
                </div>

                <div className="h-1 bg-slate-900 rounded-full overflow-hidden mt-1">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${job.qualityAfter}%` }}
                    className={`h-full ${activeId === job.jobId ? 'bg-blue-500' : 'bg-slate-700 opacity-50'}`}
                  />
                </div>
              </motion.button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
