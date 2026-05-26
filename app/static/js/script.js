const API_BASE_URL = 'http://localhost:8000';

// DOM Elements
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const movieResults = document.getElementById('movieResults');
const loadingSpinner = document.getElementById('loadingSpinner');
const errorMessage = document.getElementById('errorMessage');
const movieListBtn = document.getElementById('movieListBtn');
const toast = document.getElementById('toast');

// Event Listeners
searchBtn.addEventListener('click', handleSearch);
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleSearch();
    }
});

movieListBtn.addEventListener('click', (e) => {
    e.preventDefault();
    window.location.href = '/movielist';
});

//Search Handler
async function handleSearch() {
    const searchTerm = searchInput.value.trim();
    
    if (!searchTerm) {
        showError('Please enter a movie title to search');
        return;
    }

    try {
        showLoading(true);
        hideError();
        clearResults();

        const response = await fetch(`${API_BASE_URL}/api/search?q=${encodeURIComponent(searchTerm)}`);
        
        if (!response.ok) {
            throw new Error('Failed to fetch movies');
        }

        const data = await response.json();
        
        if (!data.success || !data.movies || data.movies.length === 0) {
            showError('No movies found. Try searching different movie.');
            return;
        }

        displayMovies(data.movies);

    } catch (error) {
        console.error('Search error:', error);
        showError('Failed to search movies. Please make sure the API server is running.');
    } finally {
        showLoading(false);
    }
}

//Display Movies
function displayMovies(movies) {
    clearResults();
    
    movies.forEach((movie, index) => {
        const movieCard = createMovieCard(movie);
        movieCard.style.animationDelay = `${index * 0.1}s`;
        movieResults.appendChild(movieCard);
    });
}

//Create Movie Card
function createMovieCard(movie){
    const card = document.createElement('div');
    card.className = 'movie-card';
    
    const NO_POSTER_IMAGE = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjQ1MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICA8cmVjdCB3aWR0aD0iMzAwIiBoZWlnaHQ9IjQ1MCIgZmlsbD0iIzFlMjkzYiIvPgogIDx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBmb250LWZhbWlseT0iQXJpYWwiIGZvbnQtc2l6ZT0iMjAiIGZpbGw9IiNjYmQ1ZTEiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5ObyBQb3N0ZXI8L3RleHQ+Cjwvc3ZnPg==';

    const posterUrl = movie.Poster && movie.Poster !== 'N/A' 
    ? movie.Poster 
    : NO_POSTER_IMAGE;
    
    card.innerHTML = `
        <img 
            src="${posterUrl}" 
            alt="${movie.Title}" 
            class="movie-poster"
            onerror="this.src='https://via.placeholder.com/300x450/1e293b/cbd5e1?text=No+Poster'"
        >
        <div class="movie-info">
            <div class="movie-header">
                <div>
                    <h3 class="movie-title">${movie.Title}</h3>
                    <p class="movie-year">${movie.Year || 'N/A'}</p>
                </div>
            </div>
            <button 
                class="btn btn-view-details" 
                onclick="viewMovieDetails('${movie.imdbID}')"
            >
                View Details
            </button>
        </div>
    `;
    
    return card;
}

async function viewMovieDetails(imdbId) {
    try {
        showLoading(true);
        hideError();
        
        //Call API to get full movie details
        const response = await fetch(`${API_BASE_URL}/api/movie/${imdbId}`);
        
        if (!response.ok) {
            throw new Error('Failed to fetch movie details');
        }

        const data = await response.json();
        
        if (!data.success) {
            showError(data.error || 'Failed to load movie details');
            return;
        }

        //Display detailed movie card
        displayDetailedMovie(data);

    } catch (error) {
        console.error('Error fetching movie details:', error);
        showError('Failed to load movie details. Please try again.');
    } finally {
        showLoading(false);
    }
}

