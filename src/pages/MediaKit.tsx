import React from 'react';
import { Download, Mic, User } from 'lucide-react';

export const MediaKit: React.FC = () => {
  const speakingTopics = [
    { title: "Automating Local Ingest Pipelines", desc: "How roofing, HVAC, and trade contractors utilize Twilio webhooks and speed-to-lead pipelines to booking jobs in under 45 seconds." },
    { title: "Websites as Assets vs. Expenses", desc: "Why home services need custom-built systems over generic templates to reduce manual operations labor." },
    { title: "Building at the Edge: Performance as a Conversion Driver", desc: "A technical review of Vite static compiled react engines and why 100ms delays cost thousands in ad spend." }
  ];

  return (
    <div className="max-w-4xl mx-auto px-6 pt-32 pb-24 space-y-16">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-4">
        <h1 className="font-display font-extrabold text-4xl text-white tracking-tight">
          Media Kit
        </h1>
        <p className="text-sm text-gray-400 leading-relaxed">
          High-resolution assets, founder profile copy, and selected speaking topics for interviews, podcasts, and trade conferences.
        </p>
      </div>

      {/* Grid: Bio & Image */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Avatars/Assets */}
        <div className="md:col-span-4 space-y-6">
          <div className="glass-panel rounded-2xl p-4 border border-white/5 flex flex-col items-center justify-center space-y-4">
            {/* Mock Portrait */}
            <div className="h-44 w-full rounded-xl bg-gradient-primary flex items-center justify-center font-bold text-black text-2xl font-display relative overflow-hidden">
              <User className="h-16 w-16 text-black/60" />
              <div className="absolute bottom-2 right-2 bg-black/80 px-2 py-0.5 rounded text-[8px] text-white uppercase font-mono">Headshot</div>
            </div>
            <button className="w-full flex items-center justify-center space-x-2 py-2.5 rounded-xl bg-white text-black hover:bg-gray-200 text-xs font-semibold cursor-pointer">
              <Download className="h-3.5 w-3.5" />
              <span>Download Headshot</span>
            </button>
          </div>

          <div className="glass-panel rounded-2xl p-4 border border-white/5 space-y-4">
            <div className="h-20 w-full rounded-xl bg-black/40 border border-white/5 flex items-center justify-center font-display font-bold text-lg text-white">
              mrb<span className="text-emerald-400">.life</span>
            </div>
            <button className="w-full flex items-center justify-center space-x-2 py-2.5 rounded-xl border border-white/10 hover:border-white/20 bg-white/[0.02] hover:bg-white/[0.05] text-xs font-semibold cursor-pointer">
              <Download className="h-3.5 w-3.5" />
              <span>Download Brand Assets</span>
            </button>
          </div>
        </div>

        {/* Right Column: Bio profile */}
        <div className="md:col-span-8 space-y-6">
          <div className="glass-panel rounded-2xl p-6 border border-white/5 space-y-4 text-sm text-gray-300">
            <h3 className="font-display font-bold text-lg text-white">Founder Profile</h3>
            <p className="leading-relaxed">
              MRB is a Systems Architect and Growth Engineer who builds unified digital operating systems for high-performing home trade contractors. 
            </p>
            <p className="leading-relaxed">
              Disillusioned by typical creative agency templates that ignore site speeds and dispatch logistics, he specializes in building edge-native React applications that automate customer call triages, dispatch technician crews, and scale lead conversions.
            </p>
            <p className="leading-relaxed">
              His work turns local business pages from brochure expenses into high-converting capital assets.
            </p>
          </div>
        </div>

      </div>

      {/* Speaking Topics */}
      <div className="space-y-6">
        <h3 className="font-display font-bold text-xl text-white flex items-center space-x-2">
          <Mic className="h-5 w-5 text-emerald-400" />
          <span>Speaking & Interview Topics</span>
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {speakingTopics.map((topic, i) => (
            <div
              key={i}
              className="glass-panel rounded-2xl p-5 border border-white/5 space-y-3"
            >
              <h4 className="font-display font-bold text-sm text-white leading-tight">
                {topic.title}
              </h4>
              <p className="text-xs text-gray-400 leading-relaxed font-normal">
                {topic.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
