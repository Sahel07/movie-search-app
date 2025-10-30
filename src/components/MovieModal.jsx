import React from 'react';
import { X, Calendar, Star, Clock } from 'lucide-react';

const MovieModal = ({ movie, onClose }) => {
  if (!movie) return null;

  return (
    <div
      className="fixed inset-0 bg-black/90 flex items-center justify-center p-4 z-50 animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="bg-gradient-to-b from-gray-900 to-black rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl animate-slideUp"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-black/80 backdrop-blur-sm rounded-full p-2 shadow-lg hover:bg-black transition-colors z-10"
          >
            <X size={24} className="text-white" />
          </button>

          <div className="relative h-[400px] overflow-hidden">
            <img
              src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/800x400?text=No+Poster'}
              alt={movie.Title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent"></div>

            <div className="absolute bottom-8 left-8 right-8">
              <h2 className="text-4xl font-bold text-white mb-4">{movie.Title}</h2>
              <div className="flex items-center gap-4 flex-wrap">
                {movie.imdbRating && movie.imdbRating !== 'N/A' && (
                  <div className="flex items-center gap-2 bg-yellow-500/20 backdrop-blur-sm px-3 py-1 rounded-full">
                    <Star size={18} className="text-yellow-500 fill-current" />
                    <span className="text-white font-semibold">{movie.imdbRating}</span>
                  </div>
                )}
                <div className="flex items-center gap-2 text-gray-300">
                  <Calendar size={16} />
                  <span>{movie.Year}</span>
                </div>
                {movie.Runtime && movie.Runtime !== 'N/A' && (
                  <div className="flex items-center gap-2 text-gray-300">
                    <Clock size={16} />
                    <span>{movie.Runtime}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-xl font-semibold text-white mb-4">Overview</h3>
                <p className="text-gray-300 leading-relaxed mb-4">
                  {movie.Plot || 'No plot available'}
                </p>
              </div>

              <div className="space-y-3">
                <h3 className="text-xl font-semibold text-white mb-4">Details</h3>
                {movie.Genre && movie.Genre !== 'N/A' && (
                  <div>
                    <span className="text-gray-400">Genre: </span>
                    <span className="text-white">{movie.Genre}</span>
                  </div>
                )}
                {movie.Director && movie.Director !== 'N/A' && (
                  <div>
                    <span className="text-gray-400">Director: </span>
                    <span className="text-white">{movie.Director}</span>
                  </div>
                )}
                {movie.Actors && movie.Actors !== 'N/A' && (
                  <div>
                    <span className="text-gray-400">Cast: </span>
                    <span className="text-white">{movie.Actors}</span>
                  </div>
                )}
                {movie.Awards && movie.Awards !== 'N/A' && (
                  <div>
                    <span className="text-gray-400">Awards: </span>
                    <span className="text-white">{movie.Awards}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieModal;
