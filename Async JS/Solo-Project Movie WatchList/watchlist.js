const watchlistMovieContainer = document.getElementById("watchlist-movie-container")

document.addEventListener('DOMContentLoaded', () => {
    const watchlistMovies = JSON.parse(localStorage.getItem("watchlist") || '[]');
    console.log("Watchlist movies:", watchlistMovies);
    displayWatchlistMovies(watchlistMovies)
});


function displayWatchlistMovies(movies) {
    let moviesHtml = ""
    movies.forEach(movie => {
        const movieData = {
            id: movie.id,
            title: movie.title,
            year: movie.year,
            poster: movie.poster,
            rating: movie.rating,
            runtime: movie.runtime,
            genre: movie.genre,
            plot: movie.Plot
        };
        moviesHtml += `
            <div class="movie-card" data-movie-id="${movie.id}">
                <img src="${movie.poster}" alt="${movie.title}" onerror="this.onerror=null; this.src='https://via.placeholder.com/300x450?text=No+Poster';">
                <div class="movie-info-container">
                    <div class="movie-topInfo">
                        <h2>${movie.title} <span class="year">(${movie.year})</span></h2>
                        <p><span class="material-icons star-icon">star</span>${movie.rating || 'N/A'}</p>
                    </div>
                    <div class="movie-midInfo">
                        <span>${movie.runtime || 'N/A'}</span>
                        <span>${movie.genre || 'N/A'}</span>
                        <button class="watchlist-button" data-movie='${JSON.stringify(movieData).replace(/'/g, "'")}'>
                            <span class="material-icons remove-icon">remove</span>
                            Watchlist
                        </button>
                    </div>
                    <p>${movie.plot || 'No plot available.'}</p>
                </div>
            </div>
            <hr />
        `
    })
    watchlistMovieContainer.innerHTML = moviesHtml
}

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
        
        // Remove from watchlist
        watchlist.splice(movieIndex, 1);
        localStorage.setItem('watchlist', JSON.stringify(watchlist));
        
        displayWatchlistMovies(watchlist)
    } catch (error) {
        console.error('Error updating watchlist:', error);
        showNotification('Error updating watchlist', 'error');
    }
});