import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Calendar, Clock } from 'lucide-react';
import { useCMS } from '../cms/useCMS';

export const Playbooks: React.FC = () => {
  const { playbooks } = useCMS();

  return (
    <div className="max-w-6xl mx-auto px-6 pt-32 pb-24 space-y-16">
      
      {/* Page Header */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl text-white tracking-tight">
          System Playbooks
        </h1>
        <p className="text-sm text-gray-400 leading-relaxed">
          Deep-dives into trade operations scale, AI integrations, performance marketing benchmarks, and local business digital assets.
        </p>
      </div>

      {/* Playbooks Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {playbooks.map((b) => (
          <div
            key={b.id}
            className="glass-panel rounded-2xl p-6 border border-white/5 flex flex-col justify-between h-96 hover:border-white/10 hover:bg-white/[0.01] transition-all duration-300 relative group"
          >
            {/* Tag / Category */}
            <div className="flex items-center justify-between text-[10px] uppercase font-mono tracking-widest text-gray-500 font-bold">
              <span>{b.category}</span>
              <BookOpen className="h-3.5 w-3.5 text-emerald-400 opacity-60" />
            </div>

            {/* Title & summary */}
            <div className="my-6 space-y-3">
              <h3 className="font-display font-bold text-xl text-white group-hover:text-emerald-400 transition-colors duration-300 leading-tight">
                {b.title}
              </h3>
              <p className="text-xs text-gray-400 leading-relaxed line-clamp-3">
                {b.summary}
              </p>
            </div>

            {/* Read Time & Link */}
            <div className="mt-auto pt-6 border-t border-white/5 flex items-center justify-between text-xs text-gray-500 font-mono">
              <div className="flex items-center space-x-3">
                <span className="flex items-center space-x-1">
                  <Calendar className="h-3 w-3" />
                  <span>{b.date.split(',')[0]}</span>
                </span>
                <span className="flex items-center space-x-1">
                  <Clock className="h-3 w-3" />
                  <span>{b.readTime}</span>
                </span>
              </div>

              <Link
                to={`/playbooks/${b.slug}`}
                className="flex items-center space-x-1 text-emerald-400 group-hover:translate-x-1 transition-transform font-bold"
              >
                <span>Read</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};
