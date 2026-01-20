
// ============================================
// src/components/MovieCard.jsx
// ============================================
import React, { useState } from 'react';
import { Film, Heart } from 'lucide-react';

const MovieCard = ({ movie, onClick, isFavorite, onToggleFavorite }) => {
  const [isAnimating, setIsAnimating] = useState(false);

  const handleHeartClick = (e) => {
    e.stopPropagation();
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 300);
    onToggleFavorite(movie);
  };

  return (
    <div 
      onClick={onClick}
      className="bg-[#354F52] rounded-lg overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-[0_0_25px_rgba(132,169,140,1)] group"
    >
      <div className="relative aspect-[2/3]">
        {movie.Poster !== 'N/A' ? (
          <img 
            src={movie.Poster} 
            alt={movie.Title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-[#2F3E46] flex flex-col items-center justify-center">
            <Film size={48} className="text-[#CAD2C5] opacity-50" />
            <p className="text-[#CAD2C5] text-sm mt-2 opacity-50">No Poster Available</p>
          </div>
        )}
        <div className="absolute top-2 right-2">
          <button
            onClick={handleHeartClick}
            className={`p-2 bg-black bg-opacity-50 rounded-full transition-transform hover:scale-110 ${
              isAnimating ? 'scale-125' : 'scale-100'
            }`}
          >
            <Heart
              size={20}
              className={isFavorite ? 'fill-red-500 text-red-500' : 'text-white'}
            />
          </button>
        </div>
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-3">
          <span className="text-xs bg-[#84A98C] text-[#2F3E46] px-2 py-1 rounded font-medium uppercase">
            {movie.Type}
          </span>
        </div>
      </div>
      <div className="p-3">
        <h3 className="text-[#CAD2C5] font-bold text-sm truncate">{movie.Title}</h3>
        <p className="text-[#84A98C] text-xs mt-1">{movie.Year}</p>
      </div>
    </div>
  );
};

export default MovieCard;


