import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Presentation, ShieldCheck, TrendingUp, Cpu, Landmark } from 'lucide-react';


export const InvestorDeck: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "Mission & Vision",
      subtitle: "The Operating System for Home Trades",
      icon: Presentation,
      content: (
        <div className="space-y-4">
          <p className="text-sm leading-relaxed">
            Our mission is to build the unified digital middleware that runs high-performing local services.
          </p>
          <div className="p-4 rounded-xl bg-emerald-500/5 border border-emerald-500/10 text-emerald-300 font-mono text-xs">
            "I don't build pages. I construct digital capital assets."
          </div>
          <p className="text-xs text-gray-400">
            We are shifting trade companies from viewing tech as a brochure marketing expense, to structuring it as a core logistics infrastructure asset.
          </p>
        </div>
      )
    },
    {
      title: "Market Opportunity",
      subtitle: "A massive, fragmented $650B industry",
      icon: Landmark,
      content: (
        <div className="space-y-4">
          <p className="text-sm leading-relaxed">
            The home services sector (HVAC, Roofing, Plumbing, Electrical) is huge but suffers from extreme tech fragmentation.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 rounded-xl border border-white/5 bg-white/[0.01]">
              <div className="text-2xl font-bold text-white font-display">$650B</div>
              <div className="text-[10px] text-gray-500">Addressable Market</div>
            </div>
            <div className="p-3 rounded-xl border border-white/5 bg-white/[0.01]">
              <div className="text-2xl font-bold text-emerald-400 font-display">84%</div>
              <div className="text-[10px] text-gray-500">No automated dispatch</div>
            </div>
          </div>
          <p className="text-xs text-gray-400">
            Most contractors rely on manual office managers for lead triage, causing heavy drop-offs after hours.
          </p>
        </div>
      )
    },
    {
      title: "Competitive Advantage",
      subtitle: "Speed-to-lead latency: <45 seconds",
      icon: Cpu,
      content: (
        <div className="space-y-3">
          <p className="text-sm leading-relaxed">
            We replace heavy legacy builders (WordPress templates loading in 4.9s) with edge-native compiled React architectures rendering in under 0.8 seconds.
          </p>
          <ul className="space-y-1.5 text-xs text-gray-400 font-mono">
            <li className="flex items-center space-x-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              <span>Edge cached static landers (Lighthouse: 99)</span>
            </li>
            <li className="flex items-center space-x-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              <span>AI Urgency lead classification pipelines</span>
            </li>
            <li className="flex items-center space-x-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              <span>Instant Twilio technician dispatch routing</span>
            </li>
          </ul>
        </div>
      )
    },
    {
      title: "Traction & Volume",
      subtitle: " facilitative volume indicators",
      icon: TrendingUp,
      content: (
        <div className="space-y-4">
          <p className="text-sm leading-relaxed">
            Our deployed digital assets have rewired trade operations, facilitating significant job volumes.
          </p>
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="p-2.5 rounded-xl border border-emerald-500/10 bg-emerald-500/5">
              <div className="text-lg font-bold text-emerald-300 font-display">$4.2M</div>
              <div className="text-[8px] uppercase text-emerald-500 font-mono">Volume Ran</div>
            </div>
            <div className="p-2.5 rounded-xl border border-white/5 bg-white/[0.01]">
              <div className="text-lg font-bold text-white font-display">18+</div>
              <div className="text-[8px] uppercase text-gray-500 font-mono">deployments</div>
            </div>
            <div className="p-2.5 rounded-xl border border-white/5 bg-white/[0.01]">
              <div className="text-lg font-bold text-white font-display">+320%</div>
              <div className="text-[8px] uppercase text-gray-500 font-mono">lead growth</div>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "The Product Roadmap",
      subtitle: "Trajectory toward automated operations",
      icon: Presentation,
      content: (
        <div className="space-y-3 text-xs font-mono">
          <div className="flex items-start space-x-3">
            <span className="text-emerald-400">2026:</span>
            <div>
              <div className="text-white font-semibold">Middleware API Hub</div>
              <div className="text-gray-500 text-[10px]">Unifying SMS routing widgets to scale trade agencies.</div>
            </div>
          </div>
          <div className="flex items-start space-x-3">
            <span className="text-emerald-400">2027:</span>
            <div>
              <div className="text-white font-semibold">Franchise network dispatch license</div>
              <div className="text-gray-500 text-[10px]">Licensing geolocation auto-dispatch pipelines to national contractors.</div>
            </div>
          </div>
        </div>
      )
    }
  ];

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const SlideIcon = slides[currentSlide].icon;

  return (
    <div className="max-w-4xl mx-auto px-6 pt-32 pb-24 space-y-12">
      
      {/* Intro */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <h1 className="font-display font-extrabold text-4xl text-white tracking-tight">
          Investor OS Deck
        </h1>
        <p className="text-sm text-gray-400 leading-relaxed">
          Interactive slide presentation outlining our market size, structural advantages, operations traction, and software licensing roadmap.
        </p>
      </div>

      {/* Slide Container */}
      <div className="glass-panel rounded-3xl p-6 md:p-10 border border-white/5 min-h-[380px] flex flex-col justify-between relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 h-44 w-44 rounded-full bg-emerald-500/5 blur-3xl pointer-events-none" />

        {/* Slide Header */}
        <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-6">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-xl bg-white/5 border border-white/5 text-emerald-400">
              <SlideIcon className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display font-bold text-lg text-white">
                {slides[currentSlide].title}
              </h3>
              <p className="text-[10px] text-gray-500 font-mono">
                {slides[currentSlide].subtitle}
              </p>
            </div>
          </div>
          
          <span className="text-xs text-gray-500 font-mono">
            {currentSlide + 1} / {slides.length}
          </span>
        </div>

        {/* Slide Body */}
        <div className="flex-1 flex flex-col justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              {slides[currentSlide].content}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Slide Controls Footer */}
        <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between">
          <button
            onClick={handlePrev}
            className="flex items-center space-x-1 py-2 px-3 rounded-lg border border-white/5 hover:border-white/10 hover:text-white text-xs font-mono text-gray-400 cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Prev</span>
          </button>
          
          <div className="flex space-x-1.5">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentSlide(i)}
                className={`h-1.5 w-1.5 rounded-full transition-all cursor-pointer ${
                  currentSlide === i ? 'w-4 bg-emerald-400' : 'bg-gray-800'
                }`}
              />
            ))}
          </div>

          <button
            onClick={handleNext}
            className="flex items-center space-x-1 py-2 px-3 rounded-lg border border-white/5 hover:border-white/10 hover:text-white text-xs font-mono text-gray-400 cursor-pointer"
          >
            <span>Next</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

      </div>

    </div>
  );
};
