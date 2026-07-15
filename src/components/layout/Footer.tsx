import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Send, ArrowUp, Sparkles } from 'lucide-react';
import { useCMS } from '../../cms/useCMS';

export const Footer: React.FC = () => {
  const { settings } = useCMS();
  const [messages, setMessages] = useState<{ sender: 'user' | 'mrb'; text: string }[]>([
    { sender: 'mrb', text: 'Hi, I\'m MRB\'s system double. Ask me how I build digital assets for trade operations.' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userText = input;
    setMessages((prev) => [...prev, { sender: 'user', text: userText }]);
    setInput('');
    setIsTyping(true);

    // Simulate AI response logic
    setTimeout(() => {
      let aiResponse = "I build digital systems that automate trade operations. What specific booking or lead conversion pipeline are you looking to optimize?";
      const lower = userText.toLowerCase();

      if (lower.includes('roof') || lower.includes('plumb') || lower.includes('hvac') || lower.includes('service')) {
        aiResponse = "For home services, I build geographical dispatch systems linked to automated SMS triggers. When a lead arrives, technicians receive proximity routing coordinates inside 45 seconds.";
      } else if (lower.includes('speed') || lower.includes('slow') || lower.includes('perf') || lower.includes('load')) {
        aiResponse = "Performance is direct conversion. Standard agency sites load in 4+ seconds. My edge-cached static React architectures render in under 0.8 seconds, eliminating local attic 3G bounce rates.";
      } else if (lower.includes('ai') || lower.includes('llm') || lower.includes('gpt')) {
        aiResponse = "AI should not write generic blogs. I utilize AI for lead qualification: parsing client messages to evaluate urgency, and scheduling callbacks without manual dispatcher triage.";
      } else if (lower.includes('price') || lower.includes('cost') || lower.includes('hire') || lower.includes('pay')) {
        aiResponse = "I do not build generic $1,000 websites. I partner on business infrastructure. Engagements are outcome-based, tied directly to the scale and volume of jobs we automate.";
      } else if (lower.includes('stack') || lower.includes('tech') || lower.includes('code')) {
        aiResponse = "My default stack uses Vite React, Tailwind CSS, Supabase PostgreSQL, n8n, and Twilio gateways. We decouple presentation from content to ensure you own a true SaaS asset.";
      } else if (lower.includes('invest') || lower.includes('deck') || lower.includes('vision') || lower.includes('company')) {
        aiResponse = "My long-term vision is building MRB into a unified middleware operating system for trade networks, scaling beyond client services into licensed growth assets.";
      }

      setMessages((prev) => [...prev, { sender: 'mrb', text: aiResponse }]);
      setIsTyping(false);
    }, 900);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative mt-24 border-t border-white/5 bg-bg-darker pt-16 pb-12">
      {/* Glow asset */}
      <div className="absolute top-0 left-1/3 -translate-y-1/2 h-[300px] w-[500px] rounded-full bg-emerald-500/5 blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Branding Column */}
        <div className="lg:col-span-4 space-y-4">
          <Link to="/" className="flex items-center space-x-2">
            <div className="h-5 w-5 rounded bg-gradient-primary" />
            <span className="font-display font-bold text-lg tracking-wider text-white">
              mrb<span className="text-emerald-400">.life</span>
            </span>
          </Link>
          <p className="text-sm text-gray-400 leading-relaxed">
            Founder. Systems Architect. Growth Engineer.<br />
            Designing digital infrastructure for high-performing home service businesses.
          </p>
          <div className="flex space-x-4 text-xs text-gray-500 pt-2">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">GitHub</a>
            <span>•</span>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors">LinkedIn</a>
            <span>•</span>
            <a href={`mailto:${settings?.contactEmail}`} className="hover:text-white transition-colors">Email</a>
          </div>
        </div>

        {/* Sitemap Links */}
        <div className="lg:col-span-3 grid grid-cols-2 gap-4">
          <div>
            <h4 className="text-xs font-semibold text-gray-400 tracking-wider uppercase mb-3">Platform</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/strategy-lab" className="text-gray-400 hover:text-white transition-colors">Strategy Lab</Link></li>
              <li><Link to="/playbooks" className="text-gray-400 hover:text-white transition-colors">Playbooks</Link></li>
              <li><Link to="/deck" className="text-gray-400 hover:text-white transition-colors">Investor OS</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-semibold text-gray-400 tracking-wider uppercase mb-3">About</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/now" className="text-gray-400 hover:text-white transition-colors">Now</Link></li>
              <li><Link to="/media" className="text-gray-400 hover:text-white transition-colors">Media Kit</Link></li>
              <li><Link to="/admin" className="text-gray-400 hover:text-white transition-colors">Portal Admin</Link></li>
            </ul>
          </div>
        </div>

        {/* AI Layer: Ask MRB */}
        <div className="lg:col-span-5 flex flex-col">
          <div className="glass-panel rounded-2xl p-4 flex flex-col h-[280px] shadow-lg">
            <div className="flex items-center space-x-2 border-b border-white/5 pb-2 mb-2">
              <Sparkles className="h-4 w-4 text-emerald-400 animate-pulse" />
              <span className="text-xs font-semibold text-white">Ask MRB OS Double</span>
            </div>
            
            {/* Message log */}
            <div className="flex-1 overflow-y-auto space-y-2.5 p-1 no-scrollbar text-xs">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-xl px-3 py-2 leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-emerald-500/20 text-emerald-100 border border-emerald-500/10'
                        : 'bg-white/5 text-gray-300 border border-white/5'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white/5 border border-white/5 text-gray-400 rounded-xl px-3 py-2 flex items-center space-x-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="h-1.5 w-1.5 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="h-1.5 w-1.5 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}
            </div>

            {/* Input form */}
            <form onSubmit={handleSendMessage} className="mt-2 flex space-x-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about my speed, AI, or stack..."
                className="flex-1 bg-white/[0.03] border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500 transition-colors"
              />
              <button
                type="submit"
                className="p-2 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-black transition-colors cursor-pointer"
              >
                <Send className="h-3 w-3" />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Underline Copyright & Scrolltop */}
      <div className="max-w-6xl mx-auto px-6 mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 space-y-4 sm:space-y-0">
        <span>{settings?.footerText || '© 2026 MRB. Life is systems.'}</span>
        <button
          onClick={scrollToTop}
          className="flex items-center space-x-1.5 py-1.5 px-3 rounded-lg border border-white/5 hover:border-white/10 hover:text-white transition-all cursor-pointer"
        >
          <span>Back to Top</span>
          <ArrowUp className="h-3 w-3" />
        </button>
      </div>
    </footer>
  );
};
