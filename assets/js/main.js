import { movies } from './api.js';
import { renderMovies, showDetails } from './ui.js';
import { getSavedMovies, saveMovie, removeMovie } from './storage.js';

const movieGrid = document.querySelector('#movieGrid'),
    recentGrid = document.querySelector('#recentGrid'),
    topGrid = document.querySelector('#topGrid');

const savedGrid = document.querySelector('#savedGrid');
const savedEmpty = document.querySelector('#savedEmpty');

const searchInput = document.querySelector('#searchInput'),
    clearSearch = document.querySelector('#clearSearch'),
    emptyState = document.querySelector('#emptyState');

const dialog = document.querySelector('#movieDialog'),
    dialogContent = document.querySelector('#dialogContent');

let activeFilter = 'all', searchTerm = '';

const getFilteredMovies = () => {
    return movies.filter(m => {
        const matchesSearch = m.title.toLowerCase().includes(searchTerm);

        const matchesFilter =
            activeFilter === 'all' ||
            activeFilter === 'popular' ||
            (activeFilter === 'top'
                ? m.rating >= 8.2
                : m.category === activeFilter);

        return matchesSearch && matchesFilter;
    });
};

const render = () => {
    const filteredMovies = getFilteredMovies();
    const recentMovies = filteredMovies.filter(m => m.year >= 2022).slice().sort((a, b) => b.year - a.year);
    const topMovies = filteredMovies.slice().sort((a, b) => b.rating - a.rating).slice(0, 6);

    renderMovies(movieGrid, filteredMovies);
    emptyState.hidden = filteredMovies.length !== 0;
    movieGrid.closest('.movie-section').hidden = filteredMovies.length === 0;
    renderMovies(recentGrid, recentMovies);
    renderMovies(topGrid, topMovies);
};

const renderSavedMovies = () => {
    const savedMovies = getSavedMovies();

    renderMovies(savedGrid, savedMovies);

    savedEmpty.hidden = savedMovies.length !== 0;
};

document.addEventListener('saved-movies-updated', () => {
    render();
    renderSavedMovies();
    updateHeroButton();
});

document.addEventListener('movie-open', e => {
    console.log('Evento recebido!', e.detail);
    showDetails(e.detail, dialog, dialogContent);
});

dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close() });
document.querySelector('#dialogClose').addEventListener('click', () => dialog.close());
searchInput.addEventListener('input', () => {
    searchTerm = searchInput.value.trim().toLowerCase();
    clearSearch.hidden = !searchTerm; document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('selected'));
    activeFilter = 'all'; render()
});

clearSearch.addEventListener('click', () => {
    searchInput.value = '';
    searchTerm = '';
    clearSearch.hidden = true;
    render();
    searchInput.focus()
});

document.querySelectorAll('.filter-chip').forEach(chip => chip.addEventListener('click', () => {
    activeFilter = chip.dataset.filter;
    document.querySelectorAll('.filter-chip').forEach(c => c.classList.toggle('selected', c === chip));
    render()
}));

document.querySelector('#themeButton').addEventListener('click', () => document.body.classList.toggle('light-mode'));
const menuButton = document.querySelector('#menuButton'), nav = document.querySelector('.nav');
menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open))
});

nav.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
        nav.classList.remove('open');

        nav.querySelectorAll('a').forEach(link => {
            link.classList.remove('active');
        });

        a.classList.add('active');
    });
});

const featured = movies[0];
document.querySelector('#heroTitle').textContent = featured.title;
document.querySelector('#heroRating').textContent = featured.rating;
document.querySelector('#heroYear').textContent = featured.year;
document.querySelector('#heroDescription').textContent = featured.description;
document.querySelector('#heroDetails').addEventListener('click', () => 
    showDetails(featured, dialog, dialogContent));

const heroListButton = document.querySelector('#heroList');
const updateHeroButton = () => {
    const isSaved = getSavedMovies().some(m => m.id === featured.id);

    heroListButton.textContent = isSaved
        ? '✓ Remover da minha lista'
        : '＋ Adicionar à minha lista';
};

heroListButton.addEventListener('click', () => {
    const isSaved = getSavedMovies().some(m => m.id === featured.id);

    if (isSaved) {
        removeMovie(featured.id);
    } else {
        saveMovie(featured);
    }

    document.dispatchEvent(new CustomEvent('saved-movies-updated'));
    updateHeroButton();
});

render();
renderSavedMovies();
updateHeroButton();