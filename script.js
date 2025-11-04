// Sample movie data
const movieData = {
    trending: [
        { id: 1, title: "Space Adventure", genre: "Sci-Fi", year: 2023, rating: 8.5, image: "https://picsum.photos/seed/movie1/300/450.jpg" },
        { id: 2, title: "Mystery Island", genre: "Thriller", year: 2023, rating: 7.8, image: "https://picsum.photos/seed/movie2/300/450.jpg" },
        { id: 3, title: "Comedy Central", genre: "Comedy", year: 2023, rating: 8.0, image: "https://picsum.photos/seed/movie3/300/450.jpg" },
        { id: 4, title: "Action Hero", genre: "Action", year: 2023, rating: 7.5, image: "https://picsum.photos/seed/movie4/300/450.jpg" },
        { id: 5, title: "Love Story", genre: "Romance", year: 2023, rating: 8.2, image: "https://picsum.photos/seed/movie5/300/450.jpg" }
    ],
    action: [
        { id: 6, title: "Fast Chase", genre: "Action", year: 2023, rating: 7.9, image: "https://picsum.photos/seed/action1/300/450.jpg" },
        { id: 7, title: "Urban Warrior", genre: "Action", year: 2023, rating: 8.1, image: "https://picsum.photos/seed/action2/300/450.jpg" },
        { id: 8, title: "Mission Impossible", genre: "Action", year: 2023, rating: 8.7, image: "https://picsum.photos/seed/action3/300/450.jpg" }
    ],
    comedy: [
        { id: 9, title: "Laugh Out Loud", genre: "Comedy", year: 2023, rating: 7.6, image: "https://picsum.photos/seed/comedy1/300/450.jpg" },
        { id: 10, title: "Funny Business", genre: "Comedy", year: 2023, rating: 8.3, image: "https://picsum.photos/seed/comedy2/300/450.jpg" },
        { id: 11, title: "Stand Up", genre: "Comedy", year: 2023, rating: 7.4, image: "https://picsum.photos/seed/comedy3/300/450.jpg" }
    ]
};

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    // Load movies
    loadMovies('trendingMovies', movieData.trending);
    loadMovies('actionMovies', movieData.action);
    loadMovies('comedyMovies', movieData.comedy);

    // Set hero content
    const heroMovie = movieData.trending[0];
    document.getElementById('heroTitle').textContent = heroMovie.title;
    document.getElementById('heroDescription').textContent = `A ${heroMovie.genre.toLowerCase()} adventure that will keep you on the edge of your seat. Rated ${heroMovie.rating}/10`;

    // Setup navbar scroll effect
    setupNavbarScroll();

    // Setup search functionality
    setupSearch();

    // Setup hero buttons
    setupHeroButtons(heroMovie);
});

function loadMovies(containerId, movies) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';

    movies.forEach(movie => {
        const movieCard = createMovieCard(movie);
        container.appendChild(movieCard);
    });
}

function createMovieCard(movie) {
    const card = document.createElement('div');
    card.className = 'movie-card';
    card.innerHTML = `
        <img src="${movie.image}" alt="${movie.title}">
        <div class="movie-info">
            <h3>${movie.title}</h3>
            <p>${movie.year} • ${movie.genre} • ⭐ ${movie.rating}</p>
        </div>
    `;
    
    card.addEventListener('click', () => openPlayer(movie));
    return card;
}

function openPlayer(movie) {
    // Store movie data in localStorage
    localStorage.setItem('currentMovie', JSON.stringify(movie));
    // Open player page
    window.open('player.html', '_blank');
}

function setupNavbarScroll() {
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

function setupSearch() {
    const searchInput = document.getElementById('searchInput');
    searchInput.addEventListener('input', function(e) {
        const searchTerm = e.target.value.toLowerCase();
        if (searchTerm.length > 2) {
            // Search through all movies
            const allMovies = [...movieData.trending, ...movieData.action, ...movieData.comedy];
            const filtered = allMovies.filter(movie => 
                movie.title.toLowerCase().includes(searchTerm) ||
                movie.genre.toLowerCase().includes(searchTerm)
            );
            
            // Update display with search results
            if (filtered.length > 0) {
                loadMovies('trendingMovies', filtered.slice(0, 5));
                document.querySelector('#trendingMovies').parentElement.querySelector('h2').textContent = 'Search Results';
            }
        } else {
            // Reset to original content
            loadMovies('trendingMovies', movieData.trending);
            document.querySelector('#trendingMovies').parentElement.querySelector('h2').textContent = 'Trending Now';
        }
    });
}

function setupHeroButtons(heroMovie) {
    document.getElementById('playBtn').addEventListener('click', () => {
        openPlayer(heroMovie);
    });

    document.getElementById('infoBtn').addEventListener('click', () => {
        alert(`${heroMovie.title}
Genre: ${heroMovie.genre}
Year: ${heroMovie.year}
Rating: ${heroMovie.rating}/10`);
    });
}