const FAVORITES_KEY = 'movieFavorites';

export const localStorageUtil = {
  getFavorites: () => {
    try {
      const favorites = localStorage.getItem(FAVORITES_KEY);
      return favorites ? JSON.parse(favorites) : [];
    } catch (error) {
      console.error('Error reading favorites:', error);
      return [];
    }
  },

  saveFavorites: (favorites) => {
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
    } catch (error) {
      console.error('Error saving favorites:', error);
    }
  },

  addFavorite: (movie) => {
    const favorites = localStorageUtil.getFavorites();
    const isAlreadyFavorite = favorites.some(fav => fav.imdbID === movie.imdbID);
    
    if (!isAlreadyFavorite) {
      const updatedFavorites = [...favorites, movie];
      localStorageUtil.saveFavorites(updatedFavorites);
      return updatedFavorites;
    }
    return favorites;
  },

  removeFavorite: (imdbID) => {
    const favorites = localStorageUtil.getFavorites();
    const updatedFavorites = favorites.filter(fav => fav.imdbID !== imdbID);
    localStorageUtil.saveFavorites(updatedFavorites);
    return updatedFavorites;
  },

  isFavorite: (imdbID) => {
    const favorites = localStorageUtil.getFavorites();
    return favorites.some(fav => fav.imdbID === imdbID);
  }
};