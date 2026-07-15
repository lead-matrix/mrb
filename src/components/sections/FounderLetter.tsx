import React from 'react';

export const FounderLetter: React.FC = () => {
  return (
    <section className="py-24 border-t border-white/5 bg-white/[0.01]">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Signed Card */}
        <div className="glass-panel-elevated rounded-3xl p-8 md:p-12 relative overflow-hidden space-y-6 border border-white/8">
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 h-48 w-48 rounded-full bg-emerald-500/5 blur-3xl pointer-events-none" />

          {/* Letter Header */}
          <div className="flex items-center space-x-3 text-emerald-400">
            <div className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-gray-400">A Personal Note</span>
          </div>

          <h2 className="font-display font-bold text-2xl md:text-3xl text-white">
            I don't build pages. I build business assets.
          </h2>

          <div className="space-y-4 text-sm text-gray-300 font-normal leading-relaxed">
            <p>
              Most web developers treat websites like brochures. They install a templated theme, throw in stock photography, hook up a standard form, and call it a day. 
            </p>
            <p>
              But in high-performing local trades, a website isn't an expense. It's the central nervous system of your business. If a lead arrives on your site and doesn't get answered inside 60 seconds, that customer has already clicked back and booked your competitor.
            </p>
            <p>
              I build infrastructure. I audit dispatch bottlenecks, connect live Google Maps geocoding nodes, write automated SMS routing systems, and configure AI classifiers that triage emergency leaks after-hours.
            </p>
            <p>
              If your goal is to reduce manual dispatcher labor, maximize your advertising spend, and secure bookings while your office is closed, you don't need a web designer. You need a Systems Architect.
            </p>
          </div>

          {/* Signature */}
          <div className="pt-6 border-t border-white/5 flex items-center justify-between">
            <div>
              <div className="font-display font-bold text-white text-base">MRB</div>
              <div className="text-xs text-gray-500 font-mono">Founder, Systems Architect & Growth Engineer</div>
            </div>
            
            {/* Mock handwritten-looking signature font or SVG */}
            <div className="font-serif italic text-2xl text-emerald-400 opacity-60 tracking-wider">
              mrb.life
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
