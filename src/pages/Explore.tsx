import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { EventOpportunity } from '../types';
import { ApplyModal } from '../components/ApplyModal';
import { Search, MapPin, Calendar, Clock, Award, Star, AlertCircle, Sparkles, Heart, Filter, ArrowDown, ArrowUp, CalendarDays } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { matchesDateFilter, sortItems, DateFilterType } from '../utils/dateHelpers';

interface ExploreProps {
  initialFilterCategory?: string;
  onClearCategoryFilter?: () => void;
  initialSearchText?: string;
  onClearSearchText?: () => void;
}

export const Explore: React.FC<ExploreProps> = ({ 
  initialFilterCategory = '', 
  onClearCategoryFilter,
  initialSearchText = '',
  onClearSearchText
}) => {
  const { state, currentUser, saveItem, unsaveItem, submitReview } = useApp();

  const [searchTerm, setSearchTerm] = useState(initialSearchText);
  const [selectedType, setSelectedType] = useState<string>(initialFilterCategory || 'all');
  const [feeFilter, setFeeFilter] = useState<'all' | 'free' | 'paid'>('all');
  const [selectedTag, setSelectedTag] = useState<string>('all');
  
  // Advanced Date filtering state
  const [dateFilter, setDateFilter] = useState<DateFilterType>('all');
  const [customStartDate, setCustomStartDate] = useState<string>('');
  const [customEndDate, setCustomEndDate] = useState<string>('');
  
  // Advanced Sorting state
  const [sortBy, setSortBy] = useState<string>('soonest');
  
  // Animations trigger state for skeleton loading or transition
  const [isProcessing, setIsProcessing] = useState(false);

  // Update state when incoming presets change
  useEffect(() => {
    if (initialSearchText) {
      setSearchTerm(initialSearchText);
    }
  }, [initialSearchText]);

  useEffect(() => {
    if (initialFilterCategory) {
      setSelectedType(initialFilterCategory);
    }
  }, [initialFilterCategory]);

  // Selected single event for deep inspection
  const [activeEventId, setActiveEventId] = useState<string>(
    state.events[0]?.id || ''
  );
  
  // Modal Controls
  const [applyModalOpen, setApplyModalOpen] = useState(false);

  // Inline Review Form states
  const [inlineRating, setInlineRating] = useState<number>(5);
  const [inlineComment, setInlineComment] = useState<string>('');
  const [inlineHoverRating, setInlineHoverRating] = useState<number | null>(null);
  const [inlineSuccess, setInlineSuccess] = useState<boolean>(false);
  const [validationError, setValidationError] = useState<string>('');

  const activeEvent = state.events.find(e => e.id === activeEventId) || state.events[0];

  // Categories helper
  const categories = [
    { label: 'All Domains', value: 'all' },
    { label: 'Creativity', value: 'creativity' },
    { label: 'Activity', value: 'activity' },
    { label: 'Service', value: 'service' }
  ];

  // Harvest unique tags from events
  const allTags = Array.from(new Set(state.events.flatMap(e => e.tags))).slice(0, 8);

  // Simulating small loading transition on filter/sort changes for premium feedback
  useEffect(() => {
    setIsProcessing(true);
    const t = setTimeout(() => setIsProcessing(false), 300);
    return () => clearTimeout(t);
  }, [searchTerm, selectedType, feeFilter, selectedTag, dateFilter, customStartDate, customEndDate, sortBy]);

  // Filter application
  const filteredEvents = state.events.filter(event => {
    const matchesSearch = 
      event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      event.organizerName.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesType = selectedType === 'all' || event.type === selectedType;

    const matchesFee = 
      feeFilter === 'all' ||
      (feeFilter === 'free' && event.fee.toLowerCase().includes('free')) ||
      (feeFilter === 'paid' && !event.fee.toLowerCase().includes('free'));

    const matchesTag = selectedTag === 'all' || event.tags.includes(selectedTag);

    // Advanced date range constraint matching
    const matchesDate = matchesDateFilter(event.date, dateFilter, customStartDate, customEndDate);

    return matchesSearch && matchesType && matchesFee && matchesTag && matchesDate;
  });

  // Apply Advanced Sorting
  const sortedAndFilteredEvents = sortItems<EventOpportunity>(
    filteredEvents,
    sortBy,
    state.reviews
  );

  const handleSaveToggle = (event: EventOpportunity) => {
    if (!currentUser) return;
    const isSaved = state.savedItems.some(
      s => s.studentId === currentUser.id && s.targetId === event.id && s.targetType === 'event'
    );
    if (isSaved) {
      unsaveItem(event.id, 'event');
    } else {
      saveItem(event.id, 'event');
    }
  };

  const getSavedStatus = (eventId: string) => {
    if (!currentUser) return false;
    return state.savedItems.some(
      s => s.studentId === currentUser.id && s.targetId === eventId && s.targetType === 'event'
    );
  };

  const getAppliedStatus = (eventId: string) => {
    if (!currentUser) return false;
    return state.applications.some(
      a => a.studentId === currentUser.id && a.targetId === eventId && a.targetType === 'event'
    );
  };

  const handleClearFilters = () => {
    setSearchTerm('');
    setSelectedType('all');
    setFeeFilter('all');
    setSelectedTag('all');
    setDateFilter('all');
    setCustomStartDate('');
    setCustomEndDate('');
    setSortBy('soonest');
    if (onClearCategoryFilter) onClearCategoryFilter();
    if (onClearSearchText) onClearSearchText();
  };

  // Helper to fetch dynamic star metric for each specific event card
  const getDynamicEventStats = (eventId: string) => {
    const itemReviews = state.reviews.filter(r => r.targetId === eventId);
    const totalCount = itemReviews.length;
    if (totalCount === 0) {
      const stableRating = 4.5 + (((eventId.charCodeAt(eventId.length - 1) || 0) % 5) * 0.1);
      const stableCount = ((eventId.charCodeAt(eventId.length - 1) || 0) % 4) + 1;
      return {
        average: stableRating.toFixed(1),
        count: stableCount
      };
    }
    const average = (itemReviews.reduce((sum, r) => sum + r.rating, 0) / totalCount).toFixed(1);
    return {
      average,
      count: totalCount
    };
  };

  // Active event ratings
  const activeReviews = state.reviews.filter(r => r.targetId === activeEvent?.id);
  const activeStats = activeEvent ? getDynamicEventStats(activeEvent.id) : { average: '5.0', count: 0 };

  const handleInlineReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;
    if (inlineComment.length < 15) {
      setValidationError('To ensure academic integrity, critiques must be at least 15 characters.');
      return;
    }
    setValidationError('');
    submitReview(activeEvent.id, inlineRating, inlineComment);
    setInlineSuccess(true);
    setInlineComment('');
    setInlineRating(5);
    setTimeout(() => {
      setInlineSuccess(false);
    }, 2000);
  };

  // Determine which filters are applied
  const anyFiltersApplied = 
    searchTerm !== '' || 
    selectedType !== 'all' || 
    feeFilter !== 'all' || 
    selectedTag !== 'all' || 
    dateFilter !== 'all' || 
    customStartDate !== '' || 
    customEndDate !== '';

  // Framer Motion staggered entrance properties
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.05
      }
    }
  };

  const itemVariants = {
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
    <div className="bg-bg-brand text-text-brand transition-colors duration-500 min-h-screen">
      
      {/* 1. Header with minimalist search bar */}
      <section className="bg-surface-brand border-b border-primary-brand/10 py-10 px-6 sm:px-8 transition-colors duration-500 relative">
        {/* Subtle decorative scroll bar or ambient background gradient shift */}
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-accent-brand/40 to-transparent" />
        
        <div className="mx-auto max-w-7xl space-y-6">
          <div className="md:flex justify-between items-center">
            <div>
              <span className="font-sans-alt text-[9px] uppercase tracking-widest text-accent-brand flex items-center gap-1.5">
                <Sparkles className="w-3 h-3 text-accent-brand animate-pulse" /> DISCOVER THE COHORT PORTFOLIOS
              </span>
              <h2 className="font-serif text-3xl font-light tracking-tight text-text-brand mt-1">
                Luxury Academic Assemblies
              </h2>
            </div>
            
            <div className="flex gap-2 text-xs font-sans mt-4 md:mt-0 font-light text-muted-brand">
              <span>Directory Ledger:</span>
              <span className="text-text-brand font-medium">{sortedAndFilteredEvents.length} peer profiles verified</span>
            </div>
          </div>

          {/* Golden/Platinum Minimalist Search */}
          <div className="relative">
            <div className="flex border border-primary-brand/25 bg-bg-brand/40 focus-within:border-accent-brand focus-within:ring-1 focus-within:ring-accent-brand/35 transition-all">
              <div className="flex items-center pl-3.5 pr-1.5 text-muted-brand">
                <Search className="w-4 h-4 text-accent-brand/70" />
              </div>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  if (onClearSearchText && e.target.value === '') {
                    onClearSearchText();
                  }
                }}
                placeholder="Search MUNs, selective web3 hackathons, arctic ecological research residencies..."
                className="w-full bg-transparent border-none text-text-brand focus:outline-none py-3 text-xs font-sans placeholder-muted-brand/40"
              />
              {searchTerm && (
                <button 
                  onClick={() => { setSearchTerm(''); if (onClearSearchText) onClearSearchText(); }}
                  className="px-4 text-xs font-sans text-muted-brand hover:text-text-brand uppercase tracking-wider cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* LUXURY FILTER SYSTEM: Horizontal Filter Bar with toggleable text filters instead of checkboxes */}
          <div className="border-t border-primary-brand/10 pt-4 flex flex-col gap-4">
            
            {/* Row 1: Domains & Pricing */}
            <div className="flex flex-wrap items-center gap-x-8 gap-y-4 text-xs uppercase tracking-widest font-sans-alt">
              
              {/* Category Domain toggler list */}
              <div className="flex items-center gap-4 border-r border-primary-brand/10 pr-6">
                <span className="text-muted-brand font-light text-[9px] tracking-wider whitespace-nowrap">Domains:</span>
                <div className="flex gap-4">
                  {categories.map((cat) => {
                    const isSelected = selectedType === cat.value;
                    return (
                      <button
                        key={cat.value}
                        onClick={() => {
                          setSelectedType(cat.value);
                          if (cat.value === 'all' && onClearCategoryFilter) {
                            onClearCategoryFilter();
                          }
                        }}
                        className={`relative py-1 cursor-pointer transition-colors text-[10px] hover:text-text-brand ${
                          isSelected ? 'text-accent-brand font-medium' : 'text-muted-brand/80'
                        }`}
                      >
                        {cat.label}
                        {isSelected && (
                          <motion.div
                            layoutId="activeCategoryUnderline"
                            className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-accent-brand"
                            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Admission Pricing Toggles */}
              <div className="flex items-center gap-4">
                <span className="text-muted-brand font-light text-[9px] tracking-wider whitespace-nowrap">Pricing:</span>
                <div className="flex gap-4">
                  {(['all', 'free', 'paid'] as const).map((opt) => {
                    const isSelected = feeFilter === opt;
                    return (
                      <button
                        key={opt}
                        onClick={() => setFeeFilter(opt)}
                        className={`relative py-1 cursor-pointer transition-colors text-[10px] hover:text-text-brand ${
                          isSelected ? 'text-accent-brand font-medium' : 'text-muted-brand/80'
                        }`}
                      >
                        {opt === 'all' ? 'All Prices' : opt === 'free' ? 'Complementary' : 'Supported Only'}
                        {isSelected && (
                          <motion.div
                            layoutId="activePricingUnderline"
                            className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-accent-brand"
                            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* Row 2: Advanced Date Filtering (Today, Tomorrow, This Week, This Month, Next Month, Upcoming, Custom range pickers) */}
            <div className="border-t border-primary-brand/5 pt-3.5 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-sans-alt">
              <span className="text-muted-brand font-light text-[9px] uppercase tracking-widest whitespace-nowrap flex items-center gap-1.5">
                <CalendarDays className="w-3.5 h-3.5 text-accent-brand" /> Date Frame:
              </span>
              
              <div className="flex flex-wrap gap-2.5">
                {([
                  { label: 'All Semesters', val: 'all' },
                  { label: 'Today', val: 'today' },
                  { label: 'Tomorrow', val: 'tomorrow' },
                  { label: 'This Week', val: 'this-week' },
                  { label: 'This Month', val: 'this-month' },
                  { label: 'Next Month', val: 'next-month' },
                  { label: 'Upcoming', val: 'upcoming' },
                  { label: 'Custom Range', val: 'custom' }
                ] as const).map((opt) => {
                  const isSelected = dateFilter === opt.val;
                  return (
                    <button
                      key={opt.val}
                      onClick={() => setDateFilter(opt.val)}
                      className={`text-[9px] uppercase tracking-widest px-2.5 py-1 border transition-all cursor-pointer ${
                        isSelected 
                          ? 'bg-accent-brand/10 border-accent-brand text-accent-brand font-medium'
                          : 'bg-primary-brand/5 border-primary-brand/10 text-muted-brand hover:text-text-brand hover:border-primary-brand/35'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>

              {/* Custom Date Picker Fields */}
              <AnimatePresence>
                {dateFilter === 'custom' && (
                  <motion.div
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    className="flex items-center gap-2 bg-primary-brand/5 border border-primary-brand/10 p-1.5 transition-all font-sans text-xs"
                  >
                    <label className="text-[9px] font-sans-alt uppercase tracking-widest text-muted-brand/80">From</label>
                    <input 
                      type="date"
                      value={customStartDate}
                      onChange={(e) => setCustomStartDate(e.target.value)}
                      className="bg-bg-brand border border-primary-brand/20 text-text-brand text-[10px] px-2 py-0.5 focus:outline-none focus:border-accent-brand"
                    />
                    <label className="text-[9px] font-sans-alt uppercase tracking-widest text-muted-brand/80">To</label>
                    <input 
                      type="date"
                      value={customEndDate}
                      onChange={(e) => setCustomEndDate(e.target.value)}
                      className="bg-bg-brand border border-primary-brand/20 text-text-brand text-[10px] px-2 py-0.5 focus:outline-none focus:border-accent-brand"
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Row 3: Advanced Sorting Selection */}
            <div className="border-t border-primary-brand/5 pt-3.5 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-sans-alt">
              <span className="text-muted-brand font-light text-[9px] uppercase tracking-widest whitespace-nowrap flex items-center gap-1">
                <Filter className="w-3.5 h-3.5 text-accent-brand" /> Sort Method:
              </span>
              
              <div className="flex flex-wrap gap-2">
                {[
                  { label: 'Soonest First', val: 'soonest' },
                  { label: 'Latest First', val: 'latest' },
                  { label: 'Most Popular', val: 'popular' },
                  { label: 'Highest Rated', val: 'rating' },
                  { label: 'Deadline Closing Soon', val: 'deadline' },
                  { label: 'Recently Added', val: 'recent' }
                ].map((opt) => {
                  const isSelected = sortBy === opt.val;
                  return (
                    <button
                      key={opt.val}
                      onClick={() => setSortBy(opt.val)}
                      className={`text-[9px] uppercase tracking-widest px-3 py-1 transition-all cursor-pointer flex items-center gap-1 ${
                        isSelected 
                          ? 'bg-primary-brand text-white border border-primary-brand font-semibold shadow-sm'
                          : 'bg-surface-brand/60 border border-primary-brand/10 text-muted-brand hover:text-text-brand'
                      }`}
                    >
                      <span>{opt.label}</span>
                      {isSelected ? <ArrowDown className="w-2.5 h-2.5" /> : null}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Tag Quick Filters */}
            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-primary-brand/5">
              <span className="text-[9px] font-sans-alt tracking-widest uppercase text-muted-brand/85 mr-2">
                curation tags:
              </span>
              <button
                onClick={() => setSelectedTag('all')}
                className={`text-[9px] font-sans px-2.5 py-0.5 rounded transition-colors cursor-pointer ${
                  selectedTag === 'all' 
                    ? 'bg-accent-brand/10 text-accent-brand border border-accent-brand/30 font-medium' 
                    : 'bg-primary-brand/5 hover:bg-primary-brand/10 border border-primary-brand/10 text-muted-brand'
                }`}
              >
                All Tags
              </button>
              {allTags.map((tg) => (
                <button
                  key={tg}
                  onClick={() => setSelectedTag(tg)}
                  className={`text-[9px] font-sans px-2.5 py-0.5 rounded transition-colors cursor-pointer ${
                    selectedTag === tg 
                      ? 'bg-accent-brand/20 text-accent-brand border border-accent-brand/40 font-medium' 
                      : 'bg-primary-brand/5 hover:bg-primary-brand/10 border border-primary-brand/10 text-muted-brand'
                  }`}
                >
                  #{tg}
                </button>
              ))}
            </div>

            {/* Applied filters block */}
            {anyFiltersApplied && (
              <div className="flex flex-wrap items-center justify-between gap-2 bg-primary-brand/5 p-3 border border-primary-brand/10 mt-1">
                <div className="flex items-center gap-2">
                  <span className="font-serif italic text-xs text-accent-brand">Applied Parameters:</span>
                  <div className="flex flex-wrap gap-1.5 text-[9px] font-sans uppercase tracking-wider">
                    {searchTerm && <span className="px-2 py-0.5 bg-surface-brand border border-primary-brand/10">Query: "{searchTerm}"</span>}
                    {selectedType !== 'all' && <span className="px-2 py-0.5 bg-surface-brand border border-primary-brand/10">Domain: {selectedType}</span>}
                    {feeFilter !== 'all' && <span className="px-2 py-0.5 bg-surface-brand border border-primary-brand/10">Pricing: {feeFilter}</span>}
                    {selectedTag !== 'all' && <span className="px-2 py-0.5 bg-surface-brand border border-primary-brand/10">Tag: #{selectedTag}</span>}
                    {dateFilter !== 'all' && <span className="px-2 py-0.5 bg-surface-brand border border-primary-brand/10">Date: {dateFilter}</span>}
                    {customStartDate && <span className="px-2 py-0.5 bg-surface-brand border border-primary-brand/10">Start: {customStartDate}</span>}
                    {customEndDate && <span className="px-2 py-0.5 bg-surface-brand border border-primary-brand/10">End: {customEndDate}</span>}
                  </div>
                </div>
                <button
                  onClick={handleClearFilters}
                  className="text-[10px] font-sans-alt tracking-wider uppercase text-accent-brand hover:opacity-85 underline cursor-pointer"
                >
                  Reset Filter Ledger
                </button>
              </div>
            )}

          </div>
        </div>
      </section>

      {/* 2. Main Dual-Pane Section */}
      <section className="py-8 px-6 sm:px-8 max-w-7xl mx-auto">
        <div id="explore_dual_pane" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: List of cards */}
          <div className="lg:col-span-7 space-y-4 max-h-[850px] overflow-y-auto pr-1 scrollbar-thin">
            
            {isProcessing ? (
              // Luxury skeleton shimmer loading state
              <div className="space-y-4">
                {[1, 2, 3].map((n) => (
                  <div key={n} className="bg-surface-brand p-6 border border-primary-brand/10 space-y-4 animate-pulse">
                    <div className="flex justify-between items-center">
                      <div className="h-4 bg-primary-brand/10 w-20 rounded" />
                      <div className="h-6 bg-primary-brand/10 w-16 rounded" />
                    </div>
                    <div className="h-6 bg-primary-brand/15 w-2/3 rounded" />
                    <div className="h-4 bg-primary-brand/10 w-full rounded" />
                    <div className="grid grid-cols-3 gap-2 pt-2 border-t border-primary-brand/5">
                      <div className="h-4 bg-primary-brand/10 rounded" />
                      <div className="h-4 bg-primary-brand/10 rounded" />
                      <div className="h-4 bg-primary-brand/10 rounded" />
                    </div>
                  </div>
                ))}
              </div>
            ) : sortedAndFilteredEvents.length === 0 ? (
              <div className="bg-surface-brand border border-primary-brand/10 p-16 text-center text-muted-brand">
                <AlertCircle className="w-8 h-8 text-accent-brand mx-auto mb-3 animate-bounce" />
                <p className="text-sm font-serif italic text-text-brand">No selective assemblies found matching the specified parameters.</p>
                <p className="text-[11px] text-muted-brand font-sans mt-1">Refining your filters or resetting the ledger is recommended.</p>
                <button 
                  onClick={handleClearFilters} 
                  className="text-xs text-accent-brand font-sans-alt font-medium tracking-wider uppercase mt-4 border border-primary-brand/25 px-4 py-2 hover:bg-primary-brand/10 cursor-pointer"
                >
                  Restore Directory Settings
                </button>
              </div>
            ) : (
              // Staggered card entry container using Framer Motion
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="show"
                className="space-y-4"
              >
                {sortedAndFilteredEvents.map((event) => {
                  const isActive = activeEvent?.id === event.id;
                  const isSaved = getSavedStatus(event.id);
                  const isApplied = getAppliedStatus(event.id);
                  const cardStats = getDynamicEventStats(event.id);

                  return (
                    <motion.div
                      key={event.id}
                      variants={itemVariants}
                      onClick={() => setActiveEventId(event.id)}
                      whileHover={{ scale: 1.006, y: -2, zIndex: 10 }}
                      className={`group relative p-6 bg-surface-brand cursor-pointer transition-all border ${
                        isActive 
                          ? 'border-accent-brand shadow-lg' 
                          : 'border-primary-brand/10 hover:border-accent-brand/40 hover:shadow-md'
                      }`}
                    >
                      {/* Event cards use a thin 1px accent border, and 3-4px top accent bar with gradient */}
                      <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-primary-brand to-accent-brand" />

                      <div className="flex justify-between items-start mb-3">
                        <div>
                          {/* Domain Tag & Stars */}
                          <div className="flex items-center gap-3">
                            <span className="text-small-caps font-sans-alt text-accent-brand font-medium tracking-widest px-2.5 py-0.5 bg-accent-brand/5 border border-accent-brand/15">
                              {event.type}
                            </span>
                            
                            {/* Stars badge with count */}
                            <div className="flex items-center gap-1 text-[10px] text-accent-brand">
                              <Star className="w-3 h-3 fill-accent-brand" />
                              <span className="font-semibold font-mono">{cardStats.average}</span>
                              <span className="text-muted-brand">({cardStats.count})</span>
                            </div>
                          </div>
                          
                          <h3 className="font-serif text-lg font-normal text-text-brand mt-3 group-hover:text-accent-brand transition-colors">
                            {event.title}
                          </h3>
                        </div>

                        {/* Bookmark Icon button with spring bounce animation */}
                        <motion.button
                          whileTap={{ scale: 1.4 }}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleSaveToggle(event);
                          }}
                          className={`text-[9.5px] font-sans-alt tracking-wider font-medium uppercase px-2.5 py-1 transition-all flex items-center gap-1 cursor-pointer border ${
                            isSaved 
                              ? 'bg-accent-brand/20 border-accent-brand text-accent-brand' 
                              : 'bg-primary-brand/5 border-primary-brand/15 text-muted-brand hover:text-text-brand hover:border-primary-brand/35'
                          }`}
                        >
                          <span>{isSaved ? '✦ Saved' : '◇ Save'}</span>
                        </motion.button>
                      </div>

                      <p className="text-muted-brand font-sans text-xs mb-4 line-clamp-2 leading-relaxed font-light">
                        {event.description}
                      </p>

                      {/* Metadata line footer: Pair models */}
                      <div className="grid grid-cols-3 gap-2 border-t border-primary-brand/5 pt-3 text-[10px] font-sans text-muted-brand font-light">
                        <div className="flex items-center gap-1.5 min-w-0">
                          <MapPin className="w-3.5 h-3.5 text-accent-brand flex-shrink-0" /> 
                          <span className="truncate">{event.location}</span>
                        </div>
                        <div className="flex items-center gap-1.5 min-w-0">
                          <Calendar className="w-3.5 h-3.5 text-accent-brand flex-shrink-0" /> 
                          <span className="truncate">{event.date.split(' to ')[0]}</span>
                        </div>
                        <div className="flex items-center gap-1.5 min-w-0 font-medium text-text-brand">
                          <Award className="w-3.5 h-3.5 text-accent-brand flex-shrink-0" /> 
                          <span className="truncate">{event.fee}</span>
                        </div>
                      </div>

                      <div className="flex justify-between items-center mt-3 pt-3 border-t border-primary-brand/5">
                        <span className="text-[9px] font-sans-alt uppercase tracking-widest text-muted-brand">
                          By • <strong className="text-text-brand font-normal uppercase">{event.organizerName}</strong>
                        </span>
                        {isApplied && (
                          <span className="text-[9px] font-sans font-medium uppercase text-accent-brand border border-accent-brand/20 bg-accent-brand/5 px-2 py-0.5">
                            ✓ File Received
                          </span>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            )}
          </div>

          {/* RIGHT COLUMN: Detailed Inspector Card */}
          <div className="lg:col-span-5 sticky top-24 bg-surface-brand border border-primary-brand/15 p-8 max-h-[850px] overflow-y-auto scrollbar-thin shadow-2xl">
            <AnimatePresence mode="wait">
              {activeEvent ? (
                // Smooth slide up reveal animation when active event changes
                <motion.div 
                  key={activeEvent.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.35, ease: 'easeOut' }}
                  id="inspector_panel" 
                  className="space-y-6"
                >
                  
                  {/* Header */}
                  <div className="relative">
                    <div className="absolute top-0 right-0 font-mono text-[9px] text-muted-brand uppercase tracking-wider">
                      opp_ref #{activeEvent.id.toUpperCase()}
                    </div>
                    
                    <span className="font-sans-alt text-[9px] uppercase tracking-widest text-accent-brand block mb-2.5 font-light">
                      {activeEvent.type.replace('_', ' ')} assembly
                    </span>
                    
                    <h1 className="font-serif text-2xl sm:text-3xl font-light text-text-brand leading-snug">
                      {activeEvent.title}
                    </h1>
                    
                    <span className="block text-xs font-serif italic text-accent-brand font-medium mt-1">
                      Curation Lead: {activeEvent.organizerName}
                    </span>

                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {activeEvent.tags.map(t => (
                        <span key={t} className="text-[9px] font-sans bg-primary-brand/5 border border-primary-brand/10 text-muted-brand px-2 py-0.5">
                          #{t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <hr className="border-primary-brand/10" />

                  {/* Logistics */}
                  <div className="space-y-2 text-xs font-sans">
                    <div className="flex justify-between border-b border-primary-brand/5 pb-1">
                      <span className="text-muted-brand font-light">ADMISSION PREMIUM:</span>
                      <span className="text-text-brand font-medium">{activeEvent.fee}</span>
                    </div>
                    <div className="flex justify-between border-b border-primary-brand/5 pb-1">
                      <span className="text-muted-brand font-light">SEM_DATES:</span>
                      <span className="text-text-brand font-medium">{activeEvent.date}</span>
                    </div>
                    <div className="flex justify-between border-b border-primary-brand/5 pb-1">
                      <span className="text-muted-brand font-light">CONVENTION HUB:</span>
                      <span className="text-text-brand font-medium">{activeEvent.location}</span>
                    </div>
                    <div className="flex justify-between border-b border-primary-brand/5 pb-1">
                      <span className="text-transparent bg-gradient-to-r from-primary-brand to-accent-brand bg-clip-text font-semibold">APPLICATION WINDOW:</span>
                      <span className="text-accent-brand font-medium">{activeEvent.applicationDeadline}</span>
                    </div>
                    <div className="flex justify-between pb-1">
                      <span className="text-muted-brand font-light">REGISTRAL SIZE:</span>
                      <span className="text-text-brand font-medium">
                        {activeEvent.registeredCount} / {activeEvent.maxParticipants} Active Delegates
                      </span>
                    </div>
                  </div>

                  <hr className="border-primary-brand/10" />

                  {/* Narrative */}
                  <div className="space-y-2 text-left">
                    <h4 className="font-serif text-xs uppercase tracking-widest text-accent-brand font-medium">
                      Curation Agenda & Context
                    </h4>
                    <p className="text-xs font-sans text-muted-brand leading-relaxed font-light whitespace-pre-wrap">
                      {activeEvent.fullDescription}
                    </p>
                  </div>

                  {/* Eligibility requirements */}
                  <div className="bg-primary-brand/5 border border-primary-brand/15 p-4 space-y-1.5 text-left">
                    <h4 className="font-sans-alt text-[9px] tracking-widest uppercase text-accent-brand font-medium flex items-center gap-1.5">
                      <Award className="w-3.5 h-3.5 text-accent-brand" /> Selectivity & Eligibility
                    </h4>
                    <p className="text-[11px] font-sans text-muted-brand leading-relaxed font-light">
                      {activeEvent.eligibility}
                    </p>
                  </div>

                  {/* Agenda */}
                  {activeEvent.agenda && (
                    <div className="space-y-2 text-left">
                      <h4 className="font-serif text-xs uppercase tracking-widest text-accent-brand font-medium">
                        Assembly Itinerary
                      </h4>
                      <div className="space-y-1.5 font-sans text-[11px] text-muted-brand">
                        {activeEvent.agenda.map((agStep, sIdx) => (
                          <div key={sIdx} className="flex gap-2 p-2 bg-primary-brand/5 border border-primary-brand/5 rounded-sm">
                            <span className="text-accent-brand font-medium">[{sIdx + 1}]</span>
                            <span className="font-light">{agStep}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <hr className="border-primary-brand/10" />

                  {/* Cohort Peer Reviews and Rating Section */}
                  <div className="space-y-4 text-left">
                    <div className="flex justify-between items-center">
                      <h4 className="font-serif text-xs uppercase tracking-widest text-accent-brand font-medium">
                        Cohort Endorsements ({activeStats.count})
                      </h4>
                      
                      {/* Dynamic aggregate metrics */}
                      <div className="flex items-center gap-1.5 text-xs bg-accent-brand/5 px-2 py-0.5 border border-accent-brand/20">
                        <Star className="w-3.5 h-3.5 text-accent-brand fill-accent-brand" />
                        <span className="font-bold text-text-brand font-mono">{activeStats.average}</span>
                        <span className="text-[9px] text-muted-brand font-sans">Index</span>
                      </div>
                    </div>

                    {activeReviews.length === 0 ? (
                      <p className="text-[11px] font-sans italic text-muted-brand/70 font-light bg-primary-brand/5 p-3 text-center border border-dashed border-primary-brand/10">
                        No custom peer critiques submitted to this assembly yet. Be the first to publish a review below!
                      </p>
                    ) : (
                      <div className="space-y-3 max-h-[220px] overflow-y-auto pr-1">
                        {activeReviews.map((rev) => (
                          <div key={rev.id} className="border-l-2 border-accent-brand pl-3.5 py-2 space-y-1.5 bg-primary-brand/5 border-t border-r border-b border-primary-brand/10">
                            <div className="flex justify-between items-center">
                              <span className="font-serif text-[11px] text-text-brand font-medium uppercase tracking-wide">{rev.studentName}</span>
                              <div className="flex items-center gap-1">
                                {[1,2,3,4,5].map(st => (
                                  <Star key={st} className={`w-2.5 h-2.5 ${st <= rev.rating ? 'text-accent-brand fill-accent-brand' : 'text-muted-brand/30'}`} />
                                ))}
                              </div>
                            </div>
                            <p className="text-[10.5px] font-sans text-muted-brand leading-relaxed italic font-light">
                              "{rev.comment}"
                            </p>
                            <span className="block text-[8px] font-mono text-muted-brand/60 text-right">
                              Published: {rev.createdAt.split('T')[0]}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Integrated dynamic star ratings & peer written review form */}
                    {currentUser ? (
                      <div className="border border-primary-brand/15 bg-primary-brand/5 p-4 mt-3 space-y-3">
                        <span className="block font-sans-alt text-[9px] tracking-widest uppercase text-accent-brand font-semibold">Publish Seminar Appraisal Critique</span>
                        
                        {inlineSuccess ? (
                          <motion.div 
                            initial={{ scale: 0.95, opacity: 0 }} 
                            animate={{ scale: 1, opacity: 1 }} 
                            className="bg-accent-brand/10 border border-accent-brand/35 text-accent-brand p-3 text-center text-xs font-sans-alt uppercase tracking-widest font-medium"
                          >
                            ✓ Ledger updated successfully!
                          </motion.div>
                        ) : (
                          <form onSubmit={handleInlineReviewSubmit} className="space-y-3">
                            {/* Stars rating picker */}
                            <div>
                              <span className="block text-[8px] font-sans-alt text-muted-brand uppercase tracking-wider mb-1">Stature Assessment:</span>
                              <div className="flex gap-1.5">
                                {[1, 2, 3, 4, 5].map((star) => (
                                  <button
                                    key={star}
                                    type="button"
                                    onClick={() => setInlineRating(star)}
                                    onMouseEnter={() => setInlineHoverRating(star)}
                                    onMouseLeave={() => setInlineHoverRating(null)}
                                    className="cursor-pointer transition-colors"
                                  >
                                    <Star
                                      className={`w-4 h-4 ${
                                        (inlineHoverRating !== null ? star <= inlineHoverRating : star <= inlineRating)
                                          ? 'text-accent-brand fill-accent-brand'
                                          : 'text-muted-brand/30'
                                      }`}
                                    />
                                  </button>
                                ))}
                              </div>
                            </div>

                            {/* Written commentary */}
                            <div>
                              <textarea
                                required
                                rows={3}
                                value={inlineComment}
                                onChange={(e) => setInlineComment(e.target.value)}
                                placeholder="State academic depth, peer network caliber, or boarding standards..."
                                className="w-full bg-bg-brand border border-primary-brand/20 p-2.5 text-[11px] text-text-brand focus:outline-none focus:border-accent-brand resize-none font-sans"
                              />
                              {validationError && (
                                <p className="text-[10px] text-red-400 font-sans mt-1 animate-shake">{validationError}</p>
                              )}
                              <div className="flex justify-between text-[8px] font-mono text-muted-brand/70 mt-1">
                                <span>Note: minimum 15 characters</span>
                                <span>{inlineComment.length} chars</span>
                              </div>
                            </div>

                            <button
                              type="submit"
                              disabled={inlineComment.length < 15}
                              className="w-full bg-primary-brand hover:opacity-95 disabled:bg-primary-brand/10 disabled:text-muted-brand/40 text-white text-[9px] font-sans-alt tracking-widest uppercase font-semibold py-2 transition-all cursor-pointer"
                            >
                              Publish Peer Review
                            </button>
                          </form>
                        )}
                      </div>
                    ) : (
                      <span className="block text-[9px] font-sans italic text-muted-brand/80 bg-primary-brand/5 p-3 text-center border border-primary-brand/10">
                        * Peer reviews require credentials folder login.
                      </span>
                    )}
                  </div>

                  {/* Apply Button */}
                  <div className="pt-4">
                    {getAppliedStatus(activeEvent.id) ? (
                      <div className="text-center bg-accent-brand/10 text-accent-brand border border-accent-brand/25 py-3.5 font-sans-alt text-xs tracking-widest font-bold uppercase select-none">
                        ✓ APPLICATION DOCUMENT SECURED
                      </div>
                    ) : (
                      <button
                        onClick={() => setApplyModalOpen(true)}
                        className="w-full text-center bg-primary-brand hover:opacity-90 text-white py-3.5 font-sans text-xs tracking-widest uppercase font-medium shadow-md transition-all cursor-pointer"
                      >
                        Process Secure Access Application
                      </button>
                    )}
                  </div>

                </motion.div>
              ) : (
                <div className="py-20 text-center">
                  <p className="italic font-serif text-muted-brand text-xs font-light">
                    Please select an item in the directory list to examine its registry manifest.
                  </p>
                </div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </section>

      {/* Access Apply Modals */}
      {activeEvent && (
        <ApplyModal
          isOpen={applyModalOpen}
          onClose={() => setApplyModalOpen(false)}
          targetId={activeEvent.id}
          targetTitle={activeEvent.title}
          targetType="event"
        />
      )}

    </div>
  );
};
