import React, { useState } from 'react';
import { Film, Heart } from 'lucide-react';

const MovieCard = ({ movie, onClick, isFavorite, onToggleFavorite }) => {
  const [isAnimating, setIsAnimating] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleHeartClick = (e) => {
    e.stopPropagation();
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 300);
    onToggleFavorite(movie);
  };

  const handleImageError = () => {
    setImageError(true);
  };

  return (
    <div 
      onClick={onClick}
      className="bg-[#354F52] rounded-xl overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-[0_0_25px_rgba(132,169,140,1)] group"
    >
      <div className="relative aspect-[2/3]">
        {movie.Poster && movie.Poster !== 'N/A' && !imageError ? (
          <img 
            src={movie.Poster} 
            alt={movie.Title}
            className="w-full h-full object-cover"
            onError={handleImageError}
          />
        ) : (
          <div className="w-full h-full bg-[#2F3E46] flex flex-col items-center justify-center p-4">
            <Film size={64} className="text-[#CAD2C5] opacity-50 mb-3" />
            <p className="text-[#CAD2C5] text-sm text-center opacity-50">No Poster Available</p>
          </div>
        )}
        <div className="absolute top-3 right-3">
          <button
            onClick={handleHeartClick}
            className={`p-2.5 bg-black bg-opacity-60 rounded-full transition-transform hover:scale-110 ${
              isAnimating ? 'scale-125' : 'scale-100'
            }`}
          >
            <Heart
              size={22}
              className={isFavorite ? 'fill-red-500 text-red-500' : 'text-white'}
            />
          </button>
        </div>
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/70 to-transparent p-4">
          <span className="text-xs bg-[#84A98C] text-[#2F3E46] px-3 py-1.5 rounded font-semibold uppercase tracking-wide">
            {movie.Type}
          </span>
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-[#CAD2C5] font-bold text-base line-clamp-2 mb-1">{movie.Title}</h3>
        <p className="text-[#84A98C] text-sm font-medium">{movie.Year}</p>
      </div>
    </div>
  );
};

export default MovieCard;