import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import Favorites from './pages/Favorites';
import { localStorageUtil } from './utils/localStorage';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('');
  const [favoriteCount, setFavoriteCount] = useState(0);

  useEffect(() => {
    updateFavoriteCount();
  }, []);

  const updateFavoriteCount = () => {
    const favorites = localStorageUtil.getFavorites();
    setFavoriteCount(favorites.length);
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  const handleFilterChange = (type) => {
    setFilterType(type);
  };

  // Update favorite count periodically
  useEffect(() => {
    const interval = setInterval(updateFavoriteCount, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <Router>
      <div className="min-h-screen bg-[#2F3E46]">
        <Header 
          onSearch={handleSearch}
          onFilterChange={handleFilterChange}
          favoriteCount={favoriteCount}
        />
        <Routes>
          <Route 
            path="/" 
            element={<Home searchTerm={searchTerm} filterType={filterType} />} 
          />
          <Route 
            path="/favorites" 
            element={<Favorites />} 
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;