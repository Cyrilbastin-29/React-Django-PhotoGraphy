import React from 'react';
import { Photo, User } from '../types';
import { Heart, Camera, Eye, Trash2, ArrowRight } from 'lucide-react';

interface FavoritesPageProps {
  favoritePhotos: Photo[];
  currentUser: User | null;
  onSelectPhoto: (photo: Photo) => void;
  onRemoveFavorite: (photoId: string) => void;
  setActiveTab: (tab: string) => void;
  onOpenAuthModal: () => void;
}

export const FavoritesPage: React.FC<FavoritesPageProps> = ({
  favoritePhotos,
  currentUser,
  onSelectPhoto,
  onRemoveFavorite,
  setActiveTab,
  onOpenAuthModal,
}) => {
  return (
    <div className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-bold uppercase tracking-wider">
          <Heart className="w-4 h-4 fill-rose-500" />
          <span>My Inspiration Moodboard</span>
        </div>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-cinzel text-white">
          Saved Favorite Photographs
        </h1>
        <p className="text-sm sm:text-base text-neutral-400 font-light">
          Your personalized collection of photographs saved for your upcoming wedding, portrait moodboard, or commercial shoot.
        </p>
      </div>

      {!currentUser ? (
        <div className="text-center py-16 glass-panel rounded-3xl border border-neutral-800 space-y-4 max-w-md mx-auto">
          <Heart className="w-12 h-12 text-rose-500/50 mx-auto" />
          <h3 className="text-xl font-bold font-cinzel text-white">Please Sign In</h3>
          <p className="text-xs text-neutral-400">
            Sign in to synchronize your favorite photographs across sessions and devices.
          </p>
          <button
            onClick={onOpenAuthModal}
            className="px-6 py-2.5 rounded-xl gold-btn text-xs font-bold uppercase tracking-wider"
          >
            Sign In / Register
          </button>
        </div>
      ) : favoritePhotos.length === 0 ? (
        <div className="text-center py-20 glass-panel rounded-3xl border border-neutral-800 space-y-4 max-w-lg mx-auto">
          <Heart className="w-12 h-12 text-neutral-600 mx-auto" />
          <h3 className="text-xl font-bold font-cinzel text-white">No Saved Photos Yet</h3>
          <p className="text-xs text-neutral-400">
            Browse our gallery and click the heart icon on any photograph to add it to your private moodboard.
          </p>
          <button
            onClick={() => { setActiveTab('gallery'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="px-6 py-2.5 rounded-xl gold-btn text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2"
          >
            <Camera className="w-4 h-4" />
            <span>Explore Visual Gallery</span>
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex items-center justify-between px-2">
            <span className="text-xs text-neutral-400">
              Total Saved: <strong className="text-rose-400">{favoritePhotos.length}</strong> photos
            </span>
            <button
              onClick={() => { setActiveTab('booking'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="text-xs text-amber-400 hover:underline flex items-center gap-1 font-semibold"
            >
              <span>Book a shoot based on these styles</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {favoritePhotos.map((photo) => (
              <div
                key={photo.id}
                className="group relative rounded-2xl overflow-hidden glass-panel border border-neutral-800 shadow-xl"
              >
                <div className="aspect-[4/3] overflow-hidden bg-neutral-950">
                  <img
                    src={photo.image}
                    alt={photo.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="p-4 flex items-center justify-between bg-neutral-950">
                  <div>
                    <p className="text-xs font-bold font-cinzel text-white truncate max-w-[180px]">
                      {photo.title}
                    </p>
                    <p className="text-[10px] text-amber-400">{photo.categoryName}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onSelectPhoto(photo)}
                      className="p-2 rounded-lg bg-neutral-800 hover:bg-amber-500 hover:text-black text-neutral-200 transition-colors"
                      title="View Fullscreen"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => onRemoveFavorite(photo.id)}
                      className="p-2 rounded-lg bg-rose-500/20 text-rose-300 hover:bg-rose-500 hover:text-white transition-colors"
                      title="Remove from favorites"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
