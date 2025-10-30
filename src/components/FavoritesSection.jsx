import React from 'react';
import MovieCard from './movieCard.jsx';

const FavoritesSection = ({ favorites = [], onFavorite, onDetails }) => {
  // ✅ Clean start — ensure no invalid data sneaks in
  const validFavorites = favorites.filter(
    (movie) => movie && movie.imdbID && movie.Title
  );

  return (
    <div className="mb-12 animate-fade-in-up duration-500">
      {/* Section Title */}
      <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-red-400 to-yellow-300 drop-shadow-md text-center">
        ❤️ My Favorites ({validFavorites.length})
      </h2>

      {/* If No Favorites */}
      {validFavorites.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-gray-400">
          <p className="text-lg sm:text-xl font-medium mb-3">
            No favorite movies added yet 🎞️
          </p>
          <p className="text-sm sm:text-base text-gray-500">
            Search and add movies to your favorites to see them here!
          </p>
        </div>
      ) : (
        // Favorites Grid
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 px-4 sm:px-0">
          {validFavorites.map((movie) => (
            <MovieCard
              key={movie.imdbID}
              movie={movie}
              onFavorite={onFavorite}
              isFavorite={true}
              onDetails={onDetails}
            />
          ))}
        </div>
      )}

      {/* Divider */}
      <div className="border-t border-gray-700/40 mt-12 w-full mx-auto" />
    </div>
  );
};

export default FavoritesSection;
