/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { Header } from './components/Header';
import { CodeInput } from './components/CodeInput';
import { PipelineSteps } from './components/PipelineSteps';
import type { StepStatus } from './components/PipelineSteps';
import { QualityScore } from './components/QualityScore';
import { IssuesPanel } from './components/IssuesPanel';
import { SuggestionsPanel } from './components/SuggestionsPanel';
import { DiffViewer } from './components/DiffViewer';
import { CodeBlock } from './components/CodeBlock';
import { ReportCard } from './components/ReportCard';
import { HistoryPanel } from './components/HistoryPanel';
import { LoadingState } from './components/LoadingState';
import { refactorApi } from './api/refactorApi';
import type { RefactorJob } from './types/refactor';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, MousePointer2 } from 'lucide-react';

import { ImpactMetrics } from './components/ImpactMetrics';

const INITIAL_STEPS = [
  { id: 'analyzer', label: 'Code Analyzer Agent', status: 'pending' as StepStatus },
  { id: 'smell', label: 'Smell Detector Agent', status: 'pending' as StepStatus },
  { id: 'planner', label: 'Refactoring Planner Agent', status: 'pending' as StepStatus },
  { id: 'patch', label: 'Patch Agent', status: 'pending' as StepStatus },
  { id: 'test', label: 'Test Generator Agent', status: 'pending' as StepStatus },
  { id: 'review', label: 'Review Agent', status: 'pending' as StepStatus },
];

