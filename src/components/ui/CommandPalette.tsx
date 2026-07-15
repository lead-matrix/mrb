import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, FileText, Briefcase, Zap, Shield, HelpCircle, FileDown } from 'lucide-react';
import { useCMS } from '../../cms/useCMS';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose }) => {
  const [search, setSearch] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const { projects, playbooks } = useCMS();
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);

  // Toggle command palette on keyboard shortcut Ctrl+K
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setSelectedIndex(0);
    }
  }, [isOpen]);

  // Combine items to search
  const baseItems = [
    { name: 'Strategy Lab', type: 'page', path: '/strategy-lab', icon: Zap, category: 'Main Pages' },
    { name: 'Playbooks index', type: 'page', path: '/playbooks', icon: FileText, category: 'Main Pages' },
    { name: 'Now (Derek Sivers style)', type: 'page', path: '/now', icon: HelpCircle, category: 'Main Pages' },
    { name: 'Media Kit', type: 'page', path: '/media', icon: FileDown, category: 'Main Pages' },
    { name: 'Investor Deck', type: 'page', path: '/deck', icon: Shield, category: 'Main Pages' },
    { name: 'Admin CMS Portal', type: 'page', path: '/admin', icon: Shield, category: 'Main Pages' }
  ];

  const searchItems = [
    ...baseItems,
    ...projects.map((p) => ({
      name: p.title,
      type: 'project',
      path: `/cases/${p.slug}`,
      icon: Briefcase,
      category: p.isPasswordProtected ? 'NDA Protected Case Studies' : 'Public Case Studies'
    })),
    ...playbooks.map((b) => ({
      name: b.title,
      type: 'playbook',
      path: `/playbooks/${b.slug}`,
      icon: FileText,
      category: 'Playbooks'
    }))
  ];

  const filteredItems = searchItems.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()) ||
    item.category.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % Math.max(1, filteredItems.length));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + filteredItems.length) % Math.max(1, filteredItems.length));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredItems[selectedIndex]) {
          navigate(filteredItems[selectedIndex].path);
          onClose();
          setSearch('');
        }
      } else if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, selectedIndex, filteredItems]);

  const handleItemClick = (path: string) => {
    navigate(path);
    onClose();
    setSearch('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh]">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Palette Box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -10 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-xl mx-4 glass-panel-elevated rounded-2xl overflow-hidden shadow-2xl z-10"
          >
            {/* Search Input */}
            <div className="flex items-center px-4 py-3 border-b border-white/5 bg-white/[0.01]">
              <Search className="h-4 w-4 text-gray-400 mr-3" />
              <input
                ref={inputRef}
                type="text"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setSelectedIndex(0);
                }}
                placeholder="Search case studies, playbooks, pages..."
                className="w-full bg-transparent border-none outline-none text-sm text-white placeholder-gray-500 py-1"
              />
              <kbd className="px-1.5 py-0.5 rounded bg-gray-900 border border-white/10 text-[9px] text-gray-500">ESC</kbd>
            </div>

            {/* Results list */}
            <div className="max-h-[350px] overflow-y-auto p-2 space-y-1">
              {filteredItems.length === 0 ? (
                <div className="py-6 text-center text-sm text-gray-500">No results found for "{search}"</div>
              ) : (
                filteredItems.map((item, idx) => {
                  const Icon = item.icon;
                  const isSelected = idx === selectedIndex;
                  return (
                    <button
                      key={idx}
                      onClick={() => handleItemClick(item.path)}
                      className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-left transition-colors cursor-pointer ${
                        isSelected ? 'bg-white/5 text-white' : 'text-gray-400 hover:text-white hover:bg-white/[0.01]'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <Icon className={`h-4 w-4 ${isSelected ? 'text-emerald-400' : 'text-gray-500'}`} />
                        <div>
                          <div className="text-xs font-semibold">{item.name}</div>
                          <div className="text-[10px] text-gray-500 mt-0.5">{item.category}</div>
                        </div>
                      </div>
                      <kbd className={`text-[10px] px-1.5 py-0.5 rounded bg-gray-900 border border-white/5 ${isSelected ? 'text-white border-white/10' : 'text-gray-600'}`}>
                        Enter
                      </kbd>
                    </button>
                  );
                })
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
