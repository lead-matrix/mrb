import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Zap, Sparkles, Server } from 'lucide-react';
import { useCMS } from '../../cms/useCMS';
import { blurIn, fadeUp } from '../../animations/presets';

export const Hero: React.FC = () => {
  const { hero } = useCMS();

  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center pt-32 pb-16 px-6 text-center overflow-hidden">
      {/* Background Grids & Renders */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />
      
      {/* Glowing blobs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-emerald-500/10 blur-[130px] animate-pulse-slow pointer-events-none" />
      <div className="absolute top-1/3 left-1/3 w-[300px] h-[300px] rounded-full bg-indigo-500/5 blur-[100px] animate-float-slow pointer-events-none" />

      {/* Main Contents */}
      <div className="max-w-4xl mx-auto space-y-8 relative z-10">
        
        {/* Badge */}
        <motion.div
          variants={blurIn}
          initial="hidden"
          animate="visible"
          className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full border border-white/5 bg-white/[0.02] backdrop-blur-md"
        >
          <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
          <span className="text-xs font-medium tracking-wide text-gray-300">
            Founder. Systems Architect. Growth Engineer.
          </span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="font-display font-bold text-4xl sm:text-6xl lg:text-7xl text-white tracking-tight leading-[1.05]"
        >
          {hero?.headline || "I design the digital infrastructure behind high-performing home service businesses."}
        </motion.h1>

        {/* Subheading */}
        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="max-w-2xl mx-auto text-base sm:text-lg lg:text-xl text-gray-400 font-normal leading-relaxed"
        >
          {hero?.subheadline || "Websites. Systems. AI. Growth. Everything built to convert traffic into billable trade hours."}
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
        >
          <Link
            to="/strategy-lab"
            className="w-full sm:w-auto flex items-center justify-center space-x-2 px-6 py-3.5 rounded-xl font-semibold bg-emerald-500 hover:bg-emerald-600 text-black shadow-lg shadow-emerald-500/10 hover:shadow-emerald-500/20 transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
          >
            <Zap className="h-4 w-4 fill-current" />
            <span>{hero?.ctaText || "Explore Strategy Lab"}</span>
          </Link>
          
          <Link
            to="/deck"
            className="w-full sm:w-auto flex items-center justify-center space-x-2 px-6 py-3.5 rounded-xl font-semibold border border-white/10 hover:border-white/20 bg-white/[0.02] hover:bg-white/[0.05] text-white hover:text-gray-200 transition-all duration-300 transform hover:-translate-y-0.5"
          >
            <Server className="h-4 w-4 text-gray-400" />
            <span>View Investor Deck</span>
          </Link>
        </motion.div>

      </div>
    </section>
  );
};
