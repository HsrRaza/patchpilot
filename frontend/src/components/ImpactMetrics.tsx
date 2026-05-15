import React from 'react';
import { motion } from 'framer-motion';
import { 
  Zap, 
  ShieldCheck, 
  Clock, 
  Coins, 
  TrendingUp, 
  FileCheck, 
  Search,
  Eye
} from 'lucide-react';
import type { ImpactMetrics as ImpactMetricsType } from '../types/refactor';

interface ImpactMetricsProps {
  metrics: ImpactMetricsType;
}

export const ImpactMetrics: React.FC<ImpactMetricsProps> = ({ metrics }) => {
  const cards = [
    { 
      label: 'Issues Detected', 
      value: metrics.issuesDetected, 
      icon: <Search className="text-red-500" />,
      suffix: ''
    },
    { 
      label: 'Patches Generated', 
      value: metrics.patchesGenerated, 
      icon: <Zap className="text-yellow-500" />,
      suffix: ''
    },
    { 
      label: 'Tests Created', 
      value: metrics.testsCreated, 
      icon: <ShieldCheck className="text-green-500" />,
      suffix: ''
    },
    { 
      label: 'Quality Improvement', 
      value: metrics.qualityImprovement, 
      icon: <TrendingUp className="text-blue-500" />,
      suffix: '%'
    },
    { 
      label: 'Estimated Time Saved', 
      value: metrics.estimatedTimeSavedHours, 
      icon: <Clock className="text-purple-500" />,
      suffix: ' hrs'
    },
    { 
      label: 'Estimated Cost Saved', 
      value: metrics.estimatedCostSaved.toLocaleString(), 
      icon: <Coins className="text-emerald-500" />,
      suffix: ' (₹)'
    },
    { 
      label: 'Patch Confidence', 
      value: metrics.patchConfidence, 
      icon: <FileCheck className="text-cyan-500" />,
      suffix: '%'
    },
    { 
      label: 'Review Effort Reduced', 
      value: metrics.reviewEffortReduced, 
      icon: <Eye className="text-indigo-500" />,
      suffix: '%'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 px-2">
        <h3 className="text-xl font-bold text-slate-800 dark:text-white">Engineering Impact Metrics</h3>
        <div className="px-2 py-0.5 bg-blue-500/10 text-blue-500 text-[10px] font-bold uppercase rounded border border-blue-500/20">
          AI Estimates
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            className="glass-card p-4 border border-slate-200 dark:border-white/10 bg-white dark:bg-slate-900/50"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg">
                {card.icon}
              </div>
              <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                {card.label}
              </span>
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-black text-slate-900 dark:text-white">
                {card.value}
              </span>
              <span className="text-xs font-bold text-slate-500 dark:text-slate-500">
                {card.suffix}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
      <p className="text-[11px] text-slate-400 dark:text-slate-500 italic px-2">
        * These are demo engineering estimates calculated from code quality improvement and detected issues.
      </p>
    </div>
  );
};
