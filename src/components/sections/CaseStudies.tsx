import React from 'react';
import { Link } from 'react-router-dom';
import { Lock, ArrowUpRight } from 'lucide-react';
import { useCMS } from '../../cms/useCMS';

export const CaseStudies: React.FC = () => {
  const { projects } = useCMS();

  return (
    <section className="py-24 border-t border-white/5 bg-white/[0.01]">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-4 max-w-xl">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
              Featured Case Outcomes
            </h2>
            <p className="text-sm text-gray-400">
              Stripe-style breakdowns of problems, strategic deployment models, design metrics, and technical lessons.
            </p>
          </div>
          
          <div className="text-xs text-gray-500 font-mono flex items-center space-x-2">
            <Lock className="h-3.5 w-3.5" />
            <span>Protected Enterprise Work Hidden Behind Credentials</span>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((p) => {
            return (
              <div
                key={p.id}
                className={`glass-panel rounded-2xl p-6 border relative flex flex-col justify-between h-80 transition-all duration-300 ${
                  p.isPasswordProtected
                    ? 'border-indigo-500/10 bg-gradient-to-br from-indigo-950/5 to-black/40 hover:border-indigo-500/20'
                    : 'border-white/5 hover:border-white/10 hover:bg-white/[0.02]'
                }`}
              >
                {/* Badge / Lock */}
                <div className="flex items-center justify-between">
                  <span className="text-[9px] uppercase font-mono tracking-widest text-gray-500 font-bold">
                    {p.clientIndustry}
                  </span>
                  
                  {p.isPasswordProtected ? (
                    <span className="flex items-center space-x-1 px-2 py-0.5 rounded bg-indigo-500/10 border border-indigo-500/20 text-[9px] font-semibold text-indigo-400">
                      <Lock className="h-2.5 w-2.5" />
                      <span>NDA Locked</span>
                    </span>
                  ) : (
                    <span className="text-[9px] text-emerald-400 font-semibold uppercase tracking-wider">
                      Public Outcome
                    </span>
                  )}
                </div>

                {/* Metrics Callout */}
                <div className="my-6">
                  <div className="font-display font-extrabold text-4xl sm:text-5xl text-gradient-primary">
                    {p.metric.value}
                  </div>
                  <div className="text-xs text-gray-400 font-medium mt-1">
                    {p.metric.label}
                  </div>
                </div>

                {/* Case summary */}
                <div className="space-y-1.5 mt-auto">
                  <h3 className="font-display font-bold text-lg text-white">
                    {p.title}
                  </h3>
                  <p className="text-xs text-gray-400 leading-relaxed line-clamp-2">
                    {p.summary}
                  </p>
                </div>

                {/* Nav Link overlay/button */}
                <Link
                  to={`/cases/${p.slug}`}
                  className="absolute inset-0 z-10 flex items-end justify-end p-4 opacity-0 hover:opacity-100 transition-opacity bg-black/40 rounded-2xl"
                >
                  <div className="p-3 rounded-xl bg-white text-black hover:scale-105 transition-transform flex items-center space-x-1">
                    <span className="text-xs font-bold">Read Case</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </div>
                </Link>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