//Display Detailed Movie Card
function displayDetailedMovie(movie) {
    clearResults();
    
    const card = document.createElement('div');
    card.className = 'movie-card-detailed';
    
    const posterUrl = movie.poster && movie.poster !== 'N/A' 
        ? movie.poster 
        : 'https://via.placeholder.com/300x450/1e293b/cbd5e1?text=No+Poster';
    
    const genres = movie.genre && movie.genre !== 'N/A' 
        ? movie.genre.split(',').map(g => g.trim()) 
        : [];
    
    card.innerHTML = `
        <div class="movie-detail-container">
            <div class="movie-poster-section">
                <img 
                    src="${posterUrl}" 
                    alt="${movie.name}" 
                    class="movie-poster-large"
                    onerror="this.src='https://via.placeholder.com/300x450/1e293b/cbd5e1?text=No+Poster'"
                >
            </div>
            
            <div class="movie-details-section">
                <h2 class="movie-title-large">${movie.name}</h2>
                
                <div class="movie-meta">
                    <span class="meta-item">
                        <strong>Year:</strong> ${movie.year || 'N/A'}
                    </span>
                    <span class="meta-item">
                        <strong>Runtime:</strong> ${movie.runtime || 'N/A'}
                    </span>
                    <span class="meta-item">
                        <strong>Country:</strong> ${movie.country || 'N/A'}
                    </span>
                </div>
                
                ${movie.imdb_rating && movie.imdb_rating !== 'N/A' ? `
                    <div class="movie-rating-large">
                        <span class="rating-star">⭐</span>
                        <span class="rating-value">${movie.imdb_rating}/10</span>
                        <span class="rating-label">IMDb Rating</span>
                    </div>
                ` : ''}
                
                ${genres.length > 0 ? `
                    <div class="movie-genres">
                        <strong>Genre:</strong>
                        ${genres.map(genre => `<span class="genre-tag">${genre}</span>`).join('')}
                    </div>
                ` : ''}
                
                ${movie.director && movie.director !== 'N/A' ? `
                    <div class="movie-info-row">
                        <strong>Director:</strong> ${movie.director}
                    </div>
                ` : ''}
                
                ${movie.actors && movie.actors !== 'N/A' ? `
                    <div class="movie-info-row">
                        <strong>Actors:</strong> ${movie.actors}
                    </div>
                ` : ''}
                
                ${movie.plot && movie.plot !== 'N/A' ? `
                    <div class="movie-plot">
                        <strong>Plot:</strong>
                        <p>${movie.plot}</p>
                    </div>
                ` : ''}
                
                <div class="movie-actions">
                    <button 
                        class="btn btn-primary" 
                        onclick="addToWatchlist('${movie.imdb_id}', '${escapeQuotes(movie.name)}')"
                        id="watchlist-btn-${movie.imdb_id}"
                    >
                        + Add to Watchlist
                    </button>
                    <button class="btn btn-secondary" onclick="goBackToSearch()">
                        ← Back to Search
                    </button>
                </div>
            </div>
        </div>
    `;
    
    movieResults.appendChild(card);
}

//Go Back to Search Results
function goBackToSearch() {
    // Re-trigger the last search
    if (searchInput.value.trim()) {
        handleSearch();
    } else {
        clearResults();
    }
}

// Add to Watchlist
async function addToWatchlist(imdbId, movieTitle) {
    try {
        //Changed endpoint to /api/watchlist with query parameter
        const response = await fetch(`${API_BASE_URL}/api/watchlist?imdb_id=${imdbId}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            }
        });

        if (response.status === 400) {
            const error = await response.json();
            if (error.detail === 'Movie already in watchlist') {
                showToast('Movie is already in your watchlist!', 'info');
                return;
            }
        }

        if (!response.ok) {
            throw new Error('Failed to add to watchlist');
        }

        const data = await response.json();
        showToast(`"${movieTitle}" added to your watchlist!`, 'success');
        
        //Disable the button
        const button = document.getElementById(`watchlist-btn-${imdbId}`);
        if (button) {
            button.disabled = true;
            button.textContent = '✓ Added to Watchlist';
            button.style.opacity = '0.6';
            button.style.cursor = 'not-allowed';
        }

    } catch (error) {
        console.error('Add to watchlist error:', error);
        showToast('Failed to add to watchlist. Please try again.', 'error');
    }
}

//Show Loading
function showLoading(show) {
    if (show) {
        loadingSpinner.classList.remove('hidden');
    } else {
        loadingSpinner.classList.add('hidden');
    }
}

//Show Error
function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.remove('hidden');
}

//Hide Error
function hideError() {
    errorMessage.classList.add('hidden');
}

//Clear Results
function clearResults() {
    movieResults.innerHTML = '';
}

//Show Toast Notification
function showToast(message, type = 'success') {
    toast.textContent = message;
    toast.className = `toast ${type}`;
    toast.classList.remove('hidden');
    
    setTimeout(() => {
        toast.classList.add('hidden');
    }, 3000);
}

//Utility function to escape quotes
function escapeQuotes(str) {
    return str.replace(/'/g, "\\'").replace(/"/g, '&quot;');
}

//Auto-focus search input on page load
window.addEventListener('load', () => {
    searchInput.focus();
});