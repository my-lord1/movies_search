// ============================================
// src/pages/Favorites.jsx
// ============================================
import React, { useState, useEffect } from 'react';
import MovieCard from '../components/MovieCard';
import MovieModal from '../components/MovieModal';
import EmptyState from '../components/EmptyState';
import { localStorageUtil } from '../utils/localStorage';

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);
  const [selectedMovie, setSelectedMovie] = useState(null);

  useEffect(() => {
    loadFavorites();
  }, []);

  const loadFavorites = () => {
    const favs = localStorageUtil.getFavorites();
    setFavorites(favs);
  };

  const handleToggleFavorite = (movie) => {
    const updated = localStorageUtil.removeFavorite(movie.imdbID);
    setFavorites(updated);
  };

  const isFavorite = (imdbID) => {
    return favorites.some(fav => fav.imdbID === imdbID);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-[#CAD2C5] mb-6">My Favorites ❤️</h1>
      
      {favorites.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
          {favorites.map((movie) => (
            <MovieCard
              key={movie.imdbID}
              movie={movie}
              onClick={() => setSelectedMovie(movie)}
              isFavorite={true}
              onToggleFavorite={handleToggleFavorite}
            />
          ))}
        </div>
      ) : (
        <EmptyState type="favorites" />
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

export default Favorites;