import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Compass, ShieldAlert, Cpu, ArrowUpRight, BarChart } from 'lucide-react';
import { useCMS } from '../../cms/useCMS';

export const Timeline: React.FC = () => {
  const { timeline } = useCMS();
  const [activeProcess, setActiveProcess] = useState(0);

  const processes = [
    { name: 'Discover', desc: 'Deep-dive audit into your current operations, dispatch flows, and booking response lags.', icon: Compass },
    { name: 'Research', desc: 'Analyze regional competitor site speeds, local ad spend efficiency, and keyword conversion data.', icon: Search },
    { name: 'Strategy', desc: 'Map complete custom database architecture, CRM interfaces, and automated notification loops.', icon: ShieldAlert },
    { name: 'Design', desc: 'Wireframe clean layouts, high-contrast CTA buttons, and interactive customer quoting tools.', icon: Cpu },
    { name: 'Develop', desc: 'Build edge-native static systems using Vite, Tailwind, React, and serverless pipelines.', icon: ArrowUpRight },
    { name: 'Optimize', desc: 'Audit performance metrics to secure 99+ Lighthouse scores and verify edge cache delivery.', icon: BarChart },
    { name: 'Scale', desc: 'Configure n8n schedulers and AI callback triages to maintain lead speed under heavy volumes.', icon: Cpu }
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16">
        
        {/* Left Column: Trajectory Timeline */}
        <div className="lg:col-span-5 space-y-12">
          <div className="space-y-4">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
              The Trajectory
            </h2>
            <p className="text-sm text-gray-400">
              A historical look at system evolution. Built on years of shipping high-converting trade infrastructure.
            </p>
          </div>

          {/* Timeline Tree */}
          <div className="relative border-l border-white/5 pl-6 ml-2 space-y-10">
            {timeline.map((item) => (
              <div key={item.id} className="relative">
                {/* Dot */}
                <div className="absolute -left-[31px] top-1.5 h-4 w-4 rounded-full bg-bg-dark border border-white/10 flex items-center justify-center">
                  <div className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                </div>

                <div className="space-y-1">
                  <span className="font-mono text-xs font-bold text-emerald-400">{item.year}</span>
                  <h3 className="font-display font-bold text-sm text-white">{item.title}</h3>
                  <p className="text-xs text-gray-400 leading-relaxed font-normal">{item.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Interactive Process Roadmap */}
        <div className="lg:col-span-7 space-y-12">
          <div className="space-y-4">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
              The Delivery Pipeline
            </h2>
            <p className="text-sm text-gray-400">
              A highly structured, animated process blueprint showing how we take concepts from ideation to automated scale.
            </p>
          </div>

          {/* Interactive Flow */}
          <div className="space-y-6">
            {/* Process nodes row */}
            <div className="flex overflow-x-auto pb-4 gap-2 no-scrollbar border-b border-white/5">
              {processes.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveProcess(idx)}
                  className={`px-4 py-2 text-xs font-bold rounded-lg whitespace-nowrap cursor-pointer transition-colors ${
                    activeProcess === idx
                      ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20'
                      : 'text-gray-400 hover:text-white bg-transparent border border-transparent'
                  }`}
                >
                  0{idx + 1} {p.name}
                </button>
              ))}
            </div>

            {/* Active Node Detail Card */}
            <motion.div
              key={activeProcess}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="glass-panel-elevated rounded-2xl p-6 border border-white/5 space-y-4 min-h-[160px] flex flex-col justify-center"
            >
              <div className="flex items-center space-x-3 text-emerald-400">
                {React.createElement(processes[activeProcess].icon, { className: "h-6 w-6" })}
                <h3 className="font-display font-bold text-xl text-white">
                  Stage {activeProcess + 1}: {processes[activeProcess].name}
                </h3>
              </div>
              <p className="text-sm text-gray-300 leading-relaxed font-normal">
                {processes[activeProcess].desc}
              </p>
            </motion.div>
          </div>
        </div>

      </div>
    </section>
  );
};
