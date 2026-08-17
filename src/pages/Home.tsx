import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Shield, 
  ArrowRight, 
  Search, 
  Heart, 
  Star,
  Calendar, 
  MapPin, 
  Clock, 
  Sparkles, 
  Award, 
  Landmark, 
  Cpu, 
  FlaskConical
} from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';

interface HomeProps {
  onSetView: (view: string) => void;
  onSetCategoryFilter?: (category: string) => void;
  onSetSearchFilter?: (search: string) => void;
}

// 1. REUSABLE COUNT-UP MODULE WITH COMMA FORMATTING AND FINAL ROTATION
const IntersectionalCounter: React.FC<{ target: number; suffix?: string; label: string; sub: string }> = ({ 
  target, 
  suffix = '', 
  label, 
  sub 
}) => {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const [didFinishCounting, setDidFinishCounting] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !hasAnimated) {
        setHasAnimated(true);
        let start = 0;
        const duration = 1600; // Animate over 1.6s
        const startTime = performance.now();

        const animate = (timestamp: number) => {
          const elapsed = timestamp - startTime;
          const progress = Math.min(elapsed / duration, 1);
          // Cubic ease-out
          const easeProgress = 1 - Math.pow(1 - progress, 3);
          
          setCount(Math.floor(easeProgress * target));

          if (progress < 1) {
            requestAnimationFrame(animate);
          } else {
            setCount(target);
            setDidFinishCounting(true);
          }
        };

        requestAnimationFrame(animate);
      }
    }, { threshold: 0.1 });

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }
    return () => observer.disconnect();
  }, [target, hasAnimated]);

  return (
    <motion.div 
      ref={elementRef}
      animate={didFinishCounting ? { rotate: [0, 1.8, -1.2, 0], scale: [1, 1.015, 1] } : {}}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="flex flex-col justify-center px-4"
    >
      <span className="font-serif text-3xl sm:text-4.5xl font-light text-accent-brand tracking-normal select-none">
        {count.toLocaleString()}{suffix}
      </span>
      <span className="font-sans-alt text-[9px] uppercase tracking-widest text-muted-brand mt-1.5 font-light">
        {label}
      </span>
      <p className="text-[10px] text-muted-brand/60 font-sans mt-0.5">
        {sub}
      </p>
    </motion.div>
  );
};