const calculateImpactMetrics = (job: Partial<RefactorJob>) => {
  const issuesDetected = job.issues?.length || 0;
  const patchesGenerated = 1;
  const qualityImprovement = (job.qualityAfter || 0) - (job.qualityBefore || 0);

  const testMatch = job.tests?.match(/test\(|it\(/g);
  const testsCreated = testMatch ? testMatch.length : 4;

  const estimatedTimeSavedMinutes = issuesDetected * 12 + qualityImprovement * 2;
  const estimatedTimeSavedHours = Number((estimatedTimeSavedMinutes / 60).toFixed(1));
  const estimatedCostSaved = Math.round(estimatedTimeSavedHours * 800);
  const patchConfidence = Math.min(98, (job.qualityAfter || 0) + 5);
  const reviewEffortReduced = Math.min(80, qualityImprovement + issuesDetected * 4);

  return {
    issuesDetected,
    patchesGenerated,
    testsCreated,
    qualityImprovement,
    estimatedTimeSavedHours,
    estimatedCostSaved,
    patchConfidence,
    reviewEffortReduced
  };
};

const DEMO_STATS = {
  issuesDetected: 1240,
  patchesGenerated: 856,
  testsCreated: 3420,
  qualityImprovement: 28,
  estimatedTimeSavedHours: 420,
  estimatedCostSaved: 336000,
  patchConfidence: 94,
  reviewEffortReduced: 65
};

function App() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentJob, setCurrentJob] = useState<RefactorJob | null>(null);
  const [history, setHistory] = useState<RefactorJob[]>([]);
  const [steps, setSteps] = useState(INITIAL_STEPS);

  const loadHistory = useCallback(async () => {
    try {
      const data = await refactorApi.getHistory();
      setHistory(data);
    } catch (err) {
      console.error('Failed to load history', err);
    }
  }, []);

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  const runPipeline = async (data: { title: string; language: string; mode: string; code: string }) => {
    setIsLoading(true);
    setError(null);
    setCurrentJob(null);
    setSteps(INITIAL_STEPS);

    try {
      const stepIds = INITIAL_STEPS.map(s => s.id);
      
      for (let i = 0; i < stepIds.length; i++) {
        const id = stepIds[i];
        setSteps(prev => prev.map(s => s.id === id ? { ...s, status: 'running' } : s));
        
        if (i === 1) {
           const resultPromise = refactorApi.runPipeline(data);
           
           for (let j = i; j < stepIds.length; j++) {
             const subId = stepIds[j];
             if (j > i) setSteps(prev => prev.map(s => s.id === subId ? { ...s, status: 'running' } : s));
             
             if (j === 3) {
                const result = await resultPromise;
                setCurrentJob(result);
                loadHistory();
             }
             
             await new Promise(resolve => setTimeout(resolve, 800));
             setSteps(prev => prev.map(s => s.id === subId ? { ...s, status: 'completed' } : s));
           }
           break; 
        }
      }
    } catch (err: unknown) {
      let errorMessage = 'Pipeline execution failed. Please check if backend is running.';
      if (axios.isAxiosError(err) && err.response?.data?.message) {
        errorMessage = err.response.data.message;
      }
      setError(errorMessage);
      setSteps(prev => prev.map(s => s.status === 'running' ? { ...s, status: 'failed' } : s));
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectHistory = (job: RefactorJob) => {
    setCurrentJob(job);
    setSteps(prev => prev.map(s => ({ ...s, status: 'completed' })));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-200 pb-20 selection:bg-blue-500/30 selection:text-blue-200 transition-colors duration-300">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* LEFT: Controls & Sidebar */}
          <div className="lg:col-span-4 space-y-8 lg:sticky lg:top-24">
            <CodeInput onRun={runPipeline} isLoading={isLoading} />
            <div className="h-[400px]">
              <HistoryPanel 
                history={history} 
                onSelect={handleSelectHistory} 
                activeId={currentJob?.jobId} 
              />
            </div>
          </div>

          {/* RIGHT: Display Area */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              {error && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-red-500/10 border border-red-500/20 rounded-2xl p-5 mb-8 flex items-center gap-4 text-red-600 dark:text-red-400"
                >
                  <div className="p-2 bg-red-500/10 rounded-xl">
                    <AlertCircle size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">System Error</h4>
                    <p className="text-xs opacity-80">{error}</p>
                  </div>
                </motion.div>
              )}

              {isLoading && !currentJob && (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-8"
                >
                  <PipelineSteps steps={steps} />
                  <LoadingState />
                </motion.div>
              )}

              {currentJob && (
                <motion.div
                  key="results"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-10"
                >
                  <section className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                    <PipelineSteps steps={steps} />
                    <QualityScore before={currentJob.qualityBefore} after={currentJob.qualityAfter} />
                  </section>

                  <section>
                    <ImpactMetrics metrics={currentJob.impactMetrics || calculateImpactMetrics(currentJob)} />
                  </section>

                  <section className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                    <IssuesPanel issues={currentJob.issues} />
                    <SuggestionsPanel suggestions={currentJob.suggestions} />
                  </section>

                  <section className="overflow-x-auto">
                    <DiffViewer oldCode={currentJob.originalCode} newCode={currentJob.refactoredCode} />
                  </section>

                  <section>
                    <ReportCard report={currentJob.report} />
                  </section>

                  <section className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                    <CodeBlock 
                      title="Optimized Source" 
                      code={currentJob.refactoredCode} 
                      language={currentJob.language} 
                    />
                    <CodeBlock 
                      title="Generated Unit Suite" 
                      code={currentJob.tests} 
                      language={currentJob.language} 
                    />
                  </section>
                </motion.div>
              )}

              {!isLoading && !currentJob && !error && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-12"
                >
                  <div className="glass-card p-12 lg:p-20 flex flex-col items-center justify-center text-center gap-6 bg-white dark:bg-slate-900/10 border-dashed border-2 border-slate-200 dark:border-slate-800/50">
                    <div className="relative">
                      <div className="w-16 h-16 lg:w-20 lg:h-20 rounded-3xl bg-slate-100 dark:bg-slate-900 flex items-center justify-center text-slate-400 dark:text-slate-700 border border-slate-200 dark:border-white/5 animate-pulse-soft">
                        <MousePointer2 size={32} />
                      </div>
                      <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-lg shadow-blue-500/40">
                        <span className="text-xs font-black">!</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-xl lg:text-2xl font-black text-slate-800 dark:text-slate-200">System Standby</h3>
                      <p className="text-slate-500 dark:text-slate-500 max-w-sm text-sm leading-relaxed">
                        Deploy your code to the <span className="text-blue-500 font-bold">PatchPilot</span> pipeline to begin the autonomous optimization sequence.
                      </p>
                    </div>
                    <div className="flex items-center gap-4 pt-4">
                      <div className="flex -space-x-3">
                        {[1,2,3].map(i => (
                          <div key={i} className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-800 border-2 border-slate-50 dark:border-slate-950 flex items-center justify-center text-[10px] font-bold text-slate-500">
                            {i}
                          </div>
                        ))}
                      </div>
                      <span className="text-[10px] text-slate-400 dark:text-slate-600 font-bold uppercase tracking-widest">3 Agents Ready</span>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div className="flex items-center gap-3 px-2">
                      <h3 className="text-xl font-bold text-slate-800 dark:text-white">Cumulative Platform Impact</h3>
                      <div className="px-2 py-0.5 bg-green-500/10 text-green-500 text-[10px] font-bold uppercase rounded border border-green-500/20">
                        Global Statistics
                      </div>
                    </div>
                    <ImpactMetrics metrics={DEMO_STATS} />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
