import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, Calendar } from 'lucide-react';
import { useCMS } from '../cms/useCMS';

export const PlaybookDetail: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { playbooks } = useCMS();

  const playbook = playbooks.find((b) => b.slug === slug);

  if (!playbook) {
    return (
      <div className="max-w-2xl mx-auto px-6 pt-32 pb-24 text-center space-y-4">
        <h1 className="font-display font-bold text-2xl text-white">Playbook Not Found</h1>
        <p className="text-sm text-gray-400">The requested playbook article does not exist or has been archived.</p>
        <Link to="/playbooks" className="text-emerald-400 font-bold hover:underline">Back to Playbooks</Link>
      </div>
    );
  }

  return (
    <article className="max-w-3xl mx-auto px-6 pt-32 pb-24 space-y-8">
      
      {/* Back button */}
      <Link
        to="/playbooks"
        className="inline-flex items-center space-x-2 text-xs text-gray-400 hover:text-white transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Playbooks</span>
      </Link>

      {/* Meta Headers */}
      <div className="space-y-4 border-b border-white/5 pb-8">
        <span className="px-2.5 py-1 rounded bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-semibold font-mono text-emerald-400 uppercase tracking-widest">
          {playbook.category}
        </span>
        
        <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-white tracking-tight leading-tight">
          {playbook.title}
        </h1>

        <div className="flex items-center space-x-4 text-xs text-gray-500 font-mono">
          <span className="flex items-center space-x-1">
            <Calendar className="h-3.5 w-3.5" />
            <span>{playbook.date}</span>
          </span>
          <span className="flex items-center space-x-1">
            <Clock className="h-3.5 w-3.5" />
            <span>{playbook.readTime}</span>
          </span>
        </div>
      </div>

      {/* Body content */}
      <div className="text-gray-300 space-y-6 leading-relaxed text-base whitespace-pre-wrap font-sans font-normal max-w-none">
        {playbook.content}
      </div>

    </article>
  );
};
