import { useTheme } from '../hooks/useTheme';
import { Sparkles, Terminal, Sun, Moon, CheckCircle2, Zap, ShieldCheck } from 'lucide-react';
import {motion} from 'framer-motion';

export const Header: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const isMock = import.meta.env.VITE_AI_PROVIDER !== 'gemini';

  return (
    <header className="glass-header py-6 px-6 mb-8 border-b dark:border-white/5 border-slate-200 bg-white/80 dark:bg-slate-950/80">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <div className="p-2.5 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl shadow-lg shadow-blue-500/30">
              <Terminal size={28} className="text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-black tracking-tight">
                <span className="gradient-text">PatchPilot</span>
              </h1>
              <p className="text-slate-500 dark:text-slate-400 text-[10px] font-bold uppercase tracking-[0.2em] flex items-center gap-1.5 mt-0.5">
                <Sparkles size={10} className="text-blue-500" /> Autonomous AI Pipeline
              </p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3"
          >
            <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 dark:bg-slate-900/50 border border-slate-200 dark:border-white/10 rounded-full">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-[10px] font-bold text-slate-600 dark:text-slate-300 uppercase tracking-tight">
                {isMock ? 'Mock Mode' : 'AI Connected'}
              </span>
            </div>
            
            <button 
              onClick={toggleTheme}
              className="p-2.5 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-white/10 rounded-xl text-slate-600 dark:text-slate-400 hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <div className="hidden sm:block px-3 py-1.5 bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 rounded-xl text-[10px] font-black uppercase tracking-widest">
              MVP Demo
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 dark:text-white mb-4 leading-tight">
            Let AI autonomously detect, fix, and verify bugs — delivering production-ready patches faster.
          </h2>
          
          <div className="flex flex-wrap gap-6 mt-6">
            <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
              <div className="p-1 bg-green-500/10 rounded text-green-500">
                <CheckCircle2 size={14} />
              </div>
              <span className="text-xs font-semibold">Ship bug-free faster</span>
            </div>
            <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
              <div className="p-1 bg-blue-500/10 rounded text-blue-500">
                <ShieldCheck size={14} />
              </div>
              <span className="text-xs font-semibold">Verifiable AI patches</span>
            </div>
            <div className="flex items-center gap-2 text-slate-600 dark:text-slate-400">
              <div className="p-1 bg-yellow-500/10 rounded text-yellow-500">
                <Zap size={14} />
              </div>
              <span className="text-xs font-semibold">Test-backed confidence</span>
            </div>
          </div>
        </motion.div>
      </div>
    </header>
  );
};
