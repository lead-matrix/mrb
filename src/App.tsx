import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CMSContextProvider } from './cms/useCMS';
import { Splash } from './components/layout/Splash';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { CommandPalette } from './components/ui/CommandPalette';
import { TerminalEasterEgg } from './components/ui/TerminalEasterEgg';

// Pages
import { Home } from './pages/Home';
import { StrategyLab } from './pages/StrategyLab';
import { Now } from './pages/Now';
import { MediaKit } from './pages/MediaKit';
import { InvestorDeck } from './pages/InvestorDeck';
import { Playbooks } from './pages/Playbooks';
import { PlaybookDetail } from './pages/PlaybookDetail';
import { CaseDetail } from './pages/CaseDetail';
import { AdminPortal } from './pages/AdminPortal';

function App() {
  const [searchOpen, setSearchOpen] = useState(false);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [konamiIdx, setKonamiIdx] = useState(0);

  // Konami code sequence: Up Up Down Down Left Right Left Right B A
  const konamiSequence = [
    'ArrowUp', 'ArrowUp',
    'ArrowDown', 'ArrowDown',
    'ArrowLeft', 'ArrowRight',
    'ArrowLeft', 'ArrowRight',
    'b', 'a'
  ];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Command palette shortcut Ctrl+K
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }

      // Konami detector
      const key = e.key;
      const expectedKey = konamiSequence[konamiIdx];

      if (key.toLowerCase() === expectedKey.toLowerCase()) {
        const nextIdx = konamiIdx + 1;
        if (nextIdx === konamiSequence.length) {
          setTerminalOpen(true);
          setKonamiIdx(0);
        } else {
          setKonamiIdx(nextIdx);
        }
      } else {
        // Reset if key is wrong, unless it matches the first key in the sequence
        setKonamiIdx(key === konamiSequence[0] ? 1 : 0);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [konamiIdx]);

  return (
    <CMSContextProvider>
      <Router>
        {/* Loading Screen */}
        <Splash />

        {/* Floating Header */}
        <Navbar
          onSearchClick={() => setSearchOpen(true)}
          onTerminalClick={() => setTerminalOpen(true)}
        />

        {/* Main Content Layout Container */}
        <main className="min-h-[85vh]">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/strategy-lab" element={<StrategyLab />} />
            <Route path="/now" element={<Now />} />
            <Route path="/media" element={<MediaKit />} />
            <Route path="/deck" element={<InvestorDeck />} />
            <Route path="/playbooks" element={<Playbooks />} />
            <Route path="/playbooks/:slug" element={<PlaybookDetail />} />
            <Route path="/cases/:slug" element={<CaseDetail />} />
            <Route path="/admin" element={<AdminPortal />} />
          </Routes>
        </main>

        {/* Global Footer */}
        <Footer />

        {/* Command Palette Overlay */}
        <CommandPalette
          isOpen={searchOpen}
          onClose={() => setSearchOpen(false)}
        />

        {/* Terminal Easter Egg Console */}
        <TerminalEasterEgg
          isOpen={terminalOpen}
          onClose={() => setTerminalOpen(false)}
        />
      </Router>
    </CMSContextProvider>
  );
}

export default App;
