import React, { useState, useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navigation } from './components/Navigation';
import { SecureAuthModal } from './components/SecureAuthModal';

// Pages import
import { Home } from './pages/Home';
import { Explore } from './pages/Explore';
import { Evoverse } from './pages/Evoverse';
import { About } from './pages/About';
import { SavedItems } from './pages/SavedItems';
import { StudentDashboard } from './pages/StudentDashboard';
import { OrganizerDashboard } from './pages/OrganizerDashboard';
import { AdminPanel } from './pages/AdminPanel';

import { motion, AnimatePresence } from 'motion/react';

function EventiaAppContent() {
  const { 
    view, 
    setView, 
    currentUser, 
    authModalOpen, 
    setAuthModalOpen, 
    setAuthModalTab 
  } = useApp();

  // Navigation Filter presets
  const [exploreCategoryPreset, setExploreCategoryPreset] = useState<string>('');
  const [exploreSearchPreset, setExploreSearchPreset] = useState<string>('');
  const [selectedEventId, setSelectedEventId] = useState<string>('');
  const [selectedOppId, setSelectedOppId] = useState<string>('');

  // Authentication-first gate enforcement
  // Whenever the active view changes: if the view is NOT 'home', and there is no currentUser,
  // revert immediately back to 'home' and trigger the login modal!
  useEffect(() => {
    if (view !== 'home' && !currentUser) {
      setView('home');
      setAuthModalTab('login');
      setAuthModalOpen(true);
    }
  }, [view, currentUser, setView, setAuthModalOpen, setAuthModalTab]);

  const handleSetCategoryAndNavigate = (category: string) => {
    setExploreCategoryPreset(category);
    setView('explore');
  };

  const handleSetSearchAndNavigate = (search: string) => {
    setExploreSearchPreset(search);
    setView('explore');
  };

  const handleClearCategoryPreset = () => {
    setExploreCategoryPreset('');
  };

  const currentYear = new Date().getFullYear();

  return (
    <div className="bg-bg-brand text-text-brand font-sans min-h-screen flex flex-col justify-between transition-colors duration-500">
      
      {/* 1. Global Navigation Bar */}
      <Navigation 
        currentView={view}
        onSetView={setView} 
        onSetCategoryFilter={handleSetCategoryAndNavigate} 
      />

      {/* 2. Primary Sub-View Router */}
      <main className="flex-grow">
        <AnimatePresence mode="wait">
          <motion.div
            key={view}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
          >
            {(() => {
              switch (view) {
                case 'home':
                  return (
                    <Home 
                      onSetView={setView} 
                      onSetCategoryFilter={handleSetCategoryAndNavigate} 
                      onSetSearchFilter={handleSetSearchAndNavigate}
                    />
                  );
                case 'explore':
                  return (
                    <Explore 
                      initialFilterCategory={exploreCategoryPreset} 
                      onClearCategoryFilter={handleClearCategoryPreset}
                      initialSearchText={exploreSearchPreset}
                      onClearSearchText={() => setExploreSearchPreset('')}
                    />
                  );
                case 'evoverse':
                  return <Evoverse />;
                case 'about':
                  return <About />;
                case 'saved-items':
                  return (
                    <SavedItems 
                      onSetView={setView} 
                      onSelectEvent={setSelectedEventId}
                      onSelectOpp={setSelectedOppId}
                    />
                  );
                case 'student-dashboard':
                  return <StudentDashboard />;
                case 'organizer-dashboard':
                  return <OrganizerDashboard />;
                case 'admin-panel':
                  return <AdminPanel />;
                default:
                  return (
                    <Home 
                      onSetView={setView} 
                      onSetCategoryFilter={handleSetCategoryAndNavigate} 
                    />
                  );
              }
            })()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 3. High-Contrast Footer */}
      <footer className="bg-neutral-950 text-white border-t border-neutral-900 py-16 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="space-y-4">
            <span className="font-serif text-2xl font-bold tracking-tight text-white block">
              Eventia<span className="text-amber-500">.</span>
            </span>
            <p className="text-neutral-450 text-[11px] font-sans leading-relaxed max-w-xs">
              The premium school of assemblies. Curating elite academic opportunities, physical retreats, and fellowships for verified student cohorts.
            </p>
          </div>

          <div>
            <span className="block font-mono text-[9px] uppercase tracking-widest text-amber-500 font-bold mb-4">
              Directories
            </span>
            <ul className="space-y-2 text-xs text-neutral-400 font-mono">
              <li>
                <button onClick={() => setView('explore')} className="hover:text-white transition-colors">
                  Assemblies Index
                </button>
              </li>
              <li>
                <button onClick={() => setView('evoverse')} className="hover:text-white transition-colors">
                  Flagship Evoverse
                </button>
              </li>
            </ul>
          </div>

          <div>
            <span className="block font-mono text-[9px] uppercase tracking-widest text-amber-500 font-bold mb-4">
              Manifesto
            </span>
            <ul className="space-y-2 text-xs text-neutral-400 font-mono">
              <li>
                <button onClick={() => setView('about')} className="hover:text-white transition-colors">
                  Charter of Quiets
                </button>
              </li>
              <li>
                <span className="text-neutral-600">Privacy Non-disclosure</span>
              </li>
              <li>
                <span className="text-neutral-600">Verification Ledger</span>
              </li>
            </ul>
          </div>

          <div>
            <span className="block font-mono text-[9px] uppercase tracking-widest text-amber-500 font-bold mb-4">
              Appraiser Seal
            </span>
            <p className="text-[10px] font-mono text-neutral-500 leading-relaxed uppercase">
              COHORT LEAD RESIDENCY INC.<br />
              GENEVA INTERGOVERNMENTAL CHARTER<br />
              RECORD ID: #0B6C5BFF-BE04
            </p>
          </div>

        </div>

        <div className="max-w-7xl mx-auto border-t border-neutral-900 mt-12 pt-6 flex flex-col sm:flex-row justify-between items-center text-[10px] font-mono text-neutral-500 gap-4">
          <span>&copy; {currentYear} EVENTIA COHORT PLATFORM. SECURE LEDGER ENFORCED.</span>
          <span>BANNED PROFILE IMAGES • ENHANCED TEXT ADMISSIONS</span>
        </div>
      </footer>

      {/* 4. Secure Entry Gate Modal */}
      <SecureAuthModal />

    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <EventiaAppContent />
    </AppProvider>
  );
}
