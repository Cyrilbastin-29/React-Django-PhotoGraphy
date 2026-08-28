import React, { useState, useMemo } from 'react';
import { Photo, Category } from '../types';
import { Search, Filter, Sparkles, Heart, Eye, MapPin, Camera, SlidersHorizontal } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface GalleryPageProps {
  photos: Photo[];
  categories: Category[];
  onSelectPhoto: (photo: Photo) => void;
  favorites?: string[];
  onToggleFavorite: (photoId: string) => void;
}

export const GalleryPage: React.FC<GalleryPageProps> = ({
  photos,
  categories,
  onSelectPhoto,
  favorites = [],
  onToggleFavorite,
}) => {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [onlyFeatured, setOnlyFeatured] = useState<boolean>(false);

  const filteredPhotos = useMemo(() => {
    return photos.filter((photo) => {
      // Category filter
      if (selectedCategoryId !== 'all' && photo.categoryId !== selectedCategoryId) {
        return false;
      }
      // Featured filter
      if (onlyFeatured && !photo.featured) {
        return false;
      }
      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = photo.title.toLowerCase().includes(q);
        const matchesDesc = photo.description?.toLowerCase().includes(q);
        const matchesCat = photo.categoryName?.toLowerCase().includes(q);
        const matchesLoc = photo.location?.toLowerCase().includes(q);
        if (!matchesTitle && !matchesDesc && !matchesCat && !matchesLoc) {
          return false;
        }
      }
      return true;
    });
  }, [photos, selectedCategoryId, onlyFeatured, searchQuery]);

  return (
    <div className="pt-28 pb-20 space-y-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider">
          <Camera className="w-4 h-4" />
          <span>Complete Portfolio</span>
        </div>
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold font-cinzel text-white">
          Visual Gallery
        </h1>
        <p className="text-sm sm:text-base text-neutral-400 font-light">
          Explore award-winning fine-art wedding, portrait, and editorial captures from Cyril Bastin A.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="glass-panel p-4 md:p-6 rounded-2xl border border-neutral-800 space-y-4">
        {/* Top Controls: Search and Featured Toggle */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title, location, style..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-neutral-900/90 border border-neutral-800 focus:border-amber-500/50 focus:outline-none text-sm text-white placeholder-neutral-500 transition-colors"
            />
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
            <button
              onClick={() => setOnlyFeatured(!onlyFeatured)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider flex items-center gap-2 border transition-all ${
                onlyFeatured
                  ? 'bg-amber-500 text-black border-amber-400 font-bold'
                  : 'bg-neutral-900 text-neutral-300 border-neutral-800 hover:border-neutral-700'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Featured Only</span>
            </button>

            <span className="text-xs text-neutral-400 font-medium">
              Showing <strong className="text-amber-400">{filteredPhotos.length}</strong> photos
            </span>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none pt-2 border-t border-neutral-850">
          <button
            onClick={() => setSelectedCategoryId('all')}
            className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-all ${
              selectedCategoryId === 'all'
                ? 'bg-amber-500 text-neutral-950 shadow-md font-bold'
                : 'bg-neutral-900 text-neutral-400 hover:text-white hover:bg-neutral-800'
            }`}
          >
            All Work ({photos.length})
          </button>

          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategoryId(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-all ${
                selectedCategoryId === cat.id
                  ? 'bg-amber-500 text-neutral-950 shadow-md font-bold'
                  : 'bg-neutral-900 text-neutral-400 hover:text-white hover:bg-neutral-800'
              }`}
            >
              {cat.name} ({photos.filter(p => p.categoryId === cat.id).length})
            </button>
          ))}
        </div>
      </div>

      {/* Masonry / Responsive Grid */}
      {filteredPhotos.length === 0 ? (
        <div className="text-center py-20 glass-panel rounded-2xl border border-neutral-800 space-y-4">
          <Camera className="w-12 h-12 text-neutral-600 mx-auto" />
          <h3 className="text-lg font-cinzel font-bold text-white">No Photographs Found</h3>
          <p className="text-xs text-neutral-400 max-w-sm mx-auto">
            Try adjusting your search keywords or switching category filters.
          </p>
          <button
            onClick={() => {
              setSelectedCategoryId('all');
              setSearchQuery('');
              setOnlyFeatured(false);
            }}
            className="px-4 py-2 rounded-xl bg-neutral-800 text-amber-400 text-xs font-semibold hover:bg-neutral-700"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          <AnimatePresence>
            {filteredPhotos.map((photo) => {
              const isFav = favorites.includes(photo.id);
              return (
                <motion.div
                  key={photo.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="break-inside-avoid group relative rounded-2xl overflow-hidden bg-neutral-900 border border-neutral-800/80 shadow-xl cursor-pointer"
                  onClick={() => onSelectPhoto(photo)}
                >
                  <img
                    src={photo.image}
                    alt={photo.title}
                    className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    loading="lazy"
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-5">
                    {/* Top Bar */}
                    <div className="flex items-center justify-between">
                      <span className="px-3 py-1 rounded-full bg-amber-500 text-black text-[10px] font-bold uppercase tracking-wider">
                        {photo.categoryName}
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleFavorite(photo.id);
                        }}
                        className={`p-2 rounded-full backdrop-blur-md transition-all ${
                          isFav
                            ? 'bg-rose-500 text-white'
                            : 'bg-black/60 text-neutral-300 hover:text-rose-400 hover:bg-black/90'
                        }`}
                        title={isFav ? 'Remove favorite' : 'Add favorite'}
                      >
                        <Heart className={`w-4 h-4 ${isFav ? 'fill-current' : ''}`} />
                      </button>
                    </div>

                    {/* Bottom Metadata */}
                    <div className="space-y-1.5">
                      <h3 className="text-base font-bold font-cinzel text-white group-hover:text-amber-300 transition-colors">
                        {photo.title}
                      </h3>
                      {photo.location && (
                        <p className="text-[11px] text-neutral-300 flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-amber-400" />
                          {photo.location}
                        </p>
                      )}
                      <div className="flex items-center gap-1.5 text-[11px] text-amber-400 font-semibold pt-1">
                        <Eye className="w-3.5 h-3.5" />
                        <span>View High-Res Lightbox</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
};
