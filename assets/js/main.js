import { movies } from './api.js';
import { renderMovies, showDetails } from './ui.js';
const movieGrid = document.querySelector('#movieGrid'), recentGrid = document.querySelector('#recentGrid'), topGrid = document.querySelector('#topGrid');
const searchInput = document.querySelector('#searchInput'), clearSearch = document.querySelector('#clearSearch'), emptyState = document.querySelector('#emptyState');
const dialog = document.querySelector('#movieDialog'), dialogContent = document.querySelector('#dialogContent');
let activeFilter = 'all', searchTerm = '';
const render = () => {
    let list = movies.filter(m => {
        const matchesSearch = m.title.toLowerCase().includes(searchTerm);
        const matchesFilter = activeFilter === 'all' || activeFilter === 'popular' || (activeFilter === 'top' ? m.rating >= 8.2 : m.category === activeFilter);
        return matchesSearch && matchesFilter
    });
    renderMovies(movieGrid, list); emptyState.hidden = list.length !== 0;
    movieGrid.closest('.movie-section').hidden = list.length === 0;
    renderMovies(recentGrid, movies.filter(m => m.year >= 2022).slice().sort((a, b) => b.year - a.year));
    renderMovies(topGrid, movies.slice().sort((a, b) => b.rating - a.rating).slice(0, 6));
};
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
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
const featured = movies[0];
document.querySelector('#heroTitle').textContent = featured.title;
document.querySelector('#heroRating').textContent = featured.rating;
document.querySelector('#heroYear').textContent = featured.year;
document.querySelector('#heroDescription').textContent = featured.description;
document.querySelector('#heroDetails').addEventListener('click', () => showDetails(featured, dialog, dialogContent));
document.querySelector('#heroList').addEventListener('click', e => { e.currentTarget.textContent = '✓ Adicionado à lista'; e.currentTarget.disabled = true });
render();