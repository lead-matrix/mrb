import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Lock, Unlock, AlertCircle, Cpu, HelpCircle, LayoutGrid, CheckCircle2, Lightbulb } from 'lucide-react';
import { useCMS } from '../cms/useCMS';

export const CaseDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { projects, verifyProjectPassword } = useCMS();
  const [password, setPassword] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [error, setError] = useState('');

  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="max-w-2xl mx-auto px-6 pt-32 pb-24 text-center space-y-4">
        <h1 className="font-display font-bold text-2xl text-white">Case Study Not Found</h1>
        <p className="text-sm text-gray-400">The requested case study does not exist or has been archived.</p>
        <Link to="/" className="text-emerald-400 font-bold hover:underline">Back to Homepage</Link>
      </div>
    );
  }

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const success = await verifyProjectPassword(project.id, password);
    if (success) {
      setIsUnlocked(true);
    } else {
      setError('Invalid access credentials. Request authorized access point.');
    }
  };

  // If password protected and not yet unlocked in current state
  if (project.isPasswordProtected && !isUnlocked) {
    return (
      <div className="max-w-md mx-auto px-6 pt-40 pb-24 space-y-6">
        <div className="glass-panel rounded-3xl p-8 border border-indigo-500/20 shadow-2xl relative overflow-hidden space-y-6">
          <div className="absolute top-0 right-0 h-32 w-32 rounded-full bg-indigo-500/5 blur-2xl pointer-events-none" />

          {/* Locked Badge */}
          <div className="flex flex-col items-center justify-center text-center space-y-3">
            <div className="p-4 rounded-2xl bg-indigo-950/40 border border-indigo-500/20 text-indigo-400">
              <Lock className="h-6 w-6 animate-pulse" />
            </div>
            <h1 className="font-display font-bold text-xl text-white">NDA Protected Resource</h1>
            <p className="text-xs text-gray-400 max-w-xs leading-relaxed">
              This case study is covered by non-disclosure restrictions. Enter the system access code below.
            </p>
          </div>

          <form onSubmit={handleUnlock} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-[10px] uppercase font-mono tracking-wider text-gray-500 font-semibold block">
                Access Code
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter access code..."
                className="w-full bg-white/[0.02] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-indigo-500 transition-colors placeholder-gray-600"
              />
              {error && (
                <div className="flex items-center space-x-1.5 text-[10px] font-mono text-rose-400 pt-1">
                  <AlertCircle className="h-3.5 w-3.5" />
                  <span>{error}</span>
                </div>
              )}
            </div>

            <button
              type="submit"
              className="w-full flex items-center justify-center space-x-2 py-3 rounded-xl bg-indigo-500 hover:bg-indigo-600 text-white font-semibold shadow-lg shadow-indigo-500/10 transition-colors cursor-pointer"
            >
              <Unlock className="h-4 w-4" />
              <span>Unlock Document</span>
            </button>
          </form>

          <p className="text-center text-[10px] text-gray-600 font-mono">
            Hint: Use code "mrb2026" to unlock demo files.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 pt-32 pb-24 space-y-12">
      
      {/* Back link */}
      <Link
        to="/"
        className="inline-flex items-center space-x-2 text-xs text-gray-400 hover:text-white transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Operations Dashboard</span>
      </Link>

      {/* Header and Title */}
      <div className="space-y-4 border-b border-white/5 pb-8">
        <div className="flex items-center justify-between">
          <span className="px-2.5 py-1 rounded bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-semibold font-mono text-emerald-400 uppercase tracking-widest">
            {project.clientIndustry}
          </span>
          {isUnlocked && (
            <span className="flex items-center space-x-1 px-2.5 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/20 text-[9px] font-semibold text-emerald-400 font-mono">
              <Unlock className="h-3 w-3" />
              <span>Access Authorized</span>
            </span>
          )}
        </div>

        <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-tight">
          {project.title}
        </h1>

        <div className="text-sm text-gray-400 leading-relaxed font-normal max-w-2xl">
          {project.summary}
        </div>
      </div>

      {/* Stripe-style Layout: Problem, Strategy, Design, Tech, Results, Lessons */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
        
        {/* Left Side: Detail sections */}
        <div className="md:col-span-8 space-y-12">
          
          {/* Problem */}
          <div className="space-y-3">
            <h3 className="font-display font-bold text-lg text-white flex items-center space-x-2">
              <HelpCircle className="h-5 w-5 text-rose-400" />
              <span>The Problem</span>
            </h3>
            <p className="text-sm text-gray-300 leading-relaxed font-normal">
              {project.problem}
            </p>
          </div>

          {/* Strategy */}
          <div className="space-y-3">
            <h3 className="font-display font-bold text-lg text-white flex items-center space-x-2">
              <Cpu className="h-5 w-5 text-cyan-400" />
              <span>The Strategy</span>
            </h3>
            <p className="text-sm text-gray-300 leading-relaxed font-normal">
              {project.strategy}
            </p>
          </div>

          {/* Design */}
          <div className="space-y-3">
            <h3 className="font-display font-bold text-lg text-white flex items-center space-x-2">
              <LayoutGrid className="h-5 w-5 text-indigo-400" />
              <span>The Design</span>
            </h3>
            <p className="text-sm text-gray-300 leading-relaxed font-normal">
              {project.design}
            </p>
          </div>

          {/* Results */}
          <div className="space-y-3">
            <h3 className="font-display font-bold text-lg text-white flex items-center space-x-2">
              <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              <span>The Results</span>
            </h3>
            <p className="text-sm text-emerald-300 leading-relaxed font-medium">
              {project.results}
            </p>
          </div>

          {/* Lessons */}
          <div className="space-y-3">
            <h3 className="font-display font-bold text-lg text-white flex items-center space-x-2">
              <Lightbulb className="h-5 w-5 text-amber-400 animate-pulse" />
              <span>The Lessons</span>
            </h3>
            <p className="text-sm text-gray-300 leading-relaxed font-normal">
              {project.lessons}
            </p>
          </div>

        </div>

        {/* Right Side: Meta Sidebar */}
        <div className="md:col-span-4 space-y-6">
          
          {/* Outcome Metric Widget */}
          <div className="glass-panel rounded-2xl p-6 border border-emerald-500/10 bg-emerald-950/10">
            <div className="text-[10px] uppercase font-mono tracking-widest text-emerald-400 font-bold mb-1">
              Key Outcome
            </div>
            <div className="font-display font-extrabold text-3xl sm:text-4xl text-gradient-primary leading-none">
              {project.metric.value}
            </div>
            <div className="text-xs text-gray-400 font-semibold mt-1">
              {project.metric.label}
            </div>
          </div>

          {/* Tech Stack Widget */}
          <div className="glass-panel rounded-2xl p-6 border border-white/5 space-y-3">
            <h4 className="text-[10px] uppercase font-mono tracking-widest text-gray-500 font-bold">
              Tech Stack Implemented
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-1 rounded bg-white/5 border border-white/5 text-xs text-gray-300 font-mono"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Client Details Widget */}
          <div className="glass-panel rounded-2xl p-6 border border-white/5 space-y-3 text-xs font-mono">
            <h4 className="text-[10px] uppercase font-mono tracking-widest text-gray-500 font-bold">
              Deployment Specs
            </h4>
            <div className="space-y-1.5">
              <div>
                <span className="text-gray-500">Client:</span>{' '}
                <span className="text-white font-semibold">{project.clientName}</span>
              </div>
              <div>
                <span className="text-gray-500">Industry:</span>{' '}
                <span className="text-white font-semibold">{project.clientIndustry}</span>
              </div>
              <div>
                <span className="text-gray-500">Infrastructure:</span>{' '}
                <span className="text-emerald-400 font-semibold">Vite Static Edge</span>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
