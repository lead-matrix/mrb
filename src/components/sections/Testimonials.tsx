import React from 'react';
import { Quote } from 'lucide-react';
import { useCMS } from '../../cms/useCMS';

export const Testimonials: React.FC = () => {
  const { testimonials } = useCMS();

  return (
    <section className="py-24 border-t border-white/5 bg-white/[0.01]">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
            Client Endorsements
          </h2>
          <p className="text-sm text-gray-400">
            Real feedback from founders and operators who trusted our digital assets to run their home service operations.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="glass-panel rounded-2xl p-6 md:p-8 border border-white/5 space-y-6 relative flex flex-col justify-between"
            >
              <Quote className="absolute top-6 right-6 h-8 w-8 text-white/[0.02] pointer-events-none" />

              {/* Quote text */}
              <p className="text-sm md:text-base text-gray-300 italic leading-relaxed font-normal">
                "{t.quote}"
              </p>

              {/* Profile info */}
              <div className="pt-6 border-t border-white/5 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  {/* Default Avatar Circle */}
                  <div className="h-10 w-10 rounded-full bg-gradient-primary flex items-center justify-center font-bold text-black text-sm">
                    {t.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-sm text-white">{t.name}</h4>
                    <p className="text-[10px] text-gray-500 font-mono">
                      {t.role}, {t.company}
                    </p>
                  </div>
                </div>

                {/* LinkedIn Link */}
                {t.linkedInUrl && (
                  <a
                    href={t.linkedInUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-lg border border-white/5 hover:border-white/10 text-gray-500 hover:text-white transition-colors cursor-pointer"
                  >
                    <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
                    </svg>
                  </a>
                )}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
