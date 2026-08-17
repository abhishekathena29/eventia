import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Shield, Map, Eye, PlusSquare, Settings, Palette, ChevronDown } from 'lucide-react';
import { THEMES } from '../themes';
import { motion } from 'motion/react';

interface NavigationProps {
  currentView: string;
  onSetView: (view: string) => void;
  onSelectCategory?: (category: string) => void;
}

export const Navigation: React.FC<NavigationProps> = ({
  currentView,
  onSetView,
  onSelectCategory
}) => {
  const {
    state,
    currentUser,
    setAuthModalOpen,
    setAuthModalTab,
    logout,
    activeTheme,
    setActiveTheme
  } = useApp();

  const isSubAdmin = !!(currentUser && state?.students?.some(s => s.id === currentUser.id && s.role === 'sub-admin'));
  const isAdminOrSubAdmin = (currentUser && currentUser.role === 'admin') || isSubAdmin;

  const [themeDropdownOpen, setThemeDropdownOpen] = useState(false);

  const handleAuthNeededView = (targetView: string) => {
    if (!currentUser) {
      setAuthModalTab('login');
      setAuthModalOpen(true);
    } else {
      onSetView(targetView);
    }
  };

  const handleCategoriesClick = () => {
    onSetView('home');
    setTimeout(() => {
      const el = document.getElementById('categories-section');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-primary-brand/10 bg-bg-brand/80 backdrop-blur-md transition-colors duration-500">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 sm:px-8">
        
        {/* Left: Brand Logo */}
        <div 
          onClick={() => onSetView('home')} 
          className="flex cursor-pointer items-center gap-2 group"
          id="brand_logo_container"
        >
          <span className="font-serif text-2xl font-medium tracking-tight text-text-brand italic transition-colors">
            Eventia<span className="text-primary-brand font-bold select-none">.</span>
          </span>
          <span className="hidden sm:inline-block border border-primary-brand/20 bg-surface-brand/60 px-2 py-0.5 font-sans-alt text-[9px] uppercase tracking-widest text-muted-brand font-light">
            EDITION 2026/27
          </span>
        </div>

        {/* Center: Primary Nav Links (Sentence-case, light-weight, animated underline) */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-sans font-normal text-muted-brand">
          <div className="relative group">
            <button
              onClick={() => onSetView('home')}
              className={`relative py-1 transition-colors hover:text-text-brand cursor-pointer text-sm font-sans ${
                currentView === 'home' ? 'text-text-brand font-medium' : 'text-muted-brand/85'
              }`}
            >
              Home
              {currentView === 'home' && (
                <motion.div
                  layoutId="activeNavIndicator"
                  className="absolute bottom-[-4px] left-0 right-0 h-[1.5px] bg-primary-brand"
                  transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                />
              )}
            </button>
          </div>
          
          <div className="relative group">
            <button
              onClick={() => handleAuthNeededView('explore')}
              className={`relative py-1 transition-colors hover:text-text-brand cursor-pointer text-sm font-sans ${
                currentView === 'explore' ? 'text-text-brand font-medium' : 'text-muted-brand/85'
              }`}
            >
              Explore
              {currentView === 'explore' && (
                <motion.div
                  layoutId="activeNavIndicator"
                  className="absolute bottom-[-4px] left-0 right-0 h-[1.5px] bg-primary-brand"
                  transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                />
              )}
            </button>
          </div>
          
          <button
            onClick={handleCategoriesClick}
            className="py-1 transition-colors hover:text-text-brand cursor-pointer text-sm font-sans"
          >
            Categories
          </button>
          
          <div className="relative group">
            <button
              onClick={() => handleAuthNeededView('evoverse')}
              className={`relative py-1 transition-colors hover:text-text-brand cursor-pointer text-sm font-sans ${
                currentView === 'evoverse' ? 'text-text-brand font-medium' : 'text-muted-brand/85'
              }`}
            >
              Evoverse
              {currentView === 'evoverse' && (
                <motion.div
                  layoutId="activeNavIndicator"
                  className="absolute bottom-[-4px] left-0 right-0 h-[1.5px] bg-primary-brand"
                  transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                />
              )}
            </button>
          </div>
          
          <div className="relative group">
            <button
              onClick={() => onSetView('about')}
              className={`relative py-1 transition-colors hover:text-text-brand cursor-pointer text-sm font-sans ${
                currentView === 'about' ? 'text-text-brand font-medium' : 'text-muted-brand/85'
              }`}
            >
              About
              {currentView === 'about' && (
                <motion.div
                  layoutId="activeNavIndicator"
                  className="absolute bottom-[-4px] left-0 right-0 h-[1.5px] bg-primary-brand"
                  transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                />
              )}
            </button>
          </div>

          {currentUser && (
            <span className="h-4 w-px bg-primary-brand/20" />
          )}

          {currentUser && currentUser.role === 'student' && (
            <>
              <div className="relative group">
                <button
                  onClick={() => onSetView('student-dashboard')}
                  className={`relative py-1 transition-colors hover:text-text-brand cursor-pointer text-sm font-sans font-medium text-accent-brand/90 ${
                    currentView === 'student-dashboard' ? 'text-text-brand' : ''
                  }`}
                >
                  My Dashboard
                  {currentView === 'student-dashboard' && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-[-4px] left-0 right-0 h-[1.5px] bg-accent-brand"
                      transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                    />
                  )}
                </button>
              </div>
              <div className="relative group">
                <button
                  onClick={() => onSetView('saved-items')}
                  className={`relative py-1 transition-colors hover:text-text-brand cursor-pointer text-sm font-sans font-medium text-accent-brand/90 ${
                    currentView === 'saved-items' ? 'text-text-brand' : ''
                  }`}
                >
                  Saved Opps
                  {currentView === 'saved-items' && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-[-4px] left-0 right-0 h-[1.5px] bg-accent-brand"
                      transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                    />
                  )}
                </button>
              </div>
            </>
          )}

          {currentUser && currentUser.role === 'organizer' && (
            <div className="relative group">
              <button
                onClick={() => onSetView('organizer-dashboard')}
                className={`relative py-1 transition-colors hover:text-text-brand cursor-pointer text-sm font-sans font-medium text-accent-brand/90 ${
                  currentView === 'organizer-dashboard' ? 'text-text-brand' : ''
                }`}
              >
                Organizer Cockpit
                {currentView === 'organizer-dashboard' && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute bottom-[-4px] left-0 right-0 h-[1.5px] bg-accent-brand"
                    transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                  />
                )}
              </button>
            </div>
          )}

          {isAdminOrSubAdmin && (
            <div className="relative group">
              <button
                onClick={() => onSetView('admin-panel')}
                className={`relative py-1 transition-colors hover:text-text-brand cursor-pointer text-sm font-sans font-medium text-accent-brand/90 ${
                  currentView === 'admin-panel' ? 'text-text-brand' : ''
                }`}
              >
                Control Panel
                {currentView === 'admin-panel' && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute bottom-[-4px] left-0 right-0 h-[1.5px] bg-accent-brand"
                    transition={{ type: 'spring', stiffness: 350, damping: 25 }}
                  />
                )}
              </button>
            </div>
          )}
        </nav>

        {/* Right side: Themes & login/profile container */}
        <div className="flex items-center gap-4">
          
          {/* Theme switching dropdown */}
          <div className="relative">
            <button
              onClick={() => setThemeDropdownOpen(!themeDropdownOpen)}
              className="flex items-center gap-1.5 px-2.5 py-1.5 border border-primary-brand/15 bg-surface-brand/40 hover:bg-surface-brand/90 rounded text-xs text-text-brand hover:border-primary-brand/35 transition-all outline-none"
              title="Switch Theme"
            >
              <Palette className="w-3.5 h-3.5 text-accent-brand" />
              <span className="hidden leading-none md:inline font-sans-alt font-light tracking-wide text-[11px]">
                {THEMES.find(t => t.id === activeTheme)?.name.split(' ')[1] || 'Theme'}
              </span>
              <ChevronDown className="w-3 h-3 text-muted-brand" />
            </button>
            
            {themeDropdownOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setThemeDropdownOpen(false)} />
                <div className="absolute right-0 mt-2 w-52 bg-surface-brand border border-primary-brand/15 rounded shadow-xl p-1.5 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="px-2 py-1.5 border-b border-primary-brand/5 mb-1.5">
                    <span className="font-serif italic text-xs text-accent-brand font-medium block">Select Palette</span>
                    <span className="text-[10px] text-muted-brand font-sans">10 custom UI environments</span>
                  </div>
                  <div className="max-h-64 overflow-y-auto space-y-0.5 pr-0.5 scrollbar-thin">
                    {THEMES.map(theme => (
                      <button
                        key={theme.id}
                        onClick={() => {
                          setActiveTheme(theme.id);
                          setThemeDropdownOpen(false);
                        }}
                        className={`w-full flex items-center justify-between text-left px-2 py-1.5 rounded transition-colors text-xs font-sans ${
                          activeTheme === theme.id 
                            ? 'bg-primary-brand/15 text-text-brand font-medium' 
                            : 'text-text-brand/85 hover:bg-primary-brand/10'
                        }`}
                      >
                        <span className="font-sans text-[11px] font-normal">{theme.name}</span>
                        <div className="flex gap-1 items-center">
                          <span className="w-2.5 h-2.5 rounded-full border border-text-brand/10" style={{ backgroundColor: theme.primary }} />
                          <span className="w-2.5 h-2.5 rounded-full border border-text-brand/10" style={{ backgroundColor: theme.background }} />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>

          <div className="h-4 w-px bg-primary-brand/10" />

          {/* User actions */}
          {!currentUser ? (
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => {
                  setAuthModalTab('login');
                  setAuthModalOpen(true);
                }}
                className="text-xs font-sans font-medium px-2.5 py-1.5 text-text-brand/80 hover:text-text-brand transition-colors cursor-pointer"
                id="login_trigger"
              >
                Log In
              </button>
              <button
                onClick={() => {
                  setAuthModalTab('signup');
                  setAuthModalOpen(true);
                }}
                className="border border-primary-brand bg-primary-brand hover:opacity-90 text-white px-3.5 py-1.5 text-xs font-sans-alt tracking-wider uppercase font-medium shadow-sm transition-all focus:outline-none cursor-pointer"
                id="signup_trigger"
              >
                Sign Up
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-3">
              <div className="hidden lg:flex flex-col items-end">
                <span className="font-sans-alt text-[8px] uppercase tracking-wider text-muted-brand/80">
                  Verified session
                </span>
                <div className="flex items-center gap-1.5">
                  <span className="text-xs font-serif font-semibold text-text-brand italics">
                    {currentUser.name}
                  </span>
                  <span className="inline-block border border-accent-brand/20 bg-accent-brand/10 text-[8px] font-sans-alt tracking-widest font-semibold rounded px-1.5 py-0.5 uppercase text-accent-brand">
                    {isSubAdmin ? 'sub-admin' : currentUser.role}
                  </span>
                </div>
              </div>

              {/* Mobile settings shortcut */}
              <button
                onClick={() => {
                  if (isSubAdmin) onSetView('admin-panel');
                  else if (currentUser.role === 'student') onSetView('student-dashboard');
                  else if (currentUser.role === 'organizer') onSetView('organizer-dashboard');
                  else onSetView('admin-panel');
                }}
                className="lg:hidden rounded border border-primary-brand/10 bg-surface-brand/40 px-2.5 py-2 text-text-brand hover:bg-surface-brand"
              >
                <Settings className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => {
                  logout();
                  onSetView('home');
                }}
                className="border border-primary-brand/10 bg-surface-brand/40 hover:bg-surface-brand hover:border-primary-brand/30 text-text-brand/90 px-3 py-1.5 text-[10px] font-sans-alt tracking-widest uppercase transition-all"
                id="signout_trigger"
              >
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Sub-Navigation (Sentence case, subtle active indicators) */}
      <div className="flex md:hidden items-center justify-around border-t border-primary-brand/5 bg-surface-brand/80 px-4 py-2 text-[11px] font-sans text-muted-brand transition-colors duration-500">
        <button
          onClick={() => onSetView('home')}
          className={`${currentView === 'home' ? 'text-text-brand font-medium' : ''}`}
        >
          Home
        </button>
        <button
          onClick={() => handleAuthNeededView('explore')}
          className={`${currentView === 'explore' ? 'text-text-brand font-medium' : ''}`}
        >
          Explore
        </button>
        <button
          onClick={() => handleAuthNeededView('evoverse')}
          className={`${currentView === 'evoverse' ? 'text-text-brand font-medium' : ''}`}
        >
          Evoverse
        </button>
      </div>
    </header>
  );
};
