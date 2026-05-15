import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Target, BarChart3, Gauge } from 'lucide-react';

interface QualityScoreProps {
  before: number;
  after: number;
}

export const QualityScore: React.FC<QualityScoreProps> = ({ before, after }) => {
  const improvement = after - before;
  const isPositive = improvement >= 0;

  return (
    <div className="glass-card p-6 h-full flex flex-col justify-between glow-blue">
      <div>
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
            <BarChart3 size={16} className="text-blue-500" />
            Reliability Metrics
          </h3>
          <div className="p-1.5 bg-slate-900 rounded-lg border border-white/5">
             <Gauge size={14} className="text-slate-500" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-10">
          <div className="flex flex-col gap-3">
            <div className="flex flex-col">
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1">Baseline</span>
              <div className="flex items-baseline gap-1.5">
                <span className="text-5xl font-black text-slate-400 tabular-nums">{before}</span>
                <span className="text-xs text-slate-600 font-bold">/100</span>
              </div>
            </div>
            <div className="h-1.5 bg-slate-900 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${before}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="h-full bg-slate-600 shadow-[0_0_10px_rgba(71,85,105,0.3)]"
              />
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex flex-col">
              <span className="text-[10px] text-blue-500 font-bold uppercase tracking-widest mb-1">Refactored</span>
              <div className="flex items-baseline gap-1.5">
                <span className="text-5xl font-black text-blue-500 tabular-nums">{after}</span>
                <span className="text-xs text-blue-900 font-bold">/100</span>
              </div>
            </div>
            <div className="h-1.5 bg-blue-950 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${after}%` }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="h-full bg-gradient-to-r from-blue-600 to-indigo-500 shadow-[0_0_15px_rgba(59,130,246,0.4)]"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-10 grid grid-cols-2 gap-4">
        <div className="flex items-center gap-3 p-4 bg-slate-900/40 rounded-2xl border border-white/5">
          <div className={`p-2.5 rounded-xl ${isPositive ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>
            {isPositive ? <TrendingUp size={20} /> : <TrendingDown size={20} />}
          </div>
          <div>
            <p className="text-[9px] text-slate-500 font-bold uppercase tracking-tighter">Net Gain</p>
            <p className={`text-xl font-black ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
              {isPositive ? '+' : ''}{improvement.toFixed(1)}%
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 p-4 bg-slate-900/40 rounded-2xl border border-white/5">
          <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400">
            <Target size={20} />
          </div>
          <div>
            <p className="text-[9px] text-slate-500 font-bold uppercase tracking-tighter">Verdict</p>
            <p className="text-lg font-black text-slate-200">
              {after > 85 ? 'ELITE' : after > 70 ? 'STABLE' : 'LEGACY'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
