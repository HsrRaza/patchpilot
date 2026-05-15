import React, { useState } from 'react';
import Editor from '@monaco-editor/react';
import { Play, RotateCcw, FileCode, Zap, ChevronDown, Layers } from 'lucide-react';
import { motion } from 'framer-motion';

interface CodeInputProps {
  onRun: (data: { title: string; language: string; mode: string; code: string }) => void;
  isLoading: boolean;
}

const SAMPLE_CODE = `function check(u) {
  if (u) {
    if (u.email) {
      if (u.age > 18) {
        return true;
      }
    }
  }
  return false;
}`;

export const CodeInput: React.FC<CodeInputProps> = ({ onRun, isLoading }) => {
  const [title, setTitle] = useState('User validation refactor');
  const [language, setLanguage] = useState('javascript');
  const [mode, setMode] = useState('readability');
  const [code, setCode] = useState(SAMPLE_CODE);

  const handleRun = () => {
    onRun({ title, language, mode, code });
  };

  const loadSample = () => setCode(SAMPLE_CODE);
  const reset = () => {
    setTitle('Untitled Refactor Job');
    setLanguage('javascript');
    setMode('readability');
    setCode('');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-6 flex flex-col gap-6 glow-blue"
    >
      <div className="flex items-center gap-3 mb-2">
        <div className="p-2 bg-blue-500/10 text-blue-400 rounded-lg">
          <Layers size={18} />
        </div>
        <h3 className="text-lg font-bold">Input Configuration</h3>
      </div>

      <div className="grid grid-cols-1 gap-5">
        <div className="flex flex-col gap-1.5">
          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Job Context</label>
          <input 
            type="text" 
            className="input-field" 
            value={title} 
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Refactor auth middleware"
          />
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Language</label>
            <div className="relative group">
              <select 
                className="input-field appearance-none cursor-pointer" 
                value={language} 
                onChange={(e) => setLanguage(e.target.value)}
              >
                <option value="javascript">JavaScript</option>
                <option value="typescript">TypeScript</option>
                <option value="python">Python</option>
                <option value="java">Java</option>
              </select>
              <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none group-focus-within:text-blue-500 transition-colors" />
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Strategy</label>
            <div className="relative group">
              <select 
                className="input-field appearance-none cursor-pointer" 
                value={mode} 
                onChange={(e) => setMode(e.target.value)}
              >
                <option value="readability">Readability</option>
                <option value="performance">Performance</option>
                <option value="clean-architecture">Clean Architecture</option>
                <option value="beginner-friendly">Beginner Friendly</option>
                <option value="production-ready">Production Ready</option>
              </select>
              <ChevronDown size={14} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none group-focus-within:text-blue-500 transition-colors" />
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2.5">
        <div className="flex justify-between items-center px-1">
          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Source Snippet</label>
          <button 
            onClick={loadSample}
            className="text-[10px] font-bold text-blue-400 hover:text-blue-300 flex items-center gap-1.5 transition-colors uppercase tracking-wider bg-blue-500/5 px-2 py-1 rounded"
          >
            <FileCode size={12} /> Load Sample
          </button>
        </div>
        <div className="h-[340px] border border-white/5 rounded-2xl overflow-hidden shadow-inner bg-[#1e1e1e]">
          <Editor
            height="100%"
            defaultLanguage={language}
            theme="vs-dark"
            value={code}
            onChange={(value) => setCode(value || '')}
            options={{
              minimap: { enabled: false },
              fontSize: 13,
              lineNumbers: 'on',
              scrollBeyondLastLine: false,
              automaticLayout: true,
              padding: { top: 20, bottom: 20 },
              fontFamily: 'JetBrains Mono, monospace',
              renderLineHighlight: 'all',
              cursorStyle: 'block',
              smoothScrolling: true,
            }}
          />
        </div>
      </div>

      <div className="flex justify-between items-center gap-3 mt-2">
        <button 
          onClick={reset}
          className="btn-secondary group"
          disabled={isLoading}
        >
          <RotateCcw size={16} className="group-hover:rotate-180 transition-transform duration-500" />
          <span className="hidden sm:inline">Reset</span>
        </button>
        <button 
          onClick={handleRun}
          className="btn-primary flex-1 max-w-[240px]"
          disabled={isLoading || !code.trim()}
        >
          {isLoading ? (
            <span className="flex items-center gap-2">
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
              <span className="animate-pulse">Analyzing...</span>
            </span>
          ) : (
            <>
              <Zap size={18} className="fill-current" />
              <span>Launch Pipeline</span>
            </>
          )}
        </button>
      </div>
    </motion.div>
  );
};
