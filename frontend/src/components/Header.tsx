import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Terminal } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="glass-header py-4 px-6 mb-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-3"
        >
          <div className="p-2.5 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl shadow-lg shadow-blue-500/30">
            <Terminal size={24} className="text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              <span className="gradient-text">PatchPilot</span>
            </h1>
            <p className="text-slate-500 text-xs font-medium uppercase tracking-widest flex items-center gap-1.5 mt-0.5">
              <Sparkles size={10} className="text-blue-400" /> AI Refactoring Engine
            </p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-4"
        >
          <div className="hidden sm:flex flex-col items-end mr-2">
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter">API Status</span>
            <span className="text-xs text-slate-300 font-medium">Production v1.0.4</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-slate-900/50 border border-white/10 rounded-full">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]"></div>
            <span className="text-sm font-semibold text-slate-200">System Live</span>
          </div>
          <div className="px-3 py-1 bg-blue-500/10 text-blue-400 border border-blue-500/20 rounded-lg text-xs font-bold uppercase tracking-tight">
            MVP Demo
          </div>
        </motion.div>
      </div>
    </header>
  );
};
