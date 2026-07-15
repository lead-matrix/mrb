import React from 'react';
import { ShieldAlert } from 'lucide-react';
import { useCMS } from '../../cms/useCMS';

export const Logos: React.FC = () => {
  const { logos } = useCMS();

  return (
    <section className="py-16 border-y border-white/5 bg-white/[0.01]">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Caption */}
        <p className="text-center text-xs font-semibold uppercase tracking-widest text-gray-500 mb-8">
          Trusted by teams building the digital future of trades
        </p>

        {/* Logo Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 items-center">
          {logos.map((logo) => (
            <div
              key={logo.id}
              className={`relative h-20 flex flex-col items-center justify-center rounded-xl border border-white/5 bg-white/[0.01] px-4 py-3 text-center transition-all duration-300 ${
                logo.isConfidential
                  ? 'bg-gradient-to-br from-indigo-950/20 to-black/40 border-indigo-500/10'
                  : 'hover:border-emerald-500/20 hover:bg-white/[0.03] group'
              }`}
            >
              {logo.isConfidential ? (
                <div className="space-y-1">
                  <div className="flex items-center justify-center space-x-1.5 text-[10px] font-semibold text-indigo-400">
                    <ShieldAlert className="h-3 w-3 animate-pulse" />
                    <span>NDA Protected</span>
                  </div>
                  <div className="text-xs font-bold text-white">{logo.name}</div>
                  <div className="text-[9px] text-gray-500 font-mono">{logo.financialBracket}</div>
                </div>
              ) : (
                <div className="flex flex-col items-center">
                  {/* Styled text representation of logo to simulate SVG render */}
                  <span className="font-display font-semibold text-gray-400 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-emerald-400 group-hover:to-cyan-400 transition-colors duration-300 tracking-wide text-sm">
                    {logo.name}
                  </span>
                  <span className="text-[9px] text-gray-600 group-hover:text-gray-400 mt-1 uppercase tracking-widest">
                    {logo.industry}
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
