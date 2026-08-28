import React, { useEffect, useState } from 'react';
import { Photo } from '../types';
import { X, ChevronLeft, ChevronRight, Heart, MapPin, Camera, Sparkles, Share2, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export interface LightboxProps {
  photo: Photo | null;
  photos?: Photo[];
  allPhotos?: Photo[];
  isOpen?: boolean;
  onClose: () => void;
  onSelectPhoto?: (photo: Photo) => void;
  onNavigatePhoto?: (photo: Photo) => void;
  isFavorite?: boolean;
  isFavorited?: boolean;
  onToggleFavorite: (photoId: string) => void;
}

export const Lightbox: React.FC<LightboxProps> = ({
  photo,
  photos,
  allPhotos,
  onClose,
  onSelectPhoto,
  onNavigatePhoto,
  isFavorite,
  isFavorited,
  onToggleFavorite,
}) => {
  const [copied, setCopied] = useState(false);
  const photoList = photos && photos.length > 0 ? photos : (allPhotos || []);
  const selectPhoto = onSelectPhoto || onNavigatePhoto || (() => {});
  const favoriteState = isFavorite ?? isFavorited ?? false;

  const currentIndex = photo && photoList ? photoList.findIndex(p => p.id === photo.id) : -1;

  const handlePrev = () => {
    if (!photoList || photoList.length <= 1) return;
    if (currentIndex > 0) {
      selectPhoto(photoList[currentIndex - 1]);
    } else {
      selectPhoto(photoList[photoList.length - 1]);
    }
  };

  const handleNext = () => {
    if (!photoList || photoList.length <= 1) return;
    if (currentIndex < photoList.length - 1 && currentIndex >= 0) {
      selectPhoto(photoList[currentIndex + 1]);
    } else {
      selectPhoto(photoList[0]);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!photo) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [photo, photoList, currentIndex]);

  if (!photo) return null;

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-xl p-4 md:p-8"
        onClick={onClose}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 z-50 p-3 rounded-full bg-neutral-900/80 hover:bg-neutral-800 text-neutral-300 hover:text-amber-400 border border-neutral-700/50 transition-all duration-200"
          aria-label="Close Lightbox"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Navigation Arrows */}
        <button
          onClick={(e) => { e.stopPropagation(); handlePrev(); }}
          className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-50 p-3.5 rounded-full bg-neutral-900/80 hover:bg-amber-500 hover:text-neutral-950 text-neutral-200 border border-neutral-700/50 transition-all duration-200"
          aria-label="Previous Photo"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <button
          onClick={(e) => { e.stopPropagation(); handleNext(); }}
          className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-50 p-3.5 rounded-full bg-neutral-900/80 hover:bg-amber-500 hover:text-neutral-950 text-neutral-200 border border-neutral-700/50 transition-all duration-200"
          aria-label="Next Photo"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Main Content Area */}
        <motion.div
          key={photo.id}
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
          className="relative max-w-5xl w-full max-h-[90vh] flex flex-col items-center justify-center rounded-2xl overflow-hidden glass-panel border border-amber-500/20 shadow-2xl"
        >
          {/* Image Container */}
          <div className="relative w-full flex items-center justify-center max-h-[68vh] overflow-hidden bg-neutral-950/80">
            <img
              src={photo.image}
              alt={photo.title}
              className="max-h-[68vh] w-auto max-w-full object-contain select-none"
            />
            {photo.featured && (
              <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/90 text-neutral-950 text-xs font-semibold uppercase tracking-wider backdrop-blur-md">
                <Sparkles className="w-3.5 h-3.5" /> Featured Piece
              </div>
            )}
          </div>

          {/* Details Bar */}
          <div className="w-full p-5 md:p-6 bg-gradient-to-t from-neutral-950 via-neutral-900 to-neutral-900/90 border-t border-neutral-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="text-xs font-medium uppercase tracking-widest text-amber-400/90 px-2.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/20">
                  {photo.categoryName || 'Fine Art'}
                </span>
                {photo.location && (
                  <span className="text-xs text-neutral-400 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-neutral-500" />
                    {photo.location}
                  </span>
                )}
              </div>
              <h3 className="text-xl md:text-2xl font-bold font-cinzel text-white tracking-wide">
                {photo.title}
              </h3>
              {photo.description && (
                <p className="text-sm text-neutral-300 line-clamp-2">
                  {photo.description}
                </p>
              )}
              {photo.cameraGear && (
                <div className="text-xs text-neutral-400 flex items-center gap-1.5 pt-1">
                  <Camera className="w-3.5 h-3.5 text-amber-500/70" />
                  <span>{photo.cameraGear}</span>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3 self-end md:self-center shrink-0">
              <button
                onClick={() => onToggleFavorite(photo.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-sm font-medium transition-all duration-200 ${
                  favoriteState
                    ? 'bg-rose-500/20 text-rose-300 border-rose-500/40 hover:bg-rose-500/30'
                    : 'bg-neutral-800/80 text-neutral-300 border-neutral-700 hover:text-rose-400 hover:border-rose-500/30'
                }`}
              >
                <Heart className={`w-4 h-4 ${favoriteState ? 'fill-rose-500 text-rose-500' : ''}`} />
                <span>{favoriteState ? 'Favorited' : 'Favorite'}</span>
              </button>

              <button
                onClick={handleShare}
                className="flex items-center gap-1.5 px-3 py-2.5 rounded-xl bg-neutral-800/80 text-neutral-300 border border-neutral-700 hover:text-amber-400 hover:border-amber-500/40 transition-all duration-200"
                title="Copy Link"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    <span className="text-xs text-emerald-400">Copied!</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-4 h-4" />
                    <span className="text-xs">Share</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};
