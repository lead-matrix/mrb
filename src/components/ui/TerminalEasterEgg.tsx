import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CornerDownLeft } from 'lucide-react';
import { useCMS } from '../../cms/useCMS';

interface TerminalEasterEggProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TerminalEasterEgg: React.FC<TerminalEasterEggProps> = ({ isOpen, onClose }) => {
  const [history, setHistory] = useState<string[]>([
    "MRB OS v2.0 - Core Terminal Interface",
    "Type 'help' to review available systems directives.",
    "Ready."
  ]);
  const [input, setInput] = useState('');
  const terminalEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { projects } = useCMS();

  // Scroll to bottom on history change
  useEffect(() => {
    if (isOpen) {
      terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [history, isOpen]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    if (!cmd) return;

    let response: string[] = [];

    switch (cmd) {
      case 'help':
        response = [
          `> ${input}`,
          "Directives List:",
          "  help     - Display system directives map",
          "  projects - Enumerate all portfolio content models (NDA protected listed)",
          "  strategy - Print ASCII systems architecture blueprint",
          "  timeline - Output founder's trajectory path",
          "  contact  - Output system contact points",
          "  clear    - Flush terminal history cache",
          "  exit     - Shutdown console session"
        ];
        break;

      case 'projects':
        response = [
          `> ${input}`,
          "Enumerating digital assets in repository...",
          ...projects.map(p => `  [${p.isPasswordProtected ? 'NDA PROTECTED' : 'PUBLIC'}] ${p.title} (${p.clientIndustry}) - Metric: ${p.metric.value} ${p.metric.label}`)
        ];
        break;

      case 'strategy':
        response = [
          `> ${input}`,
          "System Ingestion Pipeline: Blueprint",
          "=====================================",
          "  [Traffic Ads] ➔ [React Static Landing] (Lighthouse: 99)",
          "                        │",
          "                        ▼ (Webhook Trigger)",
          "                  [n8n Server / Webhook Gateway]",
          "                        │",
          "                        ├─➔ [AI Urgency Classifier] (OpenAI API)",
          "                        │",
          "                        ▼",
          "                  [Twilio SMS Routing Portal]",
          "                        │",
          "                        ▼ (Target Duration: < 45 seconds)",
          "           [Field Tech Mobile Device Dispatch]",
          "====================================="
        ];
        break;

      case 'timeline':
        response = [
          `> ${input}`,
          "2022 - Freelance Automation Setup",
          "2023 - Custom Estimates API & Estimator engines",
          "2024 - Focus on Trade & Home Service operations",
          "2025 - Dispatch Optimization SaaS tooling",
          "2026 - Deploying MRB Operating Systems"
        ];
        break;

      case 'contact':
        response = [
          `> ${input}`,
          "Host Contact Profile:",
          "  Email: mrb@mrb.life",
          "  LinkedIn: linkedin.com/in/mrb",
          "  GitHub: github.com/mrb"
        ];
        break;

      case 'clear':
        setHistory([]);
        setInput('');
        return;

      case 'exit':
        onClose();
        setInput('');
        return;

      default:
        response = [
          `> ${input}`,
          `Command '${cmd}' not recognized. Type 'help' for instructions.`
        ];
        break;
    }

    setHistory((prev) => [...prev, ...response]);
    setInput('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-md"
            onClick={onClose}
          />

          {/* Terminal Box */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="relative w-full max-w-3xl h-[70vh] bg-[#02050b] border border-emerald-500/20 rounded-xl overflow-hidden shadow-2xl flex flex-col font-mono text-emerald-400 z-10"
            onClick={(e) => {
              e.stopPropagation();
              inputRef.current?.focus();
            }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-2 border-b border-emerald-500/10 bg-[#040813]">
              <div className="flex items-center space-x-2 text-xs text-emerald-500/60">
                <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>mrb@life-os: ~</span>
              </div>
              <button
                onClick={onClose}
                className="text-emerald-500/60 hover:text-emerald-400 p-1 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Logs Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-2 text-xs leading-relaxed scrollbar-thin scrollbar-thumb-emerald-500/20 select-text">
              {history.map((line, idx) => (
                <div key={idx} className="whitespace-pre-wrap">{line}</div>
              ))}
              <div ref={terminalEndRef} />
            </div>

            {/* Input Line */}
            <form onSubmit={handleCommand} className="border-t border-emerald-500/10 p-3 bg-[#040813] flex items-center space-x-2">
              <span className="text-emerald-500 text-xs">mrb.life $</span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 bg-transparent border-none outline-none text-emerald-400 font-mono text-xs py-1"
                placeholder="Enter command..."
              />
              <button type="submit" className="text-emerald-500/50 hover:text-emerald-400 cursor-pointer">
                <CornerDownLeft className="h-3.5 w-3.5" />
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
