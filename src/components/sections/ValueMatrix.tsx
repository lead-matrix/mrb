import React from 'react';
import { ArrowRight, AlertCircle, Cpu, ShieldCheck } from 'lucide-react';
import { useCMS } from '../../cms/useCMS';

export const ValueMatrix: React.FC = () => {
  const { valueMatrix } = useCMS();

  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
            The Value Translation Matrix
          </h2>
          <p className="text-sm text-gray-400">
            I don't build pages. I solve operation bottlenecks. Here is how code translates directly into business outcomes.
          </p>
        </div>

        {/* Matrix Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {valueMatrix.map((item, idx) => {
            return (
              <div
                key={item.id}
                className="glass-panel rounded-2xl p-6 relative flex flex-col space-y-6 border border-white/5 hover:border-white/10 transition-colors"
              >
                {/* Step number badge */}
                <div className="absolute top-4 right-4 text-xs font-mono text-gray-600 font-bold">
                  0{idx + 1}
                </div>

                {/* Problem */}
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider text-rose-400">
                    <AlertCircle className="h-4 w-4" />
                    <span>Business Problem</span>
                  </div>
                  <p className="text-sm text-gray-300 leading-relaxed font-medium">
                    {item.problem}
                  </p>
                </div>

                {/* Arrow spacer */}
                <div className="flex justify-center text-gray-600">
                  <ArrowRight className="h-5 w-5 transform rotate-90 md:rotate-0" />
                </div>

                {/* Solution */}
                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider text-cyan-400">
                    <Cpu className="h-4 w-4" />
                    <span>Technical Solution</span>
                  </div>
                  <p className="text-sm text-gray-300 leading-relaxed font-medium">
                    {item.solution}
                  </p>
                </div>

                {/* Arrow spacer */}
                <div className="flex justify-center text-gray-600">
                  <ArrowRight className="h-5 w-5 transform rotate-90 md:rotate-0" />
                </div>

                {/* Outcome */}
                <div className="space-y-2 pt-2 border-t border-white/5 mt-auto">
                  <div className="flex items-center space-x-2 text-xs font-semibold uppercase tracking-wider text-emerald-400">
                    <ShieldCheck className="h-4 w-4 animate-pulse" />
                    <span>Business Outcome</span>
                  </div>
                  <p className="text-sm text-emerald-300 font-bold leading-relaxed">
                    {item.outcome}
                  </p>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
