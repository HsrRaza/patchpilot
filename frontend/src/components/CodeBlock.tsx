import React from 'react';
import { Copy, Check, FileCode2, Terminal } from 'lucide-react';
import { motion } from 'framer-motion';

interface CodeBlockProps {
  title: string;
  code: string;
  language: string;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({ title, code, language }) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="glass-card overflow-hidden group">
      <div className="px-5 py-4 border-b border-white/5 flex justify-between items-center bg-slate-900/30">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-purple-500/10 text-purple-400 rounded-xl">
            <Terminal size={18} />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-200 tracking-tight">{title}</h3>
            <span className="text-[9px] font-black text-slate-600 uppercase tracking-tighter">{language}</span>
          </div>
        </div>
        <button 
          onClick={handleCopy}
          className="p-2.5 hover:bg-slate-800 rounded-xl transition-all duration-300 text-slate-500 hover:text-slate-200 active:scale-90"
          title="Copy Code"
        >
          {copied ? <Check size={18} className="text-green-500" /> : <Copy size={18} />}
        </button>
      </div>
      <div className="p-5 bg-[#0d1117] overflow-x-auto premium-scrollbar max-h-[400px]">
        <pre className="text-[13px] font-mono text-slate-300 leading-relaxed">
          <code className="block">{code}</code>
        </pre>
      </div>
      <div className="px-5 py-2 bg-slate-900/50 border-t border-white/5 flex justify-end">
        <span className="text-[9px] font-bold text-slate-700 uppercase tracking-widest">Read Only Mode</span>
      </div>
    </div>
  );
};
