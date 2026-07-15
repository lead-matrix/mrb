import React from 'react';
import { BookOpen, Code, Lightbulb, Focus } from 'lucide-react';
import { useCMS } from '../cms/useCMS';

export const Now: React.FC = () => {
  const { nowEntries } = useCMS();

  const getIcon = (cat: string) => {
    switch (cat) {
      case 'building': return <Code className="h-5 w-5 text-emerald-400" />;
      case 'learning': return <Lightbulb className="h-5 w-5 text-cyan-400" />;
      case 'reading': return <BookOpen className="h-5 w-5 text-indigo-400" />;
      default: return <Focus className="h-5 w-5 text-amber-400" />;
    }
  };

  const getTitle = (cat: string) => {
    switch (cat) {
      case 'building': return 'Currently Building';
      case 'learning': return 'Currently Learning';
      case 'reading': return 'Currently Reading';
      default: return 'Current Focus';
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-6 pt-32 pb-24 space-y-12">
      
      {/* Page Header */}
      <div className="space-y-4 text-center max-w-2xl mx-auto">
        <h1 className="font-display font-extrabold text-4xl text-white tracking-tight">
          What I'm Doing "Now"
        </h1>
        <p className="text-sm text-gray-400 leading-relaxed">
          Inspired by Derek Sivers' "Now" movement. A live log of what occupies my mind, learning cycles, and code schedules. Updated dynamically.
        </p>
      </div>

      {/* Grid of Now Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {['building', 'learning', 'reading', 'focus'].map((cat) => {
          const items = nowEntries.filter(entry => entry.category === cat);
          if (items.length === 0) return null;

          return (
            <div
              key={cat}
              className="glass-panel rounded-2xl p-6 border border-white/5 space-y-4"
            >
              <div className="flex items-center space-x-2.5">
                {getIcon(cat)}
                <h3 className="font-display font-bold text-base text-white">{getTitle(cat)}</h3>
              </div>
              <ul className="space-y-2 text-sm text-gray-300">
                {items.map((item) => (
                  <li key={item.id} className="flex items-start space-x-2">
                    <span className="text-emerald-400 mt-1">•</span>
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      {/* Footer message */}
      <p className="text-center text-xs text-gray-500 font-mono">
        Last updated: {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
      </p>

    </div>
  );
};