export const Home: React.FC<HomeProps> = ({ 
  onSetView, 
  onSetCategoryFilter,
  onSetSearchFilter 
}) => {
  const { state, currentUser, setAuthModalOpen, setAuthModalTab, saveItem, unsaveItem } = useApp();
  const [localSearch, setLocalSearch] = useState('');
  const [isMobile, setIsMobile] = useState(false);

  // Scroll Parallax Hooks for Floating Cards on Desktop
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 800], [0, -65]);
  const y2 = useTransform(scrollY, [0, 800], [0, 35]);
  const y3 = useTransform(scrollY, [0, 800], [0, -45]);

  // Handle responsive check to safely toggle off complex scroll parallax on small screens
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Collect some opportunities for floating visuals
  const featuredEvents = state.events.filter(e => e.isFeatured).slice(0, 4);
  const mixedPortfolio = [...featuredEvents];

  const handleApplyNow = () => {
    if (currentUser) {
      onSetView('explore');
    } else {
      setAuthModalTab('signup');
      setAuthModalOpen(true);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) {
      setAuthModalTab('login');
      setAuthModalOpen(true);
      return;
    }
    if (onSetSearchFilter) {
      onSetSearchFilter(localSearch);
    }
  };

  const handleCategoryNav = (cat: string) => {
    if (!currentUser) {
      setAuthModalTab('login');
      setAuthModalOpen(true);
      return;
    }
    
    if (onSetCategoryFilter) {
      onSetCategoryFilter(cat);
    }
    
    onSetView('explore');
  };

  const handleSaveToggle = (id: string, type: 'event' | 'opportunity') => {
    if (!currentUser) {
      setAuthModalTab('login');
      setAuthModalOpen(true);
      return;
    }
    const isSaved = state.savedItems.some(
      s => s.studentId === currentUser.id && s.targetId === id && s.targetType === type
    );
    if (isSaved) {
      unsaveItem(id, type);
    } else {
      saveItem(id, type);
    }
  };

  const getSavedStatus = (id: string, type: 'event' | 'opportunity') => {
    if (!currentUser) return false;
    return state.savedItems.some(
      s => s.studentId === currentUser.id && s.targetId === id && s.targetType === type
    );
  };

  // Splitting hero text letter-by-letter for staggered scaling and reveal
  const heroTitleWords = [
    { text: "Your", isItalic: false },
    { text: "Next", isItalic: false },
    { text: "Opportunity", isItalic: true },
    { text: "Awaits", isItalic: false }
  ];

  // Animation constants
  const textRevealContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
        delayChildren: 0.15
      }
    }
  };

  const letterRevealVariant = {
    hidden: { opacity: 0, scale: 0.8, y: 15 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  };

  // Stagger configurations for standard portfolio listings (staggered cards)
  const homeCardContainer = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  const homeCardItem = {
    hidden: { opacity: 0, y: 24 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.25, 0.46, 0.45, 0.94]
      }
    }
  };

  return (
    <div className="text-text-brand min-h-screen">
      
      {/* ========================================================
          1. HERO SECTION (Layered Depth & Floating Parallax Cards)
         ======================================================== */}
      <section className="relative overflow-hidden py-16 lg:py-24 px-6 sm:px-8 border-b border-primary-brand/10 bg-bg-brand">
        <div className="absolute inset-0 bg-[radial-gradient(var(--primary)_0.75px,transparent_0.75px)] [background-size:24px_24px] opacity-10" />
        
        <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Left Text & Search Block */}
          <div className="lg:col-span-7 space-y-8 text-left">
            <div>
              {/* Thin floating accent bar entering from left over 1000ms */}
              <motion.div
                initial={{ scaleX: 0, originX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.0, ease: 'easeOut' }}
                className="h-[2px] bg-gradient-to-r from-primary-brand to-accent-brand mb-4 max-w-[90px]"
              />

              <div className="inline-flex items-center gap-2 bg-surface-brand/50 border border-primary-brand/15 px-3 py-1 font-perandory micro-text text-accent-brand">
                <Sparkles className="w-3.5 h-3.5 text-accent-brand animate-pulse" /> 
                <span>ACADEMIC CONGREGATION & CURAL FELLOWSHIPS</span>
              </div>
            </div>

            {/* Display Headings: Dynamic letter stagger scaling 0.8 to 1 over 30ms-50ms */}
            <div className="space-y-4">
              <motion.h1 
                variants={textRevealContainer}
                initial="hidden"
                animate="visible"
                className="font-symphony hero-statement text-[42px] sm:text-[68px] font-medium tracking-[-1%] italic leading-[1.05] text-text-brand flex flex-wrap gap-x-4"
              >
                {heroTitleWords.map((word, wIdx) => (
                  <span key={wIdx} className="flex">
                    {word.text.split('').map((char, cIdx) => (
                      <motion.span
                        key={cIdx}
                        variants={letterRevealVariant}
                        className={`inline-block ${word.isItalic ? 'italic text-accent-brand font-light' : ''}`}
                      >
                        {char}
                      </motion.span>
                    ))}
                  </span>
                ))}
              </motion.h1>

              {/* Tagline fading in after the headline finishes */}
              <motion.p 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.3, duration: 0.8, ease: 'easeOut' }}
                className="font-sans-alt text-lg tracking-[0.25em] uppercase text-muted-brand/85 font-light"
              >
                Discover. Apply. Accelerate.
              </motion.p>
            </div>

            {/* Platform summary descriptor */}
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5, duration: 0.8 }}
              className="font-josefin main-body text-muted-brand leading-relaxed max-w-xl"
            >
              Eventia curates highly selective fellowships, global conferences, sovereign hackathons, and research residencies. We replace generic directories with a hand-vetted, high-contrast, pure editorial ledger.
            </motion.p>

            {/* Minimalist search bar: premium styling, golden/platinum borders */}
            <motion.form 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.7, duration: 0.5 }}
              onSubmit={handleSearchSubmit} 
              className="max-w-lg"
            >
              <div className="flex border border-primary-brand/35 bg-surface-brand/40 focus-within:border-accent-brand focus-within:ring-1 focus-within:ring-accent-brand/40 p-1.5 transition-all text-sm">
                <div className="flex items-center pl-3 pr-2 text-muted-brand mt-0.5">
                  <Search className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  value={localSearch}
                  onChange={(e) => setLocalSearch(e.target.value)}
                  placeholder="Query premium assemblies, quantum computer hackathons, davos panels..."
                  className="w-full bg-transparent border-none text-text-brand focus:outline-none py-2 text-xs font-sans placeholder-muted-brand/50 pr-4"
                />
                <button
                  type="submit"
                  className="bg-primary-brand hover:bg-primary-brand/80 text-white px-5 py-2 font-sans-alt text-xs uppercase tracking-widest transition-colors cursor-pointer"
                >
                  Query
                </button>
              </div>
              <div className="mt-2.5 flex items-center gap-1.5 text-[10px] font-sans-alt text-muted-brand uppercase tracking-wide">
                <span>Direct Access:</span>
                <span className="text-accent-brand border-b border-accent-brand/20 cursor-pointer" onClick={() => { setLocalSearch('Web3'); if (onSetSearchFilter) onSetSearchFilter('Web3'); }}>Cryptographic sandboxes</span>
                <span className="mx-1">•</span>
                <span className="text-accent-brand border-b border-accent-brand/20 cursor-pointer" onClick={() => { setLocalSearch('Fellowship'); if (onSetSearchFilter) onSetSearchFilter('Fellowship'); }}>Funded Fellowships</span>
              </div>
            </motion.form>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.9, duration: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 pt-2"
            >
              <button
                onClick={handleApplyNow}
                className="bg-primary-brand hover:opacity-90 text-white font-sans font-medium px-7 py-3.5 text-xs tracking-wider uppercase shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                Access Cooperative Registry <ArrowRight className="w-4 h-4 text-accent-brand" />
              </button>
              <button
                onClick={() => onSetView('about')}
                className="bg-transparent hover:bg-surface-brand/30 border border-primary-brand/15 hover:border-primary-brand/40 text-text-brand px-7 py-3.5 text-xs font-sans tracking-wider uppercase transition-all"
              >
                Charter Manifesto
              </button>
            </motion.div>
          </div>

          {/* Right Layered Depth Scroll Parallax Cards (Active on Desktop, fallback disabled on mobile screens) */}
          <div className="lg:col-span-5 relative h-[380px] sm:h-[450px] w-full mt-8 lg:mt-0 flex items-center justify-center">
            
            {/* Ambient Background Soft Glow Effects around high value items */}
            <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary-brand/10 rounded-full blur-[90px] pointer-events-none" />
            <div className="absolute bottom-1/4 right-1/4 w-60 h-60 bg-accent-brand/5 rounded-full blur-[90px] pointer-events-none" />

            {/* Overlapping layout layered cards */}
            
            {/* Base Layer Card 1 */}
            <motion.div 
              style={{ x: -30, y: isMobile ? 70 : y1, rotate: -6 }}
              whileHover={{ y: 50, rotate: -3, scale: 1.02 }}
              transition={{ type: 'spring', sharpness: 280, damping: 20 }}
              className="absolute w-64 md:w-72 bg-surface-brand p-5 border border-primary-brand/15 shadow-xl cursor-grab active:cursor-grabbing group z-10"
            >
              <div className="flex justify-between items-center mb-3">
                <span className="font-perandory micro-text text-accent-brand border border-accent-brand/20 px-1 rounded">Hackathon</span>
                <span className="font-perandory micro-text text-muted-brand">SEC_CODE #8172</span>
              </div>
              <h3 className="font-tan-nimbus card-title text-text-brand mb-2 line-clamp-1 group-hover:text-accent-brand transition-colors text-left">ETH Zürich Quantum Sprints</h3>
              <p className="font-josefin main-body text-xs text-muted-brand line-clamp-2 leading-relaxed mb-4 text-left">
                Recursive zk-rollup optimization hackathon hosted with Stanford Cryptography Lab.
              </p>
              <div className="flex justify-between items-center text-[9px] font-sans-alt text-muted-brand/80 border-t border-primary-brand/5 pt-2">
                <span>Zürich, CH</span>
                <span>$10,000 Prize</span>
              </div>
            </motion.div>

            {/* Middle Layer Card 2 - High Value Soft Glow */}
            <motion.div 
              style={{ x: 20, y: isMobile ? -50 : y2, rotate: 4 }}
              whileHover={{ y: -70, rotate: 1, scale: 1.03 }}
              transition={{ type: 'spring', sharpness: 280, damping: 20 }}
              className="absolute w-64 md:w-72 bg-surface-brand p-5 border border-accent-brand/45 shadow-[0_0_20px_rgba(255,172,188,0.08)] cursor-grab active:cursor-grabbing group z-20"
            >
              <div className="absolute top-0 right-4 transform -translate-y-1/2 bg-gradient-to-b from-primary-brand to-accent-brand text-white font-perandory micro-text px-2 py-0.5">
                Prestige Item
              </div>

              <div className="flex justify-between items-center mb-3">
                <span className="font-perandory micro-text text-accent-brand border border-accent-brand/20 px-1 rounded">Fellowship</span>
                <span className="font-perandory micro-text text-muted-brand">SEC_CODE #9011</span>
              </div>
              <h3 className="font-tan-nimbus card-title text-text-brand mb-2 line-clamp-1 group-hover:text-accent-brand transition-colors text-left">Max Planck Astro Residency</h3>
              <p className="font-josefin main-body text-xs text-muted-brand line-clamp-2 leading-relaxed mb-4 text-left">
                Six-month fully funded galactic physics residency in Munich with telescope research arrays.
              </p>
              <div className="flex justify-between items-center text-[9px] font-sans-alt text-muted-brand/80 border-t border-primary-brand/15 pt-2">
                <span className="text-accent-brand">Munich, DE</span>
                <span className="text-accent-brand font-medium">Fully Funded</span>
              </div>
            </motion.div>

            {/* Foreground High-Value Layer Card 3 */}
            <motion.div 
              style={{ x: 50, y: isMobile ? 100 : y3, rotate: 12 }}
              whileHover={{ y: 80, rotate: 8, scale: 1.03 }}
              transition={{ type: 'spring', sharpness: 280, damping: 20 }}
              className="absolute w-60 md:w-64 bg-surface-brand p-5 border border-primary-brand/10 shadow-2xl cursor-grab active:cursor-grabbing group z-30"
            >
              <div className="flex justify-between items-center mb-3">
                <span className="font-perandory micro-text text-accent-brand border border-accent-brand/20 px-1 rounded">Conference</span>
                <span className="font-perandory micro-text text-muted-brand">SEC_CODE #0465</span>
              </div>
              <h3 className="font-tan-nimbus card-title text-text-brand mb-2 line-clamp-1 group-hover:text-accent-brand transition-colors text-left">Global Geopolitics Summit</h3>
              <p className="font-josefin main-body text-xs text-muted-brand line-clamp-2 leading-relaxed mb-4 text-left">
                Bilateral trade and strategic diplomacy convention under sovereign advisors.
              </p>
              <div className="flex justify-between items-center text-[9px] font-sans-alt text-muted-brand/80 border-t border-primary-brand/5 pt-2">
                <span>Geneva, CH</span>
                <span>Complementary</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ========================================================
          2. PLATFORM TRUST METRICS WITH HIGH FIDELITY COUNTERS
         ======================================================== */}
      <section className="bg-surface-brand border-y border-primary-brand/15 z-10 py-12 px-6 sm:px-8 transition-colors duration-500">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 md:divide-x md:divide-primary-brand/15 text-center">
            
            <IntersectionalCounter 
              target={state.stats.opportunitiesCount} 
              suffix="+" 
              label="curatorial assets" 
              sub="Verified high-stakes items" 
            />

            <IntersectionalCounter 
              target={state.stats.studentsCount} 
              suffix="+" 
              label="credentialed scholars" 
              sub="Elite collegiate delegates" 
            />

            <IntersectionalCounter 
              target={state.stats.partnersCount} 
              suffix="+" 
              label="ivy academies" 
              sub="Sovereign labs & institutions" 
            />

            <IntersectionalCounter 
              target={98} 
              suffix="%" 
              label="pinnacle match" 
              sub="Qualified delegation rate" 
            />

          </div>
        </div>
      </section>

      {/* ========================================================
          3. PREMIUM CATEGORIES (Bento-style selectors)
         ======================================================== */}
      <section id="categories-section" className="py-20 px-6 sm:px-8 bg-bg-brand border-b border-primary-brand/10 transition-colors duration-500">
        <div className="mx-auto max-w-7xl">
          <div className="text-center md:text-left md:flex justify-between items-end mb-12">
            <div>
              <span className="font-sans-alt text-[9px] uppercase tracking-widest text-accent-brand block mb-1">
                curatorial sectors
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal tracking-tight text-text-brand">
                Explore Core Disciplines
              </h2>
            </div>
            <p className="text-muted-brand text-xs font-sans max-w-sm mt-3 md:mt-0 leading-relaxed font-light">
              We segment prestigious research, policy diplomacy, and architectural hackathons into serene, low-clutter segments.
            </p>
          </div>

          {/* Bento Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            <div 
              onClick={() => handleCategoryNav('creativity')}
              className="group cursor-pointer bg-surface-brand p-6 border border-primary-brand/15 hover:border-accent-brand transition-all relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-primary-brand to-accent-brand origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
              <div className="bg-primary-brand/10 text-accent-brand w-10 h-10 rounded-full flex items-center justify-center transition-all mb-4">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="font-tan-nimbus card-title text-text-brand mb-2 text-left">Creativity</h3>
              <p className="font-josefin main-body text-muted-brand text-left text-xs leading-relaxed">
                Elite assemblies focusing on artistic innovations, designs, writing compilation seminars, and core creative craftsmanship.
              </p>
              <div className="flex items-center gap-1.5 font-sans-alt text-[10px] text-accent-brand uppercase tracking-widest font-medium mt-5">
                <span>Enter Curation</span> 
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
              </div>
            </div>

            <div 
              onClick={() => handleCategoryNav('activity')}
              className="group cursor-pointer bg-surface-brand p-6 border border-primary-brand/15 hover:border-accent-brand transition-all relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-primary-brand to-accent-brand origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
              <div className="bg-primary-brand/10 text-accent-brand w-10 h-10 rounded-full flex items-center justify-center transition-all mb-4">
                <Cpu className="w-5 h-5" />
              </div>
              <h3 className="font-tan-nimbus card-title text-text-brand mb-2 text-left">Activity</h3>
              <p className="font-josefin main-body text-muted-brand text-left text-xs leading-relaxed">
                High-stakes development hacking sprints, physical retreats, structured sports engagement, and dynamic optimization tasks.
              </p>
              <div className="flex items-center gap-1.5 font-sans-alt text-[10px] text-accent-brand uppercase tracking-widest font-medium mt-5">
                <span>Enter Assemblies</span> 
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
              </div>
            </div>

            <div 
              onClick={() => handleCategoryNav('service')}
              className="group cursor-pointer bg-surface-brand p-6 border border-primary-brand/15 hover:border-accent-brand transition-all relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-primary-brand to-accent-brand origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
              <div className="bg-primary-brand/10 text-accent-brand w-10 h-10 rounded-full flex items-center justify-center transition-all mb-4">
                <Shield className="w-5 h-5" />
              </div>
              <h3 className="font-tan-nimbus card-title text-text-brand mb-2 text-left">Service</h3>
              <p className="font-josefin main-body text-muted-brand text-left text-xs leading-relaxed">
                Diplomatic arbitration chambers, public policy development, bilateral treaty drafting, and mutual community coordination.
              </p>
              <div className="flex items-center gap-1.5 font-sans-alt text-[10px] text-accent-brand uppercase tracking-widest font-medium mt-5">
                <span>Enter Service</span> 
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================
          4. FEATURED OPPORTUNITIES (Live data capture)
         ======================================================== */}
      <section className="py-20 px-6 sm:px-8 bg-bg-brand border-b border-primary-brand/10 transition-colors duration-500">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12">
            <span className="font-sans-alt text-[9px] uppercase tracking-widest text-accent-brand block mb-1">
              prestige list
            </span>
            <div className="sm:flex justify-between items-end">
              <h2 className="font-serif text-3xl sm:text-4xl font-normal tracking-tight text-text-brand">
                Featured Live Portfolios
              </h2>
              <button 
                onClick={() => handleApplyNow()} 
                className="text-xs font-sans-alt text-accent-brand font-medium tracking-widest uppercase hover:opacity-80 flex items-center gap-1.5 mt-3 sm:mt-0 cursor-pointer"
              >
                Full Catalog ({state.events.length} portfolios) <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Staggered featured cards container list entering 150ms apart */}
          <motion.div 
            variants={homeCardContainer}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-100px' }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-8"
          >
            {mixedPortfolio.map((item) => {
              const isEvent = true;
              const targetType = 'event';
              const badgeType = item.type;
              const saved = getSavedStatus(item.id, targetType);

              return (
                <motion.div 
                  key={item.id}
                  variants={homeCardItem}
                  whileHover={{ scale: 1.008, y: -3 }}
                  className="group relative bg-surface-brand p-8 border border-primary-brand/15 hover:border-accent-brand/40 transition-all flex flex-col justify-between"
                >
                  <div className="absolute top-0 left-0 right-0 h-[3.5px] bg-gradient-to-r from-primary-brand to-accent-brand" />

                  {saved && (
                    <div className="absolute top-0 right-12 w-6 h-8 bg-gradient-to-b from-primary-brand to-accent-brand shadow-md flex items-center justify-center">
                      <Star className="w-3 h-3 text-white fill-white animate-pulse" />
                    </div>
                  )}

                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-perandory micro-text text-accent-brand px-2.5 py-0.5 bg-accent-brand/5 border border-accent-brand/20">
                        {badgeType}
                      </span>
                      
                      <div className="flex items-center gap-3">
                        <span className="font-perandory micro-text text-muted-brand">
                          OPP #{item.id.substring(0, 5).toUpperCase()}
                        </span>
                        
                        <motion.button
                          whileTap={{ scale: 1.4 }}
                          onClick={() => handleSaveToggle(item.id, targetType)}
                          className="text-muted-brand hover:text-accent-brand transition-all cursor-pointer p-1"
                        >
                          <Heart className={`w-4 h-4 transition-transform ${saved ? 'text-accent-brand fill-accent-brand' : ''}`} />
                        </motion.button>
                      </div>
                    </div>

                    <h3 className="font-tan-nimbus card-title text-text-brand mb-2 text-left group-hover:text-accent-brand transition-colors">
                      {item.title}
                    </h3>

                    <div className="font-perandory micro-text text-muted-brand mb-4 flex items-center gap-1.5">
                      <Landmark className="w-3.5 h-3.5 text-accent-brand" /> 
                      <span>{item.organizerName}</span>
                    </div>

                    <p className="font-josefin main-body text-muted-brand mb-6 text-left">
                      {item.description}
                    </p>
                  </div>

                  <div className="border-t border-primary-brand/10 pt-5 mt-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex gap-4">
                      <div className="space-y-0.5 text-left">
                        <span className="block font-josefin descriptive-label text-muted-brand/70 uppercase">
                          {'duration' in item ? 'Duration Context' : 'Assembly Date'}
                        </span>
                        <span className="flex items-center gap-1 font-josefin descriptive-label font-medium text-text-brand">
                          <Calendar className="w-3 h-3 text-accent-brand" />
                          <span>{'duration' in item ? item.duration : item.date.split(' to ')[0]}</span>
                        </span>
                      </div>
                      
                      <div className="space-y-0.5 text-left">
                        <span className="block font-josefin descriptive-label text-muted-brand/70 uppercase">
                          {'duration' in item ? 'Location' : 'Enrollment Price'}
                        </span>
                        <span className="flex items-center gap-1 font-josefin descriptive-label font-medium text-text-brand">
                          <MapPin className="w-3 h-3 text-accent-brand" />
                          <span>{'duration' in item ? item.location : item.fee}</span>
                        </span>
                      </div>
                    </div>
                    
                    <button
                      onClick={() => handleApplyNow()}
                      className="bg-primary-brand hover:opacity-90 text-white px-4.5 py-2.5 font-sans-alt text-[10px] tracking-widest uppercase font-medium transition-all shadow-sm cursor-pointer"
                    >
                      Process Opportunity
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ========================================================
          5. WHY EVENTIA EDITORIA (Alternative metrics comparisons)
         ======================================================== */}
      <section className="py-20 px-6 sm:px-8 bg-surface-brand border-b border-primary-brand/10 transition-colors duration-500">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <div className="space-y-6">
              <span className="font-sans-alt text-[9px] uppercase tracking-widest text-accent-brand block mb-1">
                our charter
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-light tracking-tight text-text-brand leading-tight text-left">
                Why Eventia Replaces <br />
                <span className="italic text-accent-brand">Standard Portals</span>
              </h2>
              <p className="text-xs font-sans text-muted-brand leading-relaxed font-light text-left">
                Generic portals treat student development like inventory storage, dumping thousands of unverified workshops and certificate scams. Eventia treats student pathing like a high-fashion editorial.
              </p>

              <div className="space-y-5 pt-2">
                
                <div className="flex gap-4">
                  <div className="flex-none bg-primary-brand/10 text-accent-brand w-8 h-8 rounded-full flex items-center justify-center font-mono text-xs font-semibold">
                    01
                  </div>
                  <div>
                    <h4 className="font-serif text-sm font-semibold text-text-brand mb-1 text-left">Curation of Prestige</h4>
                    <p className="text-muted-brand text-[11px] leading-relaxed font-sans font-light text-left">
                      We manually review each listing. If an item lacks pristine academic or developmental integrity, we decline it.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-none bg-primary-brand/10 text-accent-brand w-8 h-8 rounded-full flex items-center justify-center font-mono text-xs font-semibold">
                    02
                  </div>
                  <div>
                    <h4 className="font-serif text-sm font-semibold text-text-brand mb-1 text-left">Secure Integrated Admissions</h4>
                    <p className="text-muted-brand text-[11px] leading-relaxed font-sans font-light text-left">
                      Our interactive application engine connects credentials and statements of purpose directly with curators.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-none bg-primary-brand/10 text-accent-brand w-8 h-8 rounded-full flex items-center justify-center font-mono text-xs font-semibold">
                    03
                  </div>
                  <div>
                    <h4 className="font-serif text-sm font-semibold text-text-brand mb-1 text-left">The Flagship Evoverse</h4>
                    <p className="text-muted-brand text-[11px] leading-relaxed font-sans font-light text-left">
                      Verified student cohorts unlock physical gatherings, pristine study lounges, and co-working modules.
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Comparison Table */}
            <div className="bg-bg-brand p-8 border border-primary-brand/15 text-left transition-colors duration-500">
              <span className="font-sans-alt text-[9px] text-accent-brand block tracking-widest uppercase mb-4 text-center">
                CONTRAST DECREE: CONVENTIONAL VS. EVENTIA
              </span>
              
              <div className="divide-y divide-primary-brand/10">
                <div className="grid grid-cols-2 py-4 gap-4">
                  <div>
                    <span className="block font-sans-alt text-[8px] text-red-400 font-bold uppercase mb-1">
                      CONVENTIONAL SITES
                    </span>
                    <p className="text-muted-brand text-[11px] font-sans leading-relaxed font-light">
                      Cluttered grids, spam advertisements, expired links, and paid resume builders.
                    </p>
                  </div>
                  <div className="border-l border-primary-brand/10 pl-4">
                    <span className="block font-sans-alt text-[8px] text-accent-brand font-bold uppercase mb-1">
                      EVENTIA LEDGER
                    </span>
                    <p className="text-text-brand text-[11px] font-sans leading-relaxed font-light">
                      Zero advertisements. Exclusively verified research residencies and summits.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 py-4 gap-4">
                  <div>
                    <p className="text-muted-brand text-[11px] font-sans leading-relaxed font-light">
                      Opaque templates pointing to broken third-party links or outdated web forms.
                    </p>
                  </div>
                  <div className="border-l border-primary-brand/10 pl-4">
                    <p className="text-muted-brand text-[11px] font-sans leading-relaxed font-light">
                      Direct micro-statements and file portals tracked securely on your workspace index.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 py-4 gap-4">
                  <div>
                    <p className="text-muted-brand text-[11px] font-sans leading-relaxed font-light">
                      Chaotic typography and colorful dashboards feeding system anxiety.
                    </p>
                  </div>
                  <div className="border-l border-primary-brand/10 pl-4">
                    <p className="text-muted-[#A3A3A3] text-[11px] font-sans leading-relaxed font-light">
                      A quiet, literary experience, leveraging spacious negative margins for intellectual focus.
                    </p>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* ========================================================
          6. SCHOLARLY TESTIMONIALS
         ======================================================== */}
      <section className="py-20 px-6 sm:px-8 bg-bg-brand border-b border-primary-brand/10 transition-colors duration-500">
        <div className="mx-auto max-w-4xl text-center">
          <span className="font-sans-alt text-[9px] uppercase tracking-widest text-accent-brand block mb-1">
            Endorsement Decree
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal tracking-tight text-text-brand mb-12">
            Opinions From Our Cohorts
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
            <div className="p-6 bg-surface-brand border border-primary-brand/10">
              <span className="text-primary-brand text-xl font-serif">“</span>
              <p className="font-serif italic text-sm text-text-brand leading-relaxed mb-4">
                Applying to the Heidelberg Laureate forum through Eventia resolved decades of friction. I registered my statement and connected directly with fellowship lead appraisers.
              </p>
              <div className="font-sans-alt text-[10px] tracking-wide text-muted-brand uppercase">
                Elena Rostova — Stanford Physics Fellow
              </div>
            </div>

            <div className="p-6 bg-surface-brand border border-primary-brand/10">
              <span className="text-primary-brand text-xl font-serif">“</span>
              <p className="font-serif italic text-sm text-text-brand leading-relaxed mb-4">
                We posted our cryptographic residency and received applications exclusively from qualified, high-voltage student profiles. The verification layer is highly dependable.
              </p>
              <div className="font-sans-alt text-[10px] tracking-wide text-muted-brand uppercase">
                Dr. Jean-Marc — Geneva Blockchain Lab
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
