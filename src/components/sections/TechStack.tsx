import React, { useState } from 'react';
import { Cpu, Database, Link2, Settings } from 'lucide-react';
import { useCMS } from '../../cms/useCMS';

export const TechStack: React.FC = () => {
  const { techStack } = useCMS();
  const [activeCategory, setActiveCategory] = useState<'all' | 'core' | 'backend' | 'integrations' | 'tools'>('all');

  const categories = [
    { name: 'All Stack', value: 'all', icon: Cpu },
    { name: 'Core Frameworks', value: 'core', icon: Cpu },
    { name: 'Data & Serverless', value: 'backend', icon: Database },
    { name: 'Integrations & APIs', value: 'integrations', icon: Link2 },
    { name: 'Automation Tools', value: 'tools', icon: Settings }
  ];

  const filteredTech = techStack.filter(
    (item) => activeCategory === 'all' || item.category === activeCategory
  );

  const getGlowColor = (cat: string) => {
    switch (cat) {
      case 'core': return 'group-hover:shadow-[0_0_20px_rgba(16,185,129,0.15)] group-hover:border-emerald-500/20';
      case 'backend': return 'group-hover:shadow-[0_0_20px_rgba(99,102,241,0.15)] group-hover:border-indigo-500/20';
      case 'integrations': return 'group-hover:shadow-[0_0_20px_rgba(245,158,11,0.15)] group-hover:border-amber-500/20';
      default: return 'group-hover:shadow-[0_0_20px_rgba(6,182,212,0.15)] group-hover:border-cyan-500/20';
    }
  };

  return (
    <section className="py-24 border-t border-white/5 bg-white/[0.01]">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-4 max-w-xl">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
              The Systems Stack
            </h2>
            <p className="text-sm text-gray-400">
              The modern tools I utilize to compile systems, construct data pipelines, and deploy lightning-fast landing assets.
            </p>
          </div>

          {/* Categories selectors */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isActive = activeCategory === cat.value;
              return (
                <button
                  key={cat.value}
                  onClick={() => setActiveCategory(cat.value as any)}
                  className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                    isActive
                      ? 'bg-emerald-500 text-black border-emerald-500 shadow-lg shadow-emerald-500/10'
                      : 'bg-white/[0.02] border-white/5 text-gray-400 hover:text-white hover:border-white/10'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{cat.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tech Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {filteredTech.map((item) => (
            <div
              key={item.id}
              className={`group flex items-center justify-between p-4 rounded-xl border border-white/5 bg-white/[0.01] hover:bg-white/[0.03] transition-all duration-300 ${getGlowColor(
                item.category
              )}`}
            >
              <div className="flex items-center space-x-3">
                {/* Visual marker */}
                <div className={`h-2 w-2 rounded-full ${
                  item.category === 'core' ? 'bg-emerald-400' :
                  item.category === 'backend' ? 'bg-indigo-400' :
                  item.category === 'integrations' ? 'bg-amber-400' : 'bg-cyan-400'
                }`} />
                <span className="text-xs font-semibold text-gray-300 group-hover:text-white transition-colors">
                  {item.name}
                </span>
              </div>
              <span className="text-[9px] uppercase font-mono tracking-wider text-gray-600 group-hover:text-gray-400">
                {item.category}
              </span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
