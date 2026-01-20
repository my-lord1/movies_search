const API_KEY = '2113f961';
const API_URL = 'https://www.omdbapi.com/';

const movieService = {
  searchMovies: async (searchTerm, type = '', page = 1) => {
    try {
      const typeParam = type ? `&type=${type}` : '';
      const response = await fetch(
        `${API_URL}?apikey=${API_KEY}&s=${searchTerm}${typeParam}&page=${page}`
      );
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error searching movies:', error);
      return { Response: 'False', Error: 'Network error occurred' };
    }
  },

  getMovieDetails: async (imdbID) => {
    try {
      const response = await fetch(
        `${API_URL}?apikey=${API_KEY}&i=${imdbID}`
      );
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error fetching movie details:', error);
      return { Response: 'False', Error: 'Network error occurred' };
    }
  },

  // Get recent/new movies by searching for recent years and popular terms
  getRecentMovies: async (type = '') => {
    try {
      const currentYear = new Date().getFullYear();
      const recentYears = [currentYear, currentYear - 1, currentYear - 2];
      
      // Popular search terms for recent movies
      const searchTerms = [
        'marvel', 'spider', 'batman', 'joker', 'dune', 
        'avatar', 'guardians', 'thor', 'black', 'fast'
      ];
      
      // Try multiple searches to get a good mix of recent content
      const randomTerm = searchTerms[Math.floor(Math.random() * searchTerms.length)];
      const randomYear = recentYears[Math.floor(Math.random() * recentYears.length)];
      
      const typeParam = type ? `&type=${type}` : '';
      
      // Search with year to get more recent results
      const response = await fetch(
        `${API_URL}?apikey=${API_KEY}&s=${randomTerm}&y=${randomYear}${typeParam}`
      );
      const data = await response.json();
      
      // If that fails, fallback to search without year
      if (data.Response === 'False') {
        return await movieService.searchMovies(randomTerm, type, 1);
      }
      
      return data;
    } catch (error) {
      console.error('Error fetching recent movies:', error);
      return { Response: 'False', Error: 'Network error occurred' };
    }
  }
};

export default movieService;