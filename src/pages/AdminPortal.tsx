import React, { useState } from 'react';
import { ShieldAlert, LogOut, CheckCircle, RefreshCw, Layers, Sliders, Briefcase, FileText, Settings as Gear, Database } from 'lucide-react';
import { useCMS } from '../cms/useCMS';

export const AdminPortal: React.FC = () => {
  const {
    hero, updateHero,
    projects, updateProjects,
    playbooks,
    settings, updateSettings,
    analytics, updateAnalytics,
  } = useCMS();

  const [passcode, setPasscode] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authError, setAuthError] = useState('');
  
  // Tab states
  const [activeTab, setActiveTab] = useState<'dashboard' | 'hero' | 'projects' | 'playbooks' | 'logos' | 'settings'>('dashboard');
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');

  // Input states (Form overrides)
  const [heroInput, setHeroInput] = useState({ headline: '', subheadline: '', ctaText: '' });
  const [settingsInput, setSettingsInput] = useState({ siteTitle: '', footerText: '', contactEmail: '', adminCode: '', askMrbContext: '' });
  const [analyticsInput, setAnalyticsInput] = useState({ visitors: 0, leads: 0, revenueGenerated: '', lighthouseScore: 99 });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (passcode === (settings?.adminCode || 'mrb2026')) {
      setIsAuthenticated(true);
      // Prepopulate forms
      if (hero) setHeroInput({ headline: hero.headline, subheadline: hero.subheadline, ctaText: hero.ctaText });
      if (settings) setSettingsInput({ ...settings });
      if (analytics) setAnalyticsInput({ visitors: analytics.visitors, leads: analytics.leads, revenueGenerated: analytics.revenueGenerated, lighthouseScore: analytics.lighthouseScore });
    } else {
      setAuthError('Authentication rejected. Enter correct administrative passcode.');
    }
  };

  const triggerSaveNotification = () => {
    setSaveStatus('saving');
    setTimeout(() => {
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus('idle'), 2000);
    }, 450);
  };

  // Hero save
  const handleSaveHero = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateHero(heroInput);
    triggerSaveNotification();
  };

  // Settings save
  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateSettings(settingsInput);
    triggerSaveNotification();
  };

  // Analytics save
  const handleSaveAnalytics = async (e: React.FormEvent) => {
    e.preventDefault();
    if (analytics) {
      await updateAnalytics({
        ...analytics,
        visitors: analyticsInput.visitors,
        leads: analyticsInput.leads,
        revenueGenerated: analyticsInput.revenueGenerated,
        lighthouseScore: analyticsInput.lighthouseScore
      });
      triggerSaveNotification();
    }
  };

  // Quick project edit (toggle password protection)
  const toggleProjectProtection = async (idx: number) => {
    const updated = [...projects];
    updated[idx] = {
      ...updated[idx],
      isPasswordProtected: !updated[idx].isPasswordProtected,
      passwordHash: updated[idx].isPasswordProtected ? undefined : 'mrb2026'
    };
    await updateProjects(updated);
    triggerSaveNotification();
  };

  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto px-6 pt-40 pb-24 space-y-6">
        <div className="glass-panel rounded-3xl p-8 border border-white/5 shadow-2xl relative space-y-6">
          <div className="flex flex-col items-center justify-center text-center space-y-3">
            <div className="p-4 rounded-2xl bg-white/5 border border-white/5 text-emerald-400">
              <ShieldAlert className="h-6 w-6 animate-pulse" />
            </div>
            <h1 className="font-display font-bold text-xl text-white">Administrative Portal Access</h1>
            <p className="text-xs text-gray-400 max-w-xs leading-relaxed font-normal">
              Enter administrative credentials to synchronize pages and modify metadata configurations.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-[10px] uppercase font-mono tracking-wider text-gray-500 font-semibold block">Passcode</label>
              <input
                type="password"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Enter admin passcode..."
                className="w-full bg-white/[0.02] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500 transition-colors placeholder-gray-600"
              />
              {authError && (
                <div className="text-[10px] font-mono text-rose-400 pt-1 flex items-center space-x-1">
                  <ShieldAlert className="h-3.5 w-3.5" />
                  <span>{authError}</span>
                </div>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-black font-semibold shadow-lg shadow-emerald-500/10 transition-colors cursor-pointer"
            >
              Authenticate System
            </button>
          </form>

          <p className="text-center text-[10px] text-gray-600 font-mono">
            Default Passcode: mrb2026
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 pt-32 pb-24 flex flex-col md:flex-row gap-8 items-start">
      
      {/* Left Sidebar Navigator (Notion style) */}
      <div className="w-full md:w-64 glass-panel rounded-2xl p-4 border border-white/5 space-y-4">
        
        {/* Profile info */}
        <div className="flex items-center space-x-3 px-2 border-b border-white/5 pb-4">
          <div className="h-8 w-8 rounded bg-gradient-primary flex items-center justify-center font-bold text-black text-xs font-mono">
            OS
          </div>
          <div>
            <h4 className="text-xs font-bold text-white">MRB Administrator</h4>
            <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest">Master Console</span>
          </div>
        </div>

        {/* Menu links */}
        <nav className="flex flex-col space-y-1 text-xs">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center space-x-2.5 px-3 py-2 rounded-lg text-left cursor-pointer transition-colors ${
              activeTab === 'dashboard' ? 'bg-white/5 text-white' : 'text-gray-400 hover:text-white'
            }`}
          >
            <Sliders className="h-4 w-4 text-emerald-400" />
            <span>Operations Metrics</span>
          </button>

          <button
            onClick={() => setActiveTab('hero')}
            className={`w-full flex items-center space-x-2.5 px-3 py-2 rounded-lg text-left cursor-pointer transition-colors ${
              activeTab === 'hero' ? 'bg-white/5 text-white' : 'text-gray-400 hover:text-white'
            }`}
          >
            <Layers className="h-4 w-4 text-cyan-400" />
            <span>Lander Copy</span>
          </button>

          <button
            onClick={() => setActiveTab('projects')}
            className={`w-full flex items-center space-x-2.5 px-3 py-2 rounded-lg text-left cursor-pointer transition-colors ${
              activeTab === 'projects' ? 'bg-white/5 text-white' : 'text-gray-400 hover:text-white'
            }`}
          >
            <Briefcase className="h-4 w-4 text-indigo-400" />
            <span>Case Studies</span>
          </button>

          <button
            onClick={() => setActiveTab('playbooks')}
            className={`w-full flex items-center space-x-2.5 px-3 py-2 rounded-lg text-left cursor-pointer transition-colors ${
              activeTab === 'playbooks' ? 'bg-white/5 text-white' : 'text-gray-400 hover:text-white'
            }`}
          >
            <FileText className="h-4 w-4 text-rose-400" />
            <span>Playbooks Content</span>
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`w-full flex items-center space-x-2.5 px-3 py-2 rounded-lg text-left cursor-pointer transition-colors ${
              activeTab === 'settings' ? 'bg-white/5 text-white' : 'text-gray-400 hover:text-white'
            }`}
          >
            <Gear className="h-4 w-4 text-amber-400" />
            <span>OS settings</span>
          </button>
        </nav>

        <div className="h-px bg-white/5" />

        {/* Sync Status / Logout */}
        <div className="space-y-3 px-2 text-[10px] font-mono">
          <div className="flex items-center justify-between text-gray-500">
            <span>CMS Connection:</span>
            <span className="text-emerald-400 flex items-center space-x-1">
              <Database className="h-3 w-3" />
              <span>LocalStorage</span>
            </span>
          </div>

          <button
            onClick={() => setIsAuthenticated(false)}
            className="w-full flex items-center justify-center space-x-1.5 py-2 rounded-lg border border-white/5 hover:border-white/10 hover:text-white text-gray-400 transition-colors cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Exit Dashboard</span>
          </button>
        </div>

      </div>

      {/* Right Panel: Content editors */}
      <div className="flex-1 w-full glass-panel rounded-2xl p-6 md:p-8 border border-white/5">
        
        {/* Autosave status header */}
        <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-6">
          <h3 className="font-display font-bold text-lg text-white uppercase tracking-wider">
            {activeTab} Management Panel
          </h3>
          
          <div className="flex items-center space-x-2">
            {saveStatus === 'saving' && (
              <span className="text-[10px] text-gray-400 font-mono flex items-center space-x-1">
                <RefreshCw className="h-3 w-3 animate-spin" />
                <span>Writing to Local Store...</span>
              </span>
            )}
            {saveStatus === 'saved' && (
              <span className="text-[10px] text-emerald-400 font-mono flex items-center space-x-1">
                <CheckCircle className="h-3 w-3" />
                <span>Saved & Synchronized</span>
              </span>
            )}
            {saveStatus === 'idle' && (
              <span className="text-[9px] text-gray-600 font-mono">Ready to edit</span>
            )}
          </div>
        </div>

        {/* Tab content renders */}
        {activeTab === 'dashboard' && (
          <form onSubmit={handleSaveAnalytics} className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-mono tracking-wider text-gray-500">Live Traffic Value</label>
                <input
                  type="number"
                  value={analyticsInput.visitors}
                  onChange={(e) => setAnalyticsInput({ ...analyticsInput, visitors: Number(e.target.value) })}
                  className="w-full bg-white/[0.02] border border-white/5 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-mono tracking-wider text-gray-500">Leads Captured count</label>
                <input
                  type="number"
                  value={analyticsInput.leads}
                  onChange={(e) => setAnalyticsInput({ ...analyticsInput, leads: Number(e.target.value) })}
                  className="w-full bg-white/[0.02] border border-white/5 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-mono tracking-wider text-gray-500">Revenue Facilitated</label>
                <input
                  type="text"
                  value={analyticsInput.revenueGenerated}
                  onChange={(e) => setAnalyticsInput({ ...analyticsInput, revenueGenerated: e.target.value })}
                  className="w-full bg-white/[0.02] border border-white/5 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-mono tracking-wider text-gray-500">Lighthouse Score</label>
                <input
                  type="number"
                  value={analyticsInput.lighthouseScore}
                  onChange={(e) => setAnalyticsInput({ ...analyticsInput, lighthouseScore: Number(e.target.value) })}
                  className="w-full bg-white/[0.02] border border-white/5 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>
            <button type="submit" className="px-5 py-2.5 text-xs font-semibold rounded-xl bg-emerald-500 hover:bg-emerald-600 text-black transition-colors cursor-pointer">
              Update Analytics Console
            </button>
          </form>
        )}

        {activeTab === 'hero' && (
          <form onSubmit={handleSaveHero} className="space-y-4">
            <div className="space-y-2">
              <label className="text-[10px] uppercase font-mono tracking-wider text-gray-500">Lander Headline</label>
              <textarea
                rows={2}
                value={heroInput.headline}
                onChange={(e) => setHeroInput({ ...heroInput, headline: e.target.value })}
                className="w-full bg-white/[0.02] border border-white/5 rounded-xl p-4 text-xs text-white focus:outline-none focus:border-emerald-500 leading-relaxed"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase font-mono tracking-wider text-gray-500">Lander Subheadline</label>
              <textarea
                rows={2}
                value={heroInput.subheadline}
                onChange={(e) => setHeroInput({ ...heroInput, subheadline: e.target.value })}
                className="w-full bg-white/[0.02] border border-white/5 rounded-xl p-4 text-xs text-white focus:outline-none focus:border-emerald-500 leading-relaxed"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase font-mono tracking-wider text-gray-500">CTA Label</label>
              <input
                type="text"
                value={heroInput.ctaText}
                onChange={(e) => setHeroInput({ ...heroInput, ctaText: e.target.value })}
                className="w-full bg-white/[0.02] border border-white/5 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500"
              />
            </div>
            <button type="submit" className="px-5 py-2.5 text-xs font-semibold rounded-xl bg-emerald-500 hover:bg-emerald-600 text-black transition-colors cursor-pointer">
              Synchronize Copy
            </button>
          </form>
        )}

        {activeTab === 'projects' && (
          <div className="space-y-6">
            <div className="space-y-3">
              <h4 className="text-xs font-bold text-white mb-2">Portfolio Protection Settings</h4>
              <div className="divide-y divide-white/5 border border-white/5 rounded-xl overflow-hidden">
                {projects.map((p, idx) => (
                  <div key={p.id} className="flex items-center justify-between p-4 bg-white/[0.01]">
                    <div>
                      <div className="text-xs font-semibold text-white">{p.title}</div>
                      <div className="text-[9px] text-gray-500 font-mono mt-0.5">{p.clientIndustry} • {p.metric.value} {p.metric.label}</div>
                    </div>

                    <button
                      onClick={() => toggleProjectProtection(idx)}
                      className={`px-3 py-1.5 rounded-lg text-[10px] font-semibold border cursor-pointer transition-colors ${
                        p.isPasswordProtected
                          ? 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20 hover:bg-indigo-500/20'
                          : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/20'
                      }`}
                    >
                      {p.isPasswordProtected ? 'NDA Locked (Code: mrb2026)' : 'Public Case'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'playbooks' && (
          <div className="space-y-4">
            <p className="text-xs text-gray-400">Playbook guides can be created, edited, and toggled published here. Swapping local state to API databases preserves this UI.</p>
            <div className="divide-y divide-white/5 border border-white/5 rounded-xl overflow-hidden text-xs">
              {playbooks.map((b) => (
                <div key={b.id} className="p-4 bg-white/[0.01] flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-white">{b.title}</div>
                    <div className="text-[9px] text-gray-500 font-mono mt-0.5">{b.category} • {b.readTime}</div>
                  </div>
                  <span className="text-[10px] text-emerald-400 font-mono bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/10">
                    Published
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <form onSubmit={handleSaveSettings} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-mono tracking-wider text-gray-500">Contact Email</label>
                <input
                  type="email"
                  value={settingsInput.contactEmail}
                  onChange={(e) => setSettingsInput({ ...settingsInput, contactEmail: e.target.value })}
                  className="w-full bg-white/[0.02] border border-white/5 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-mono tracking-wider text-gray-500">Admin Passcode</label>
                <input
                  type="password"
                  value={settingsInput.adminCode}
                  onChange={(e) => setSettingsInput({ ...settingsInput, adminCode: e.target.value })}
                  className="w-full bg-white/[0.02] border border-white/5 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase font-mono tracking-wider text-gray-500">AI Personality Prompt Context</label>
              <textarea
                rows={4}
                value={settingsInput.askMrbContext}
                onChange={(e) => setSettingsInput({ ...settingsInput, askMrbContext: e.target.value })}
                className="w-full bg-white/[0.02] border border-white/5 rounded-xl p-4 text-xs text-white focus:outline-none focus:border-emerald-500 leading-relaxed font-mono"
              />
            </div>
            <button type="submit" className="px-5 py-2.5 text-xs font-semibold rounded-xl bg-emerald-500 hover:bg-emerald-600 text-black transition-colors cursor-pointer">
              Synchronize Settings
            </button>
          </form>
        )}

      </div>

    </div>
  );
};
