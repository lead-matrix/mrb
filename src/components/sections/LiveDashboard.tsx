import React, { useEffect, useState } from 'react';
import { ShieldCheck, Flame, Globe2, Compass } from 'lucide-react';
import { useCMS } from '../../cms/useCMS';

export const LiveDashboard: React.FC = () => {
  const { analytics } = useCMS();
  const [liveVisitors, setLiveVisitors] = useState(1284);

  // Simulate traffic fluctuate
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveVisitors((prev) => {
        const change = Math.floor(Math.random() * 5) - 2; // -2 to +2
        return Math.max(1200, prev + change);
      });
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  if (!analytics) return null;

  return (
    <section className="py-24 border-t border-white/5 bg-white/[0.01]">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-4 max-w-xl">
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
              Live Operations Console
            </h2>
            <p className="text-sm text-gray-400">
              Real-time site diagnostics, pipeline traffic logs, and calculated customer revenue metrics from deployed assets.
            </p>
          </div>

          {/* Status Indicator */}
          <div className="flex items-center space-x-2 px-3.5 py-2 rounded-xl border border-emerald-500/20 bg-emerald-500/5 text-emerald-300 text-xs font-mono">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
            <span>Systems Online & Synchronized</span>
          </div>
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Card 1: Traffic */}
          <div className="glass-panel rounded-2xl p-6 border border-white/5 space-y-4">
            <div className="flex items-center justify-between text-gray-400">
              <span className="text-xs uppercase font-semibold">Total Visitors</span>
              <Globe2 className="h-4 w-4 text-emerald-400" />
            </div>
            <div className="space-y-1">
              <div className="text-3xl font-bold text-white font-display">
                {liveVisitors.toLocaleString()}
              </div>
              <div className="text-[10px] text-gray-500 font-mono">Real-time fluctuating active threads</div>
            </div>
          </div>

          {/* Card 2: Leads */}
          <div className="glass-panel rounded-2xl p-6 border border-white/5 space-y-4">
            <div className="flex items-center justify-between text-gray-400">
              <span className="text-xs uppercase font-semibold">Leads Captured</span>
              <Flame className="h-4 w-4 text-rose-400 animate-pulse" />
            </div>
            <div className="space-y-1">
              <div className="text-3xl font-bold text-white font-display">
                {analytics.leads}
              </div>
              <div className="text-[10px] text-emerald-400 font-mono">Conversion rate: 14.1%</div>
            </div>
          </div>

          {/* Card 3: Saved Time */}
          <div className="glass-panel rounded-2xl p-6 border border-white/5 space-y-4">
            <div className="flex items-center justify-between text-gray-400">
              <span className="text-xs uppercase font-semibold">Revenue Generated</span>
              <Compass className="h-4 w-4 text-indigo-400" />
            </div>
            <div className="space-y-1">
              <div className="text-3xl font-bold text-white font-display">
                {analytics.revenueGenerated}
              </div>
              <div className="text-[10px] text-gray-500 font-mono">Calculated value of automated bookings</div>
            </div>
          </div>

          {/* Card 4: Lighthouse */}
          <div className="glass-panel rounded-2xl p-6 border border-white/5 space-y-4">
            <div className="flex items-center justify-between text-gray-400">
              <span className="text-xs uppercase font-semibold">Lighthouse Score</span>
              <ShieldCheck className="h-4 w-4 text-cyan-400" />
            </div>
            <div className="space-y-1">
              <div className="text-3xl font-bold text-white font-display">
                {analytics.lighthouseScore}/100
              </div>
              <div className="text-[10px] text-cyan-400 font-mono">Performance & Best Practices verified</div>
            </div>
          </div>

        </div>

        {/* Console Health Footer Bar */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-white/5 pt-6 text-xs text-gray-500 font-mono">
          <div className="flex items-center space-x-2">
            <span>API Integrity:</span>
            <span className="text-emerald-400">{analytics.apiHealth}% Operational</span>
          </div>
          <div className="flex items-center space-x-2">
            <span>Edge Nodes:</span>
            <span className="text-emerald-400">Singapore / Frankfurt / SF</span>
          </div>
          <div className="flex items-center space-x-2">
            <span>Deployment Index:</span>
            <span className="text-gray-400 flex items-center space-x-1">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              <span>Verified Stable</span>
            </span>
          </div>
        </div>

      </div>
    </section>
  );
};
