import React from 'react';
import { Heart, Info } from 'lucide-react';

const MovieCard = ({ movie, onFavorite, isFavorite, onDetails }) => {
  return (
    <div className="group relative flex-shrink-0 w-[200px] sm:w-[240px] cursor-pointer transition-all duration-300 hover:scale-110 hover:z-10">
      <div className="relative overflow-hidden rounded-md shadow-lg">
        <img
          src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/240x360?text=No+Poster'}
          alt={movie.Title}
          className="w-full h-[300px] sm:h-[360px] object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <h3 className="font-bold text-white text-sm mb-2 line-clamp-2">{movie.Title}</h3>
            <div className="flex items-center gap-2 text-xs text-gray-300 mb-3">
              <span>{movie.Year}</span>
              <span>•</span>
              <span className="capitalize">{movie.Type || 'Movie'}</span>
            </div>

            <div className="flex gap-2">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDetails(movie.imdbID);
                }}
                className="flex-1 bg-white text-black py-2 px-3 rounded-md hover:bg-white/90 transition-colors flex items-center justify-center gap-1 text-sm font-semibold"
              >
                <Info size={16} />
                Details
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onFavorite(movie);
                }}
                className={`p-2 rounded-md transition-colors ${
                  isFavorite ? 'bg-red-600 text-white' : 'bg-white/20 text-white hover:bg-white/30'
                }`}
              >
                <Heart size={18} className={isFavorite ? 'fill-current' : ''} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;
