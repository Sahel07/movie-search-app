import React, { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import MovieRow from './components/MovieRow';
import MovieModal from './components/MovieModal';
import LoadingSpinner from './components/LoadingSpinner';
import { Film, Play, Heart } from 'lucide-react';

const API_KEY = 'ffb91f61';
const API_URL = `https://www.omdbapi.com/?apikey=${API_KEY}`;

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [popularMovies, setPopularMovies] = useState([]);
  const [actionMovies, setActionMovies] = useState([]);
  const [comedyMovies, setComedyMovies] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [heroMovie, setHeroMovie] = useState(null);
  const [error, setError] = useState('');

  // ✅ Load favorites safely and clean duplicates/invalids
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('movieFavorites'));
      if (Array.isArray(saved)) {
        const cleaned = saved.filter(
          (m, index, self) =>
            m?.imdbID &&
            m?.Title &&
            self.findIndex(x => x.imdbID === m.imdbID) === index
        );
        setFavorites(cleaned);
      } else {
        setFavorites([]);
      }
    } catch {
      setFavorites([]);
    }

    loadInitialMovies();
  }, []);

  // ✅ Update localStorage when favorites change
  useEffect(() => {
    localStorage.setItem('movieFavorites', JSON.stringify(favorites));
  }, [favorites]);

  // ✅ Load initial movie categories
  const loadInitialMovies = async () => {
    setLoading(true);
    try {
      const [popular, action, comedy] = await Promise.all([
        fetch(`${API_URL}&s=avengers`).then(res => res.json()),
        fetch(`${API_URL}&s=batman`).then(res => res.json()),
        fetch(`${API_URL}&s=comedy`).then(res => res.json()),
      ]);

      if (popular.Response === 'True') {
        setPopularMovies(popular.Search);
        setHeroMovie(popular.Search[0]);
      }
      if (action.Response === 'True') setActionMovies(action.Search);
      if (comedy.Response === 'True') setComedyMovies(comedy.Search);
    } catch (error) {
      console.error('Error loading movies:', error);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Search movies
  const searchMovies = async () => {
    if (!searchTerm.trim()) {
      setError('Please enter a movie name to search!');
      setTimeout(() => setError(''), 3000);
      return;
    }

    setLoading(true);
    setError('');
    try {
      const res = await fetch(`${API_URL}&s=${searchTerm}`);
      const data = await res.json();

      if (data.Response === 'True') {
        setSearchResults(data.Search);
      } else {
        setSearchResults([]);
        setError(`No movies found for "${searchTerm}"`);
      }
    } catch {
      setError('Failed to fetch movies. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  // ✅ Fetch movie details for modal or hero
  const fetchMovieDetails = async (imdbID, isHero = false) => {
    setLoading(true);
    try {
      const res = await fetch(`${API_URL}&i=${imdbID}&plot=full`);
      const data = await res.json();
      if (data.Response === 'True') {
        isHero ? setHeroMovie(data) : setSelectedMovie(data);
      }
    } catch (error) {
      console.error('Error fetching movie details:', error);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Toggle favorite movies
  const toggleFavorite = (movie) => {
    if (!movie || !movie.imdbID || !movie.Title) return;

    setFavorites(prev => {
      const exists = prev.some(f => f.imdbID === movie.imdbID);
      if (exists) {
        return prev.filter(f => f.imdbID !== movie.imdbID);
      } else {
        const newFav = {
          imdbID: movie.imdbID,
          Title: movie.Title,
          Year: movie.Year,
          Poster: movie.Poster,
          Type: movie.Type || 'movie'
        };
        return [...prev, newFav];
      }
    });
  };

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <div className="fixed top-0 left-0 right-0 z-20 bg-gradient-to-b from-black via-black/80 to-transparent">
        <div className="container mx-auto px-4 sm:px-12 py-6 flex flex-wrap items-center justify-between">
          <div className="flex items-center gap-3">
            <Film size={32} className="text-red-600" />
            <h1 className="text-2xl sm:text-3xl font-bold text-red-600">MOVIEFLIX</h1>
          </div>
          <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} onSearch={searchMovies} />
        </div>
      </div>

      {/* Hero Section */}
      {heroMovie && !searchResults.length && (
        <div className="relative h-[85vh] overflow-hidden">
          <div className="absolute inset-0">
            <img
              src={heroMovie.Poster !== 'N/A'
                ? heroMovie.Poster
                : 'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=1920'}
              alt={heroMovie.Title}
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent"></div>
          </div>

          <div className="relative z-10 h-full flex items-center">
            <div className="container mx-auto px-4 sm:px-12 pt-24">
              <div className="max-w-2xl">
                <h2 className="text-5xl sm:text-7xl font-bold mb-4 drop-shadow-2xl">
                  {heroMovie.Title}
                </h2>

                <p className="text-lg sm:text-xl text-gray-200 mb-8 leading-relaxed line-clamp-3">
                  {heroMovie.Year || 'A thrilling movie experience!'}
                </p>

                <div className="flex gap-4 flex-wrap">
                  <button
                    onClick={() => fetchMovieDetails(heroMovie.imdbID, true)}
                    className="bg-white text-black px-8 py-3 rounded-md font-bold text-lg hover:bg-white/90 transition-all flex items-center gap-2 shadow-lg hover:scale-105"
                  >
                    <Play size={24} fill="currentColor" />
                    More Info
                  </button>

                  <button
                    onClick={() => toggleFavorite(heroMovie)}
                    className="bg-gray-700/80 backdrop-blur-sm text-white px-8 py-3 rounded-md font-bold text-lg hover:bg-gray-700 transition-all flex items-center gap-2"
                  >
                    <Heart
                      size={24}
                      className={
                        favorites.some(f => f.imdbID === heroMovie.imdbID)
                          ? 'fill-current text-red-600'
                          : ''
                      }
                    />
                    {favorites.some(f => f.imdbID === heroMovie.imdbID)
                      ? 'Remove'
                      : 'My List'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Movie Rows */}
      <div className={heroMovie && !searchResults.length ? 'relative -mt-32 z-10' : 'pt-24'}>
        {error && (
          <div className="container mx-auto px-4 sm:px-12 mb-6">
            <div className="bg-red-900/50 backdrop-blur-sm border border-red-600 text-white px-6 py-4 rounded-md">
              {error}
            </div>
          </div>
        )}

        {loading && <LoadingSpinner />}

        {!loading && (
          <div className="space-y-8 pb-12">
            {searchResults.length > 0 && (
              <MovieRow
                title={`Search Results for "${searchTerm}"`}
                movies={searchResults}
                onFavorite={toggleFavorite}
                favorites={favorites}
                onDetails={fetchMovieDetails}
              />
            )}

            {!searchResults.length && (
              <>
                {favorites.length > 0 && (
                  <MovieRow
                    title="My Favorites"
                    movies={favorites}
                    onFavorite={toggleFavorite}
                    favorites={favorites}
                    onDetails={fetchMovieDetails}
                  />
                )}

                <MovieRow
                  title="Trending Now"
                  movies={popularMovies}
                  onFavorite={toggleFavorite}
                  favorites={favorites}
                  onDetails={fetchMovieDetails}
                />

                <MovieRow
                  title="Action & Adventure"
                  movies={actionMovies}
                  onFavorite={toggleFavorite}
                  favorites={favorites}
                  onDetails={fetchMovieDetails}
                />

                <MovieRow
                  title="Comedy"
                  movies={comedyMovies}
                  onFavorite={toggleFavorite}
                  favorites={favorites}
                  onDetails={fetchMovieDetails}
                />
              </>
            )}
          </div>
        )}
      </div>

      {selectedMovie && (
        <MovieModal movie={selectedMovie} onClose={() => setSelectedMovie(null)} />
      )}
    </div>
  );
}

export default App;
