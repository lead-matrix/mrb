import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Terminal, Search } from 'lucide-react';

interface NavbarProps {
  onSearchClick: () => void;
  onTerminalClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onSearchClick, onTerminalClick }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Strategy Lab', path: '/strategy-lab' },
    { name: 'Playbooks', path: '/playbooks' },
    { name: 'Now', path: '/now' },
    { name: 'Media Kit', path: '/media' },
    { name: 'Investors', path: '/deck' }
  ];

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-40 w-[95%] max-w-6xl rounded-2xl transition-all duration-300 ${
          scrolled ? 'glass-panel shadow-2xl py-3' : 'bg-transparent py-5 border-transparent'
        }`}
        style={{ border: scrolled ? undefined : '1px solid transparent' }}
      >
        <div className="px-6 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <img src="/logo.jpg" alt="MRB Logo" className="h-6 w-6 rounded-full border border-white/10 group-hover:rotate-12 transition-transform duration-300" />
            <span className="font-display font-bold text-lg tracking-wider text-white">
              mrb<span className="text-emerald-400">.life</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className={`relative px-4 py-2 text-sm rounded-lg font-medium transition-colors duration-300 ${
                  isActive(item.path)
                    ? 'text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {isActive(item.path) && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute inset-0 bg-white/5 border border-white/10 rounded-lg -z-10"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                {item.name}
              </Link>
            ))}
          </div>

          {/* Utility Buttons */}
          <div className="hidden md:flex items-center space-x-3">
            {/* Search CMD + K trigger */}
            <button
              onClick={onSearchClick}
              className="flex items-center space-x-2 px-3 py-1.5 rounded-lg border border-white/10 hover:border-white/20 bg-white/[0.02] hover:bg-white/[0.05] text-xs text-gray-400 hover:text-white transition-all cursor-pointer"
            >
              <Search className="h-3.5 w-3.5" />
              <span>Search</span>
              <kbd className="px-1.5 py-0.5 rounded bg-gray-900 border border-white/10 text-[10px]">Ctrl K</kbd>
            </button>

            {/* Terminal Trigger */}
            <button
              onClick={onTerminalClick}
              className="p-2 rounded-lg border border-white/10 hover:border-white/20 bg-white/[0.02] hover:bg-white/[0.05] text-gray-400 hover:text-white transition-colors cursor-pointer"
              title="Open Developer OS Terminal"
            >
              <Terminal className="h-4 w-4" />
            </button>

            {/* Admin Portal */}
            <Link
              to="/admin"
              className="px-4 py-2 text-xs font-semibold rounded-lg bg-white text-black hover:bg-gray-200 transition-colors"
            >
              Portal
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden items-center space-x-3">
            <button
              onClick={onSearchClick}
              className="p-2 rounded-lg border border-white/10 text-gray-400 hover:text-white cursor-pointer"
            >
              <Search className="h-4 w-4" />
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg border border-white/10 text-gray-400 hover:text-white cursor-pointer"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-4 top-20 z-40 md:hidden glass-panel rounded-2xl p-6 shadow-2xl flex flex-col space-y-4"
          >
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`py-2 px-3 rounded-lg text-base font-medium transition-colors ${
                  isActive(item.path)
                    ? 'bg-white/10 text-white'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {item.name}
              </Link>
            ))}
            <div className="h-px bg-white/10" />
            <div className="flex items-center justify-between">
              <button
                onClick={() => {
                  setIsOpen(false);
                  onTerminalClick();
                }}
                className="flex items-center space-x-2 py-2 px-3 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 text-sm cursor-pointer"
              >
                <Terminal className="h-4 w-4" />
                <span>Developer OS Terminal</span>
              </button>
              <Link
                to="/admin"
                onClick={() => setIsOpen(false)}
                className="py-2 px-4 text-center text-xs font-semibold rounded-lg bg-white text-black hover:bg-gray-200"
              >
                Admin Portal
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
