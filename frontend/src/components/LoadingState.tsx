import React from 'react';
import { motion } from 'framer-motion';

export const LoadingState: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-6">
      <div className="relative">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className="w-24 h-24 rounded-full border-4 border-slate-800 border-t-blue-500"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-12 h-12 bg-blue-500/20 rounded-full animate-pulse" />
        </div>
      </div>
      <div className="text-center">
        <h3 className="text-xl font-bold text-slate-200 mb-2">Processing Code</h3>
        <p className="text-slate-400 max-w-xs">
          Our autonomous agents are analyzing, refactoring, and verifying your code. This may take a few seconds.
        </p>
      </div>
    </div>
  );
};
