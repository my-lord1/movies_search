import React, { useState, useEffect } from 'react';
import { X, Heart, Star, Clock, Calendar, Film } from 'lucide-react';
import movieService from '../services/movieService';

const MovieModal = ({ movie, onClose, isFavorite, onToggleFavorite }) => {
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    const fetchDetails = async () => {
      setLoading(true);
      const data = await movieService.getMovieDetails(movie.imdbID);
      setDetails(data);
      setLoading(false);
    };
    fetchDetails();
  }, [movie.imdbID]);

  const handleHeartClick = () => {
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 300);
    onToggleFavorite(movie);
  };

  const handleImageError = () => {
    setImageError(true);
  };

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div 
        className="bg-[#2F3E46] rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto relative shadow-[0_0_50px_rgba(132,169,140,0.5)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-black bg-opacity-50 p-2 rounded-full hover:bg-opacity-75 transition-all"
        >
          <X size={24} className="text-white" />
        </button>

        <button
          onClick={handleHeartClick}
          className={`absolute top-4 right-16 z-10 bg-black bg-opacity-50 p-2 rounded-full hover:bg-opacity-75 transition-all ${
            isAnimating ? 'scale-125' : 'scale-100'
          }`}
        >
          <Heart
            size={24}
            className={isFavorite ? 'fill-red-500 text-red-500' : 'text-white'}
          />
        </button>

        {loading ? (
          <div className="p-8 text-center">
            <div className="animate-pulse space-y-4">
              <div className="h-96 bg-[#354F52] rounded-lg"></div>
              <div className="h-8 bg-[#354F52] rounded w-3/4 mx-auto"></div>
              <div className="h-4 bg-[#354F52] rounded w-1/2 mx-auto"></div>
            </div>
          </div>
        ) : details && details.Response !== 'False' ? (
          <div className="flex flex-col md:flex-row gap-6 p-6">
            <div className="md:w-1/3">
              {details.Poster && details.Poster !== 'N/A' && !imageError ? (
                <img 
                  src={details.Poster} 
                  alt={details.Title}
                  className="w-full rounded-lg shadow-lg"
                  onError={handleImageError}
                />
              ) : (
                <div className="w-full aspect-[2/3] bg-[#354F52] rounded-lg flex flex-col items-center justify-center p-6">
                  <Film size={80} className="text-[#CAD2C5] opacity-50 mb-3" />
                  <p className="text-[#CAD2C5] text-center opacity-50">No Poster Available</p>
                </div>
              )}
            </div>

            <div className="md:w-2/3 space-y-4">
              <div>
                <h2 className="text-3xl font-bold text-[#CAD2C5] mb-2">{details.Title}</h2>
                <div className="flex flex-wrap gap-3 text-sm">
                  <span className="flex items-center gap-1 text-[#84A98C]">
                    <Calendar size={16} />
                    {details.Year}
                  </span>
                  <span className="flex items-center gap-1 text-[#84A98C]">
                    <Clock size={16} />
                    {details.Runtime}
                  </span>
                  {details.imdbRating !== 'N/A' && (
                    <span className="flex items-center gap-1 text-[#84A98C]">
                      <Star size={16} className="fill-current" />
                      {details.imdbRating}/10
                    </span>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {details.Genre && details.Genre.split(', ').map((genre, idx) => (
                  <span 
                    key={idx}
                    className="bg-[#354F52] text-[#CAD2C5] px-3 py-1 rounded-full text-sm"
                  >
                    {genre}
                  </span>
                ))}
              </div>

              <div>
                <h3 className="text-lg font-bold text-[#84A98C] mb-2">Plot</h3>
                <p className="text-[#CAD2C5] leading-relaxed">{details.Plot}</p>
              </div>

              {details.Director && details.Director !== 'N/A' && (
                <div>
                  <h3 className="text-lg font-bold text-[#84A98C] mb-1">Director</h3>
                  <p className="text-[#CAD2C5]">{details.Director}</p>
                </div>
              )}

              {details.Actors && details.Actors !== 'N/A' && (
                <div>
                  <h3 className="text-lg font-bold text-[#84A98C] mb-1">Cast</h3>
                  <p className="text-[#CAD2C5]">{details.Actors}</p>
                </div>
              )}

              {details.Awards && details.Awards !== 'N/A' && (
                <div>
                  <h3 className="text-lg font-bold text-[#84A98C] mb-1">Awards</h3>
                  <p className="text-[#CAD2C5]">{details.Awards}</p>
                </div>
              )}

              <div className="flex flex-wrap gap-4 pt-4 border-t border-[#354F52]">
                {details.Rated && details.Rated !== 'N/A' && (
                  <div>
                    <p className="text-[#84A98C] text-sm">Rated</p>
                    <p className="text-[#CAD2C5] font-medium">{details.Rated}</p>
                  </div>
                )}
                {details.Language && details.Language !== 'N/A' && (
                  <div>
                    <p className="text-[#84A98C] text-sm">Language</p>
                    <p className="text-[#CAD2C5] font-medium">{details.Language}</p>
                  </div>
                )}
                {details.Country && details.Country !== 'N/A' && (
                  <div>
                    <p className="text-[#84A98C] text-sm">Country</p>
                    <p className="text-[#CAD2C5] font-medium">{details.Country}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="p-8 text-center">
            <p className="text-[#CAD2C5]">Failed to load movie details</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieModal;
