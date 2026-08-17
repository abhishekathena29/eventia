import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Star, Shield } from 'lucide-react';

interface ReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  targetId: string;
  targetTitle: string;
}

export const ReviewModal: React.FC<ReviewModalProps> = ({
  isOpen,
  onClose,
  targetId,
  targetTitle
}) => {
  const { submitReview } = useApp();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [hoveredRating, setHoveredRating] = useState<number | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (comment.length < 15) return;

    submitReview(targetId, rating, comment);
    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
      setComment('');
      setRating(5);
      onClose();
    }, 1500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
      <div className="relative w-full max-w-md rounded-xl border border-neutral-200 bg-white p-8 shadow-2xl text-neutral-800">
        
        <div className="mb-6">
          <span className="inline-flex items-center gap-1 font-mono text-[9px] tracking-widest uppercase text-amber-800 mb-1">
            <Shield className="w-3 h-3 text-amber-600" /> Academic Peer Review
          </span>
          <h3 className="font-serif text-2xl font-normal text-neutral-950 leading-tight">
            Review: {targetTitle}
          </h3>
        </div>

        {success ? (
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 p-6 rounded-lg text-center font-sans space-y-2">
            <h4 className="font-serif font-bold text-sm">Review Submitted</h4>
            <p className="text-xs">Your academic feedback is published on our secure network ledger.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Rating Stars Selection */}
            <div>
              <label className="block text-[10px] font-mono tracking-widest uppercase text-neutral-400 mb-2">
                Stature Assessment Rating *
              </label>
              <div className="flex gap-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoveredRating(star)}
                    onMouseLeave={() => setHoveredRating(null)}
                    className="text-neutral-300 hover:text-amber-500 transition-colors"
                  >
                    <Star
                      className={`w-6 h-6 ${
                        (hoveredRating !== null ? star <= hoveredRating : star <= rating)
                          ? 'text-amber-500 fill-current'
                          : 'text-neutral-200'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Critique Comment Area */}
            <div>
              <label className="block text-[10px] font-mono tracking-widest uppercase text-neutral-400 mb-2">
                Written Evaluation & Critique *
              </label>
              <textarea
                required
                rows={4}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Detail the academic severity, food/accommodation quality, network caliber, and developmental outputs..."
                className="w-full bg-neutral-50 border border-neutral-200 rounded-lg p-3 text-xs focus:outline-none focus:ring-1 focus:ring-neutral-900 focus:bg-white resize-none font-sans"
              ></textarea>
              <div className="flex justify-between items-center mt-1 text-[10px] font-mono text-neutral-400">
                <span>Minimum 15 characters</span>
                <span>{comment.length} chars</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="rounded border border-neutral-200 py-2 text-xs font-mono tracking-wider uppercase text-neutral-500 hover:bg-neutral-50"
              >
                Dismiss
              </button>
              <button
                type="submit"
                disabled={comment.length < 15}
                className="rounded bg-neutral-950 hover:bg-neutral-800 disabled:bg-neutral-200 disabled:text-neutral-400 py-2 text-xs font-mono tracking-wider uppercase text-white font-bold transition-all"
              >
                Publish Review
              </button>
            </div>
          </form>
        )}

      </div>
    </div>
  );
};
