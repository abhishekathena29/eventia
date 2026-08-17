import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Shield, Sparkles } from 'lucide-react';

interface ApplyModalProps {
  isOpen: boolean;
  onClose: () => void;
  targetId: string;
  targetTitle: string;
  targetType: 'event' | 'opportunity';
}

export const ApplyModal: React.FC<ApplyModalProps> = ({
  isOpen,
  onClose,
  targetId,
  targetTitle,
  targetType
}) => {
  const { applyToItem, currentStudent } = useApp();
  const [coverLetter, setCoverLetter] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (coverLetter.length < 50) {
      setError('To maintain Eventia’s selective standard, your statement of intent must be at least 50 characters.');
      return;
    }

    const applied = applyToItem(targetId, targetType, coverLetter);
    if (applied) {
      setSuccess(true);
      setTimeout(() => {
        setSuccess(false);
        setCoverLetter('');
        onClose();
      }, 2000);
    } else {
      setError('You have already submitted an application to this selective opportunity.');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
      <div className="relative w-full max-w-lg rounded-xl border border-neutral-200 bg-white p-8 shadow-2xl text-neutral-800">
        
        {/* Header */}
        <div className="mb-6">
          <span className="inline-flex items-center gap-1 font-mono text-[9px] tracking-widest uppercase text-amber-800 mb-1">
            <Shield className="w-3 h-3 text-amber-600" /> Executive Submission Protocol
          </span>
          <h3 className="font-serif text-2xl font-normal text-neutral-950 leading-tight">
            Apply: {targetTitle}
          </h3>
          <p className="text-[10px] text-neutral-400 mt-1 uppercase font-mono">
            Submitting as: {currentStudent?.name} ({currentStudent?.college})
          </p>
        </div>

        {success ? (
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-6 rounded-lg text-center font-sans space-y-2">
            <Sparkles className="w-8 h-8 text-emerald-600 mx-auto" />
            <h4 className="font-serif font-bold text-sm">Application Filed Successfully</h4>
            <p className="text-xs">Your academic file has been wired to the organizer for appraisal.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="bg-red-50 border border-red-100 text-red-700 p-3 rounded-lg text-xs font-sans">
                {error}
              </div>
            )}

            <div>
              <label className="block text-[10px] font-mono tracking-widest uppercase text-neutral-400 mb-2">
                Statement of Intent & Cover Letter *
              </label>
              <textarea
                required
                rows={6}
                value={coverLetter}
                onChange={(e) => setCoverLetter(e.target.value)}
                placeholder="Exemplify your academic standing, relevant projects, why you are qualified for this elite placement, and what you aim to contribute to the cohort..."
                className="w-full bg-neutral-50 border border-neutral-200 rounded-lg p-3 text-xs text-neutral-900 focus:outline-none focus:ring-1 focus:ring-neutral-900 focus:bg-white resize-none font-sans leading-relaxed"
              ></textarea>
              <div className="flex justify-between items-center mt-1 text-[10px] font-mono text-neutral-400">
                <span>Minimum: 50 chars</span>
                <span>Count: {coverLetter.length} chars</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded border border-neutral-200 py-2.5 text-xs font-mono tracking-wider uppercase text-neutral-500 hover:bg-neutral-50"
              >
                Retract
              </button>
              <button
                type="submit"
                className="rounded bg-neutral-950 hover:bg-neutral-800 py-2.5 text-xs font-mono tracking-wider uppercase text-white font-bold"
              >
                Dispatch File
              </button>
            </div>
          </form>
        )}

      </div>
    </div>
  );
};
