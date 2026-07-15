import React from 'react';
import { Layout, Code, Activity, ListTodo } from 'lucide-react';

export const BehindScenes: React.FC = () => {
  return (
    <section className="py-24 border-t border-white/5 bg-white/[0.01]">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-white">
            Behind the Scenes
          </h2>
          <p className="text-sm text-gray-400">
            Real systems aren't magic. They're built on rigorous architecture mapping, clean structures, and strict task pipelines.
          </p>
        </div>

        {/* Authenticity Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Card 1: Node Wireframe Blueprint */}
          <div className="glass-panel rounded-2xl p-6 border border-white/5 space-y-4">
            <div className="flex items-center space-x-2 text-emerald-400">
              <Layout className="h-4 w-4" />
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-gray-300">System Wireframe Model</span>
            </div>
            <div className="h-48 rounded-xl border border-white/5 bg-black/40 flex flex-col justify-center p-4 space-y-2 relative overflow-hidden font-mono text-[9px]">
              <div className="absolute inset-0 bg-grid-line opacity-[0.02] pointer-events-none" />
              <div className="flex justify-between items-center border border-emerald-500/20 bg-emerald-950/20 px-3 py-1.5 rounded-lg text-emerald-400">
                <span>[Incoming Webhook]</span>
                <span className="text-[7px] uppercase bg-emerald-500 text-black px-1 rounded">200 OK</span>
              </div>
              <div className="h-4 border-l border-dashed border-gray-600 ml-6" />
              <div className="flex justify-between items-center border border-indigo-500/20 bg-indigo-950/20 px-3 py-1.5 rounded-lg text-indigo-400">
                <span>[AI Triage Parser]</span>
                <span className="text-[7px] uppercase bg-indigo-500 text-white px-1 rounded">Classifying</span>
              </div>
              <div className="h-4 border-l border-dashed border-gray-600 ml-6" />
              <div className="flex justify-between items-center border border-cyan-500/20 bg-cyan-950/20 px-3 py-1.5 rounded-lg text-cyan-400">
                <span>[Twilio Alert Gateway]</span>
                <span className="text-[7px] uppercase bg-cyan-500 text-black px-1 rounded">Dispatched</span>
              </div>
            </div>
          </div>

          {/* Card 2: Code Snippet Block */}
          <div className="glass-panel rounded-2xl p-6 border border-white/5 space-y-4">
            <div className="flex items-center space-x-2 text-cyan-400">
              <Code className="h-4 w-4" />
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-gray-300">Clean Dispatch Integration</span>
            </div>
            <div className="h-48 rounded-xl border border-white/5 bg-[#02050c] p-4 font-mono text-[10px] text-gray-400 overflow-y-auto no-scrollbar">
              <span className="text-emerald-400">async function</span> <span className="text-cyan-300">dispatchLead</span>(leadData) &#123;<br />
              &nbsp;&nbsp;<span className="text-indigo-400">const</span> response = <span className="text-emerald-400">await</span> openai.classify(leadData.desc);<br />
              &nbsp;&nbsp;<span className="text-gray-500">// Check if job requires urgent dispatch</span><br />
              &nbsp;&nbsp;<span className="text-indigo-400">if</span> (response.urgency === <span className="text-amber-300">'critical'</span>) &#123;<br />
              &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-emerald-400">await</span> twilio.sendSMS(&#123;<br />
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;to: tech.phone,<br />
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;body: <span className="text-amber-300">{"`Urgently dispatch to ${leadData.address}`"}</span><br />
              &nbsp;&nbsp;&nbsp;&nbsp;&#125;);<br />
              &nbsp;&nbsp;&#125;<br />
              &#125;
            </div>
          </div>

          {/* Card 3: Planning Board */}
          <div className="glass-panel rounded-2xl p-6 border border-white/5 space-y-4">
            <div className="flex items-center space-x-2 text-indigo-400">
              <ListTodo className="h-4 w-4" />
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-gray-300">Workflow Planning Matrix</span>
            </div>
            <div className="h-48 rounded-xl border border-white/5 bg-black/40 p-4 grid grid-cols-3 gap-3 font-mono text-[9px]">
              <div className="space-y-2">
                <div className="text-[10px] font-bold text-gray-500 border-b border-white/5 pb-1">TODO</div>
                <div className="bg-white/5 p-1.5 rounded border border-white/5 text-gray-400">Database setup</div>
                <div className="bg-white/5 p-1.5 rounded border border-white/5 text-gray-400">ROI model config</div>
              </div>
              <div className="space-y-2">
                <div className="text-[10px] font-bold text-cyan-400 border-b border-white/5 pb-1">TESTING</div>
                <div className="bg-cyan-950/20 p-1.5 rounded border border-cyan-500/10 text-cyan-300">Twilio SMS hook</div>
              </div>
              <div className="space-y-2">
                <div className="text-[10px] font-bold text-emerald-400 border-b border-white/5 pb-1">SHIPPED</div>
                <div className="bg-emerald-950/20 p-1.5 rounded border border-emerald-500/10 text-emerald-300">Vite template</div>
                <div className="bg-emerald-950/20 p-1.5 rounded border border-emerald-500/10 text-emerald-300">Design System</div>
              </div>
            </div>
          </div>

          {/* Card 4: Architecture Deployment */}
          <div className="glass-panel rounded-2xl p-6 border border-white/5 space-y-4">
            <div className="flex items-center space-x-2 text-purple-400">
              <Activity className="h-4 w-4" />
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-gray-300">Edge Deployment Logs</span>
            </div>
            <div className="h-48 rounded-xl border border-white/5 bg-[#02050c] p-4 font-mono text-[9px] text-gray-500 space-y-1 overflow-y-auto no-scrollbar">
              <div>[00:04:12] Initializing deployment build...</div>
              <div>[00:04:15] Checking files and dependencies integrity...</div>
              <div className="text-cyan-400">[00:04:19] Vite static compile success (1.24s)</div>
              <div>[00:04:22] Compressing index assets (32kb)</div>
              <div className="text-emerald-400">[00:04:25] Pushing to Vercel edge endpoints (100% operational)</div>
              <div className="text-emerald-400">[00:04:26] Lighthouse verify: Performance 100, SEO 100, Best Practice 100</div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
