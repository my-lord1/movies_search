// ============================================
// src/components/Header.jsx
// ============================================
import React, { useState } from 'react';
import { Search, Heart } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

const Header = ({ onSearch, onFilterChange, favoriteCount }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      onSearch(searchTerm);
      if (location.pathname !== '/') {
        navigate('/');
      }
    }
  };

  const handleFilterClick = (filter) => {
    setActiveFilter(filter);
    onFilterChange(filter);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#2F3E46] border-b border-[#354F52] shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div 
            className="text-2xl font-bold text-[#84A98C] cursor-pointer"
            onClick={() => navigate('/')}
          >
            🎬 Movies Search App
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
            <div className="flex bg-[#354F52] rounded-full p-1">
              <button
                onClick={() => handleFilterClick('')}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeFilter === '' 
                    ? 'bg-[#84A98C] text-[#2F3E46]' 
                    : 'text-[#CAD2C5] hover:text-[#84A98C]'
                }`}
              >
                All
              </button>
              <button
                onClick={() => handleFilterClick('movie')}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeFilter === 'movie' 
                    ? 'bg-[#84A98C] text-[#2F3E46]' 
                    : 'text-[#CAD2C5] hover:text-[#84A98C]'
                }`}
              >
                Movies
              </button>
              <button
                onClick={() => handleFilterClick('series')}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeFilter === 'series' 
                    ? 'bg-[#84A98C] text-[#2F3E46]' 
                    : 'text-[#CAD2C5] hover:text-[#84A98C]'
                }`}
              >
                Series
              </button>
            </div>

            <form onSubmit={handleSearch} className="relative w-full sm:w-80">
              <input
                type="text"
                placeholder="Search movies or series..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-[#354F52] text-[#CAD2C5] placeholder-gray-500 rounded-full px-4 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-[#84A98C]"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 text-[#84A98C] hover:text-[#CAD2C5] transition-colors"
              >
                <Search size={20} />
              </button>
            </form>
          </div>

          <button
            onClick={() => navigate('/favorites')}
            className="flex items-center gap-2 bg-[#354F52] hover:bg-[#84A98C] text-[#CAD2C5] hover:text-[#2F3E46] px-4 py-2 rounded-full transition-all font-medium"
          >
            <Heart size={20} className="fill-current" />
            Favorites
            {favoriteCount > 0 && (
              <span className="bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                {favoriteCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;


