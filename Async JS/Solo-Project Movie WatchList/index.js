const apikey = "24d866f9";

const searchButton = document.getElementById("search-button")
const searchInput = document.getElementById("search-input")
const watchlistButton = document.getElementById("watchlist-button")
const watchListGoTo = document.getElementById("watchlist-go-to")

watchListGoTo.addEventListener("click", () => {
    const watchlistMovies = JSON.parse(localStorage.getItem("watchlist"))
    console.log(watchlistMovies)
})


searchButton.addEventListener("click", () => {
    fetch(`https://www.omdbapi.com/?apikey=${apikey}&s=${searchInput.value}`)
        .then(response => response.json())
        .then(data => {
            const movieTitles = data.Search.map(movie => movie.Title)
            sendRequests(movieTitles)
        })
})


const movieContainer = document.getElementById("movie-container")

// Array of popular movie titles to search for
const popularMovies = [
    'The Shawshank Redemption',
    'The Godfather',
    'The Dark Knight',
    'Pulp Fiction',
    'Forrest Gump',
    'Inception',
    'The Matrix',
    'Parasite',
    'Interstellar',
    'The Avengers'
];

// Function to fetch a single movie by title
async function fetchMovieByTitle(title) {
    try {
        const response = await fetch(`https://www.omdbapi.com/?apikey=${apikey}&t=${encodeURIComponent(title)}`);
        const data = await response.json();
        if (data.Response === 'True') {
            return data;
        }
        return null;
    } catch (error) {
        console.error(`Error fetching movie: ${title}`, error);
        return null;
    }
}

async function sendRequests(movieTitles) {
    const moviePromises = movieTitles.map(movieTitle => fetchMovieByTitle(movieTitle));
    const movies = await Promise.all(moviePromises);
    
    // Filter out any failed fetches
    const validMovies = movies.filter(movie => movie !== null);
    
    displayMovies(validMovies);
}

// Fetch all popular movies when the page loads
document.addEventListener('DOMContentLoaded', async () => {
    console.log('Fetching popular movies...');
    
    sendRequests(popularMovies)
});


function displayMovies(movies) {  
    let moviesHtml = ""
    movies.forEach(movie => {
        // Create a movie object with all the data we want to store
        const movieData = {
            id: movie.imdbID,
            title: movie.Title,
            year: movie.Year,
            poster: movie.Poster,
            rating: movie.imdbRating,
            runtime: movie.Runtime,
            genre: movie.Genre,
            plot: movie.Plot
        };

        moviesHtml += `
            <div class="movie-card" data-movie-id="${movie.imdbID}">
                <img src="${movie.Poster}" alt="${movie.Title}" onerror="this.onerror=null; this.src='https://via.placeholder.com/300x450?text=No+Poster';">
                <div class="movie-info-container">
                    <div class="movie-topInfo">
                        <h2>${movie.Title} <span class="year">(${movie.Year})</span></h2>
                        <p><span class="material-icons star-icon">star</span>${movie.imdbRating || 'N/A'}</p>
                    </div>
                    <div class="movie-midInfo">
                        <span>${movie.Runtime || 'N/A'}</span>
                        <span>${movie.Genre || 'N/A'}</span>
                        <button class="watchlist-button" data-movie='${JSON.stringify(movieData).replace(/'/g, "'")}'>
                            <span class="material-icons add-icon">add</span>
                            Watchlist
                        </button>
                    </div>
                    <p>${movie.Plot || 'No plot available.'}</p>
                </div>
            </div>
            <hr />
        `
    })
    movieContainer.innerHTML = moviesHtml
}

// Handle watchlist button clicks
document.addEventListener('click', (e) => {
    const watchlistBtn = e.target.closest('.watchlist-button');
    if (!watchlistBtn) return;

    try {
        // Get movie data from data attribute
        const movie = JSON.parse(watchlistBtn.dataset.movie);
        
        // Get current watchlist from localStorage
        const watchlist = JSON.parse(localStorage.getItem('watchlist') || '[]');
        
        // Check if movie is already in watchlist
        const movieIndex = watchlist.findIndex(m => m.id === movie.id);
        
        if (movieIndex === -1) {
            // Add to watchlist
            watchlist.push(movie);
            localStorage.setItem('watchlist', JSON.stringify(watchlist));
            
            // Update button appearance
            watchlistBtn.innerHTML = '<span class="material-icons">check</span> Added';
            watchlistBtn.classList.add('added');
            
            // Show feedback
            showNotification('Added to watchlist!');
        } else {
            // Remove from watchlist
            watchlist.splice(movieIndex, 1);
            localStorage.setItem('watchlist', JSON.stringify(watchlist));
            
            // Update button appearance
            watchlistBtn.innerHTML = '<span class="material-icons">add</span> Watchlist';
            watchlistBtn.classList.remove('added');
            
            // Show feedback
            showNotification('Removed from watchlist');
        }
    } catch (error) {
        console.error('Error updating watchlist:', error);
        showNotification('Error updating watchlist', 'error');
    }
});

// Show notification to user
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.classList.add('fade-out');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}


