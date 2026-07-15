import React from 'react';
import { useCMS } from '../../cms/useCMS';

export const Principles: React.FC = () => {
  const { principles } = useCMS();

  return (
    <section className="py-24 border-t border-white/5 bg-white/[0.01]">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section header */}
        <div className="max-w-xl mb-16 space-y-4">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
            Core Operating Principles
          </h2>
          <p className="text-sm text-gray-400">
            How I think, structure code, and evaluate business architecture. These five principles guide every integration.
          </p>
        </div>

        {/* Principles Rows/Grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          {principles.map((principle) => (
            <div
              key={principle.id}
              className="group space-y-4 p-5 rounded-2xl border border-white/5 hover:border-white/10 hover:bg-white/[0.02] transition-all"
            >
              {/* Big Number */}
              <div className="font-display font-bold text-4xl text-gray-700 group-hover:text-emerald-400 transition-colors duration-300">
                {principle.number}
              </div>
              
              {/* Title */}
              <h3 className="font-display font-bold text-lg text-white">
                {principle.title}
              </h3>
              
              {/* Description */}
              <p className="text-xs text-gray-400 leading-relaxed font-normal">
                {principle.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
