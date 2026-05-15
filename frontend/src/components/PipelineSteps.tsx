import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Circle, Loader2, AlertCircle, Activity } from 'lucide-react';

export type StepStatus = 'pending' | 'running' | 'completed' | 'failed';

interface Step {
  id: string;
  label: string;
  status: StepStatus;
}

interface PipelineStepsProps {
  steps: Step[];
}

export const PipelineSteps: React.FC<PipelineStepsProps> = ({ steps }) => {
  return (
    <div className="glass-card p-6 h-full border-l-4 border-l-blue-500/50">
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-lg font-bold flex items-center gap-2.5">
          <Activity size={20} className="text-blue-500" />
          Execution Pipeline
        </h3>
        <div className="flex items-center gap-1.5 px-2 py-0.5 bg-blue-500/10 rounded border border-blue-500/20">
          <span className="w-1 h-1 bg-blue-500 rounded-full animate-ping"></span>
          <span className="text-[10px] font-bold text-blue-400 uppercase tracking-tighter">Real-time Analysis</span>
        </div>
      </div>

      <div className="flex flex-col gap-5">
        {steps.map((step, index) => (
          <div key={step.id} className="relative">
            {index !== steps.length - 1 && (
              <div className={`absolute left-[13px] top-7 w-[2px] h-[1.25rem] transition-colors duration-500 ${
                step.status === 'completed' ? 'bg-gradient-to-b from-green-500 to-green-500/30' : 'bg-slate-800'
              }`}></div>
            )}
            <div className="flex items-center gap-4">
              <div className="z-10 bg-slate-950 rounded-full">
                {step.status === 'completed' ? (
                  <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                    <CheckCircle2 size={26} className="text-green-500" />
                  </motion.div>
                ) : step.status === 'running' ? (
                  <div className="relative">
                    <Loader2 size={26} className="text-blue-500 animate-spin" />
                    <div className="absolute inset-0 bg-blue-500/20 blur-md rounded-full animate-pulse"></div>
                  </div>
                ) : step.status === 'failed' ? (
                  <AlertCircle size={26} className="text-red-500" />
                ) : (
                  <Circle size={26} className="text-slate-800" />
                )}
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-center">
                  <span className={`text-sm font-semibold transition-colors duration-300 ${
                    step.status === 'running' ? 'text-blue-400' : 
                    step.status === 'pending' ? 'text-slate-600' : 
                    step.status === 'failed' ? 'text-red-400' : 'text-slate-200'
                  }`}>
                    {step.label}
                  </span>
                  <AnimatePresence>
                    {step.status === 'running' && (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="flex items-center gap-1.5"
                      >
                        <span className="text-[10px] font-bold text-blue-500 bg-blue-500/10 border border-blue-500/20 px-2 py-0.5 rounded-full uppercase tracking-tighter">
                          Active
                        </span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                {step.status === 'running' && (
                  <div className="h-1 bg-slate-800 rounded-full mt-2 overflow-hidden w-full max-w-[120px]">
                    <motion.div 
                      className="h-full bg-gradient-to-r from-blue-600 to-indigo-500"
                      initial={{ x: "-100%" }}
                      animate={{ x: "100%" }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
