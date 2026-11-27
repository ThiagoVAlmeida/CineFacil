const fallbackPoster = 'https://placehold.co/500x750/171923/eeeeee?text=CineScope';
export const createCard = (movie) => {
    const card = document.createElement('article');
    card.className = 'movie-card';
    card.dataset.id = movie.id;
    card.innerHTML = `<div class="poster-wrap"><img loading="lazy" src="${movie.poster || fallbackPoster}" alt="Pôster do filme ${movie.title}"><span class="poster-rating">★ ${movie.rating}</span><button class="save-button" aria-label="Adicionar ${movie.title} à minha lista" title="Minha lista">♧</button></div><div class="movie-info"><h3>${movie.title}</h3><p>${movie.year} · ${movie.genre}</p></div>`;
    const img = card.querySelector('img');
    img.addEventListener('error', () => { img.src = fallbackPoster });
    card.addEventListener('click', (e) => { if (!e.target.closest('.save-button')) card.dispatchEvent(new CustomEvent('movie-open', { bubbles: true, detail: movie })) });
    card.querySelector('.save-button').addEventListener('click', e => {
        e.stopPropagation();
        e.currentTarget.classList.toggle('saved');
        e.currentTarget.textContent = e.currentTarget.classList.contains('saved') ? '♥' : '♧'
    });
    return card;
};
export const renderMovies = (container, list) => { container.replaceChildren(...list.map(createCard)); };
export const showDetails = (movie, dialog, content) => {
    content.innerHTML = `<div class="dialog-body"><img src="${movie.poster}" alt="Pôster de ${movie.title}"><div><span class="eyebrow">DETALHES DO FILME</span><h2>${movie.title}</h2><span class="rating">★ ${movie.rating} / 10</span><p><strong>${movie.year}</strong> · ${movie.genre}</p><p>${movie.description}</p><button class="primary-button modal-save">＋ Adicionar à minha lista</button></div></div>`;
    dialog.showModal();
    content.querySelector('.modal-save').addEventListener('click', e => {
        e.currentTarget.textContent = '✓ Adicionado';
        e.currentTarget.disabled = true
    });
};
