import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ApplyModal } from '../components/ApplyModal';
import { Star, Shield, MapPin, Calendar, Trash2 } from 'lucide-react';

interface SavedItemsProps {
  onSetView: (view: string) => void;
  onSelectEvent?: (id: string) => void;
  onSelectOpp?: (id: string) => void;
}

export const SavedItems: React.FC<SavedItemsProps> = ({ 
  onSetView, 
  onSelectEvent, 
  onSelectOpp 
}) => {
  const { state, currentUser, unsaveItem } = useApp();

  const [applyModalOpen, setApplyModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<{ id: string; title: string; type: 'event' | 'opportunity' } | null>(null);

  if (!currentUser) {
    return (
      <div className="bg-bg-brand text-text-brand py-20 text-center font-sans transition-colors duration-500">
        <p className="text-muted-brand font-light text-sm">Authentication is required to view your saved opportunities book.</p>
      </div>
    );
  }

  // Filter items relative to current student
  const studentSaved = state.savedItems.filter(s => s.studentId === currentUser.id);

  const displaySavedList = studentSaved.map(saved => {
    const details = state.events.find(e => e.id === saved.targetId);
    return details ? { ...saved, details } : null;
  }).filter(Boolean) as any[];

  const handleOpenApply = (id: string, title: string, type: 'event' | 'opportunity') => {
    setSelectedItem({ id, title, type });
    setApplyModalOpen(true);
  };

  const handleInspect = (id: string, type: 'event' | 'opportunity') => {
    if (onSelectEvent) onSelectEvent(id);
    onSetView('explore');
  };

  const getAppliedStatus = (id: string, type: 'event' | 'opportunity') => {
    return state.applications.some(
      a => a.studentId === currentUser.id && a.targetId === id && a.targetType === type
    );
  };

  return (
    <div className="bg-bg-brand text-text-brand transition-colors duration-500 min-h-screen py-12 px-6 sm:px-8">
      <div className="max-w-5xl mx-auto space-y-8 text-left">
        
        {/* Header Decoration */}
        <div className="text-center md:text-left md:flex justify-between items-end border-b border-primary-brand/10 pb-4">
          <div>
            <span className="font-sans-alt text-[9px] uppercase tracking-widest text-accent-brand block mb-1">
              student inventory book
            </span>
            <h1 className="font-serif text-3xl font-light tracking-tight text-text-brand">
              Saved Prestige Portfolios
            </h1>
          </div>
          <p className="text-xs font-sans text-muted-brand mt-2 md:mt-0 font-light">
            Ledger contains: <strong className="text-text-brand font-medium">{displaySavedList.length} curated bookings</strong>
          </p>
        </div>

        {displaySavedList.length === 0 ? (
          <div className="bg-surface-brand border border-primary-brand/15 p-16 text-center transition-colors">
            <Star className="w-8 h-8 text-accent-brand/40 mx-auto mb-4 animate-pulse" />
            <h3 className="font-serif text-xl font-light text-text-brand mb-2">Saved Portfolio Ledger Empty</h3>
            <p className="text-xs text-muted-brand max-w-sm mx-auto mb-6 leading-relaxed font-light">
              Explore our flagged academic symposiums and secure assemblies, then toggle "◇ Save" to cache items here.
            </p>
            <div className="flex justify-center gap-4 font-sans text-xs">
              <button
                onClick={() => onSetView('explore')}
                className="bg-primary-brand hover:opacity-95 text-white px-5 py-2.5 font-medium transition-colors cursor-pointer"
              >
                Scan Assemblies
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {displaySavedList.map((item) => {
              const details = item.details;
              const typeLabel = item.targetType.replace('_', ' ');
              const isApplied = getAppliedStatus(details.id, item.targetType);
              const feeStipendLabel = details.fee;

              return (
                <div 
                  key={item.id}
                  className="relative bg-surface-brand border border-primary-brand/15 p-6 transition-all sm:flex justify-between items-center gap-6"
                >
                  {/* Top accent bar */}
                  <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-primary-brand to-accent-brand" />

                  <div className="flex-1 space-y-2 text-left">
                    <div className="flex flex-wrap items-center gap-3">
                      {/* Badge */}
                      <span className="text-small-caps font-sans-alt text-accent-brand font-medium tracking-widest px-2 py-0.5 bg-accent-brand/5 border border-accent-brand/20">
                        {typeLabel}
                      </span>
                      <span className="text-[10px] text-muted-brand font-mono">
                        OPP_REF: #{details.id.substring(0, 5).toUpperCase()}
                      </span>
                    </div>

                    <h3 className="font-serif text-lg font-normal text-text-brand leading-snug">
                      {details.title}
                    </h3>

                    <div className="flex flex-wrap gap-x-6 gap-y-1 text-[11px] font-sans text-muted-brand font-light">
                      <span className="flex items-center gap-1.5">
                        <Shield className="w-3.5 h-3.5 text-accent-brand" /> {details.organizerName}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-accent-brand" /> {details.location}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-accent-brand" /> Deadline: {details.applicationDeadline}
                      </span>
                    </div>
                  </div>

                  {/* Actions Column */}
                  <div className="mt-4 sm:mt-0 flex flex-col sm:items-end gap-2 shrink-0">
                    <div className="text-left sm:text-right">
                      <span className="block text-[8px] font-sans-alt text-muted-brand/75 uppercase tracking-widest">
                        {item.targetType === 'event' ? 'COMPLEMENT COST' : 'LONG-TERM PAYOUT'}
                      </span>
                      <span className="text-xs font-semibold font-mono text-text-brand">
                        {feeStipendLabel}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 mt-2">
                      {/* Unsave action */}
                      <button
                        onClick={() => unsaveItem(details.id, item.targetType)}
                        className="p-2 border border-primary-brand/15 bg-bg-brand/40 hover:bg-red-500/10 text-muted-brand hover:text-red-400 hover:border-red-400/30 transition-colors cursor-pointer"
                        title="Remove from Saved Ledger"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>

                      {/* Detail jump */}
                      <button
                        onClick={() => handleInspect(details.id, item.targetType)}
                        className="border border-primary-brand/15 bg-bg-brand/40 hover:bg-surface-brand text-text-brand hover:border-primary-brand/35 px-3 py-2 text-[10px] font-sans-alt tracking-widest uppercase transition-colors cursor-pointer"
                      >
                        Inspect
                      </button>

                      {/* Application trigger */}
                      {isApplied ? (
                        <span className="bg-accent-brand/10 border border-accent-brand/20 text-accent-brand px-3 py-2 text-[10px] font-sans-alt tracking-widest font-semibold uppercase inline-block">
                          ✓ Filed
                        </span>
                      ) : (
                        <button
                          onClick={() => handleOpenApply(details.id, details.title, item.targetType)}
                          className="bg-primary-brand hover:opacity-90 text-white px-3.5 py-2 text-[10px] font-sans-alt tracking-widest uppercase font-medium shadow-sm transition-colors cursor-pointer"
                        >
                          APPLY
                        </button>
                      )}
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        )}

      </div>

      {/* Modal */}
      {selectedItem && (
        <ApplyModal
          isOpen={applyModalOpen}
          onClose={() => setApplyModalOpen(false)}
          targetId={selectedItem.id}
          targetTitle={selectedItem.title}
          targetType={selectedItem.type}
        />
      )}

    </div>
  );
};
