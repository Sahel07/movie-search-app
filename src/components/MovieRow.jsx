import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import MovieCard from './movieCard';

const MovieRow = ({ title, movies, onFavorite, favorites, onDetails }) => {
  const rowRef = useRef(null);

  const scroll = (direction) => {
    if (rowRef.current) {
      const scrollAmount = direction === 'left' ? -800 : 800;
      rowRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  const isFavorite = (movie) => {
    return favorites.some((fav) => fav.imdbID === movie.imdbID);
  };

  if (!movies || movies.length === 0) return null;

  return (
    <div className="mb-8 group/row">
      <h2 className="text-2xl font-bold text-white mb-4 px-4 sm:px-12">{title}</h2>
      <div className="relative">
        <button
          onClick={() => scroll('left')}
          className="absolute left-0 top-0 bottom-0 z-10 bg-black/50 hover:bg-black/80 text-white p-2 opacity-0 group-hover/row:opacity-100 transition-opacity"
        >
          <ChevronLeft size={32} />
        </button>

        <div
          ref={rowRef}
          className="flex gap-2 sm:gap-4 overflow-x-auto scrollbar-hide px-4 sm:px-12 py-2"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {movies.map((movie, index) => (
            <MovieCard
              key={`${title}-${movie.imdbID}-${index}`} // ✅ Unique key fix
              movie={movie}
              onFavorite={onFavorite}
              isFavorite={isFavorite(movie)}
              onDetails={onDetails}
            />
          ))}
        </div>

        <button
          onClick={() => scroll('right')}
          className="absolute right-0 top-0 bottom-0 z-10 bg-black/50 hover:bg-black/80 text-white p-2 opacity-0 group-hover/row:opacity-100 transition-opacity"
        >
          <ChevronRight size={32} />
        </button>
      </div>
    </div>
  );
};

export default MovieRow;
