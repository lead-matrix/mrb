import React from 'react';
import { TrendingUp, Users, Zap, Award } from 'lucide-react';
import { useCMS } from '../../cms/useCMS';

export const Outcomes: React.FC = () => {
  const { stats } = useCMS();

  // Helper to map icons based on index/label
  const getIcon = (idx: number) => {
    switch (idx) {
      case 0: return <TrendingUp className="h-5 w-5 text-emerald-400" />;
      case 1: return <Users className="h-5 w-5 text-cyan-400" />;
      case 2: return <Zap className="h-5 w-5 text-indigo-400" />;
      default: return <Award className="h-5 w-5 text-purple-400" />;
    }
  };

  return (
    <section className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
            Systems Results & Outcomes
          </h2>
          <p className="text-sm text-gray-400">
            Instead of showing features, I track measurable progress. Here is the operational impact of deployed systems.
          </p>
        </div>

        {/* Outcomes Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <div
              key={stat.id}
              className="glass-panel rounded-2xl p-6 border border-white/5 flex flex-col justify-between h-44 hover:border-white/10 transition-colors"
            >
              {/* Header */}
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-mono tracking-widest text-gray-500 font-bold">
                  {stat.category}
                </span>
                {getIcon(idx)}
              </div>

              {/* Contents */}
              <div className="space-y-1 mt-auto">
                <div className="font-display font-bold text-3xl sm:text-4xl text-white tracking-tight">
                  {stat.value}
                </div>
                <div className="text-xs text-gray-400 font-medium">
                  {stat.label}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
