import { getSavedMovies, saveMovie, removeMovie } from './storage.js';

const fallbackPoster = 'https://placehold.co/500x750/171923/eeeeee?text=CineScope';

export const createCard = (movie) => {
    const card = document.createElement('article');

    card.className = 'movie-card';
    card.tabIndex = 0;
    card.dataset.id = movie.id;
    const savedMovies = getSavedMovies();
    const isSaved = savedMovies.some(m => m.id === movie.id);
    card.innerHTML = `<div class="poster-wrap"><img loading="lazy" src="${movie.poster || fallbackPoster}" alt="Pôster do filme ${movie.title}"><span class="poster-rating">★ ${movie.rating}</span><button class="save-button ${isSaved ? 'saved' : ''}" aria-label="Adicionar ${movie.title} à minha lista" title="Minha lista">${isSaved ? '♥' : '♧'}</button></div><div class="movie-info"><h3>${movie.title}</h3><p>${movie.year} · ${movie.genre}</p></div>`;

    const img = card.querySelector('img');
    img.addEventListener('error', () => { img.src = fallbackPoster });


    card.addEventListener('click', (e) => { if (!e.target.closest('.save-button')) card.dispatchEvent(new CustomEvent('movie-open', { bubbles: true, detail: movie })) });

    card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            card.dispatchEvent(new CustomEvent('movie-open', {
                bubbles: true,
                detail: movie
            }));
        }
    });

    card.querySelector('.save-button').addEventListener('click', e => {
        e.stopPropagation();

        if (e.currentTarget.classList.contains('saved')) {
            removeMovie(movie.id);
        } else {
            saveMovie(movie);
        }

        document.dispatchEvent(new CustomEvent('saved-movies-updated'));
        e.currentTarget.classList.toggle('saved');
        e.currentTarget.textContent = e.currentTarget.classList.contains('saved') ? '♥' : '♧';
    });


    return card;
};

export const renderMovies = (container, list) => { container.replaceChildren(...list.map(createCard)); };

export const showDetails = (movie, dialog, content) => {
    const isSaved = getSavedMovies().some(m => m.id === movie.id);

    content.innerHTML = `<div class="dialog-body"><img src="${movie.poster}" alt="Pôster de ${movie.title}"><div><span class="eyebrow">DETALHES DO FILME</span><h2>${movie.title}</h2><span class="rating">★ ${movie.rating} / 10</span><p><strong>${movie.year}</strong> · ${movie.genre}</p><p>${movie.description}</p><button class="primary-button modal-save">${isSaved ? '✓ Remover da minha lista' : '＋ Adicionar à minha lista'}</button></div></div>`;

    dialog.showModal();

    content.querySelector('.modal-save').addEventListener('click', e => {
        if (getSavedMovies().some(m => m.id === movie.id)) {
            removeMovie(movie.id);
            e.currentTarget.textContent = '＋ Adicionar à minha lista';
        } else {
            saveMovie(movie);
            e.currentTarget.textContent = '✓ Remover da minha lista';
        }

        document.dispatchEvent(new CustomEvent('saved-movies-updated'));
    });
};
