// ============================================
// src/pages/Home.jsx
// ============================================
import React, { useState, useEffect } from 'react';
import MovieCard from '../components/MovieCard';
import MovieModal from '../components/MovieModal';
import LoadingCards from '../components/LoadingCards';
import EmptyState from '../components/EmptyState';
import movieService from '../services/movieService';
import { localStorageUtil } from '../utils/localStorage';

const Home = ({ searchTerm, filterType }) => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [hasSearched, setHasSearched] = useState(false);

  useEffect(() => {
    setFavorites(localStorageUtil.getFavorites());
  }, []);

  useEffect(() => {
    loadMovies();
  }, [searchTerm, filterType]);

  const loadMovies = async (pageNum = 1, append = false) => {
    setLoading(true);
    let data;

    if (searchTerm) {
      setHasSearched(true);
      data = await movieService.searchMovies(searchTerm, filterType, pageNum);
    } else {
      data = await movieService.getRecentMovies(filterType);
    }

    if (data.Response === 'True') {
      if (append) {
        setMovies(prev => [...prev, ...data.Search]);
      } else {
        setMovies(data.Search);
      }
      setTotalResults(parseInt(data.totalResults) || 0);
      setPage(pageNum);
    } else {
      if (!append) {
        setMovies([]);
        setTotalResults(0);
      }
    }
    setLoading(false);
  };

  const handleLoadMore = () => {
    const nextPage = page + 1;
    loadMovies(nextPage, true);
  };

  const handleToggleFavorite = (movie) => {
    const isFav = localStorageUtil.isFavorite(movie.imdbID);
    if (isFav) {
      const updated = localStorageUtil.removeFavorite(movie.imdbID);
      setFavorites(updated);
    } else {
      const updated = localStorageUtil.addFavorite(movie);
      setFavorites(updated);
    }
  };

  const isFavorite = (imdbID) => {
    return favorites.some(fav => fav.imdbID === imdbID);
  };

  const canLoadMore = movies.length < totalResults;

  return (
    <div className="container mx-auto px-4 py-8">
      {loading && movies.length === 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          <LoadingCards count={30} />
        </div>
      ) : movies.length > 0 ? (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
            {movies.map((movie) => (
              <MovieCard
                key={movie.imdbID}
                movie={movie}
                onClick={() => setSelectedMovie(movie)}
                isFavorite={isFavorite(movie.imdbID)}
                onToggleFavorite={handleToggleFavorite}
              />
            ))}
          </div>

          {canLoadMore && (
            <div className="flex justify-center mt-8">
              <button
                onClick={handleLoadMore}
                disabled={loading}
                className="bg-[#84A98C] hover:bg-[#52796F] text-[#2F3E46] font-bold py-3 px-8 rounded-full transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-[0_0_20px_rgba(132,169,140,0.6)]"
              >
                {loading ? 'Loading...' : 'Load More'}
              </button>
            </div>
          )}
        </>
      ) : (
        <EmptyState type="search" />
      )}

      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
          isFavorite={isFavorite(selectedMovie.imdbID)}
          onToggleFavorite={handleToggleFavorite}
        />
      )}
    </div>
  );
};

export default Home;