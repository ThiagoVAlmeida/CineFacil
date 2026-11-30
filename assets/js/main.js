
import { getMovies, getRecentMovies } from './api.js';
import { renderMovies, showDetails } from './ui.js';
import { getSavedMovies, saveMovie, removeMovie } from './storage.js';

const movieGrid = document.querySelector('#movieGrid');
const recentGrid = document.querySelector('#recentGrid');
const topGrid = document.querySelector('#topGrid');
const savedGrid = document.querySelector('#savedGrid');
const savedEmpty = document.querySelector('#savedEmpty');

const searchInput = document.querySelector('#searchInput');
const clearSearch = document.querySelector('#clearSearch');
const emptyState = document.querySelector('#emptyState');

const dialog = document.querySelector('#movieDialog');
const dialogContent = document.querySelector('#dialogContent');

const exploreDialog = document.querySelector('#exploreDialog');
const exploreGrid = document.querySelector('#exploreGrid');
const exploreTitle = document.querySelector('#exploreTitle');

const hero = document.querySelector('.hero');
const filters = document.querySelector('.filters');

const sections = {
    populares: document.querySelector('#populares'),
    lancamentos: document.querySelector('#lancamentos'),
    avaliados: document.querySelector('#avaliados'),
    minhaLista: document.querySelector('#minhaLista')
};

const requestStatus = document.createElement('div');
requestStatus.setAttribute('role', 'status');
requestStatus.setAttribute('aria-live', 'polite');
requestStatus.style.cssText =
    'margin: 16px auto; padding: 12px 16px; max-width: 1100px; border-radius: 8px; text-align: center; display: none;';

const popularSection = movieGrid.closest('.movie-section');

popularSection.insertBefore(
    requestStatus,
    movieGrid.closest('.carousel-container')
);

const showStatus = (message, type = 'loading') => {
    requestStatus.textContent = message;
    requestStatus.style.display = 'block';
    requestStatus.style.backgroundColor =
        type === 'error' ? '#5b2020' : '#252525';
    requestStatus.style.color = '#ffffff';
};

const hideStatus = () => {
    requestStatus.style.display = 'none';
    requestStatus.textContent = '';
};

let activeFilter = 'all';
let searchTerm = '';
let movies = [];
let recentMovies = [];
let featured;
let currentExploreSection = null;

const getFilteredMovies = (movieList) => {
    return movieList.filter(movie => {
        const matchesSearch = movie.title
            .toLowerCase()
            .includes(searchTerm);

        const matchesFilter =
            activeFilter === 'all' ||
            activeFilter === 'popular' ||
            (activeFilter === 'top'
                ? movie.rating >= 8.2
                : movie.category === activeFilter);

        return matchesSearch && matchesFilter;
    });
};

const getTopMovies = () => {
    return [...movies]
        .sort((a, b) => b.rating - a.rating)
        .slice(0, 6);
};

const render = () => {
    const filteredMovies = getFilteredMovies(movies);
    const filteredRecentMovies = getFilteredMovies(recentMovies);
    const filteredTopMovies = getFilteredMovies(getTopMovies());

    renderMovies(movieGrid, filteredMovies);
    renderMovies(recentGrid, filteredRecentMovies);
    renderMovies(topGrid, filteredTopMovies);

    const hasResults =
        filteredMovies.length > 0 ||
        filteredRecentMovies.length > 0 ||
        filteredTopMovies.length > 0;

    if (searchTerm && !hasResults) {
        hero.hidden = true;
        filters.hidden = true;

        sections.populares.hidden = true;
        sections.lancamentos.hidden = true;
        sections.avaliados.hidden = true;

        sections.minhaLista.hidden = false;
        emptyState.hidden = false;
    } else {
        hero.hidden = false;
        filters.hidden = false;

        sections.populares.hidden = filteredMovies.length === 0;
        sections.lancamentos.hidden = filteredRecentMovies.length === 0;
        sections.avaliados.hidden = filteredTopMovies.length === 0;

        sections.minhaLista.hidden = false;
        emptyState.hidden = true;
    }

    updateCarouselButtons();
};

const renderSavedMovies = () => {
    const savedMovies = getSavedMovies();

    renderMovies(savedGrid, savedMovies);
    savedEmpty.hidden = savedMovies.length !== 0;

    const carousel = savedGrid.closest('.carousel-container');
    carousel.hidden = savedMovies.length === 0;

    updateCarouselButtons();
};

const updateCarouselButtons = () => {
    document.querySelectorAll('.carousel-container').forEach(container => {
        const grid = container.querySelector('.movie-grid');
        const previous = container.querySelector('.prev');
        const next = container.querySelector('.next');

        if (!grid || !previous || !next) return;

        previous.disabled = grid.scrollLeft <= 0;

        next.disabled =
            grid.scrollLeft + grid.clientWidth >= grid.scrollWidth - 2;
    });
};

document.querySelectorAll('.carousel-container').forEach(container => {
    const grid = container.querySelector('.movie-grid');
    const previous = container.querySelector('.prev');
    const next = container.querySelector('.next');

    previous.addEventListener('click', () => {
        grid.scrollBy({
            left: -grid.clientWidth * 0.8,
            behavior: 'smooth'
        });
    });

    next.addEventListener('click', () => {
        grid.scrollBy({
            left: grid.clientWidth * 0.8,
            behavior: 'smooth'
        });
    });

    grid.addEventListener('scroll', updateCarouselButtons);
});

const exploreSections = {
    populares: {
        title: 'Filmes em destaque',
        getMovies: () => getFilteredMovies(movies)
    },
    lancamentos: {
        title: 'Lançamentos recentes',
        getMovies: () => getFilteredMovies(recentMovies)
    },
    avaliados: {
        title: 'Mais bem avaliados',
        getMovies: () => getFilteredMovies(getTopMovies())
    },
    minhaLista: {
        title: 'Minha Lista',
        getMovies: () => getSavedMovies()
    }
};

const renderExploreContent = (sectionKey) => {
    const section = exploreSections[sectionKey];

    if (!section) return;

    const sectionMovies = section.getMovies();

    exploreTitle.textContent = section.title;
    exploreGrid.replaceChildren();

    if (sectionMovies.length === 0) {
        const message = document.createElement('p');
        message.textContent = 'Nenhum filme disponível nesta seção.';
        exploreGrid.appendChild(message);
    } else {
        renderMovies(exploreGrid, sectionMovies);
    }
};

document.querySelectorAll('[data-explore]').forEach(button => {
    button.addEventListener('click', () => {
        const sectionKey = button.dataset.explore;

        if (!exploreSections[sectionKey]) return;

        currentExploreSection = sectionKey;

        renderExploreContent(sectionKey);

        exploreDialog.showModal();
    });
});

document.querySelector('#exploreClose').addEventListener('click', () => {
    exploreDialog.close();
});

exploreDialog.addEventListener('click', event => {
    if (event.target === exploreDialog) {
        exploreDialog.close();
    }
});

document.addEventListener('saved-movies-updated', () => {
    render();
    renderSavedMovies();
    updateHeroButton();

    if (
        exploreDialog.open &&
        currentExploreSection === 'minhaLista'
    ) {
        renderExploreContent('minhaLista');
    }
});

document.addEventListener('movie-open', event => {
    showDetails(event.detail, dialog, dialogContent);
});

dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
});

document.querySelector('#dialogClose').addEventListener('click', () => {
    dialog.close();
});

searchInput.addEventListener('input', () => {
    searchTerm = searchInput.value.trim().toLowerCase();
    clearSearch.hidden = !searchTerm;

    activeFilter = 'all';

    document.querySelectorAll('.filter-chip').forEach(chip => {
        chip.classList.toggle('selected', chip.dataset.filter === 'all');
        chip.setAttribute(
            'aria-pressed',
            String(chip.dataset.filter === 'all')
        );
    });

    render();
});

clearSearch.addEventListener('click', () => {
    searchInput.value = '';
    searchTerm = '';
    clearSearch.hidden = true;

    render();
    searchInput.focus();
});

document.querySelectorAll('.filter-chip').forEach(chip => {
    chip.addEventListener('click', () => {
        activeFilter = chip.dataset.filter;

        document.querySelectorAll('.filter-chip').forEach(item => {
            const selected = item === chip;

            item.classList.toggle('selected', selected);
            item.setAttribute('aria-pressed', String(selected));
        });

        render();
    });
});

document.querySelector('#themeButton').addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
});

const menuButton = document.querySelector('#menuButton');
const nav = document.querySelector('.nav');

menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
});

nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('open');
        menuButton.setAttribute('aria-expanded', 'false');

        nav.querySelectorAll('a').forEach(item => {
            item.classList.remove('active');
        });

        link.classList.add('active');
    });
});

document.querySelector('#heroDetails').addEventListener('click', () => {
    if (featured) {
        showDetails(featured, dialog, dialogContent);
    }
});

const heroListButton = document.querySelector('#heroList');

const updateHeroButton = () => {
    if (!featured) return;

    const isSaved = getSavedMovies().some(movie => movie.id === featured.id);

    heroListButton.textContent = isSaved
        ? '✓ Remover da minha lista'
        : '＋ Adicionar à minha lista';
};

heroListButton.addEventListener('click', () => {
    if (!featured) return;

    const isSaved = getSavedMovies().some(movie => movie.id === featured.id);

    if (isSaved) {
        removeMovie(featured.id);
    } else {
        saveMovie(featured);
    }

    document.dispatchEvent(new CustomEvent('saved-movies-updated'));
});

const showLoadError = error => {
    console.error('Erro ao carregar os filmes:', error);

    showStatus(
        error.message || 'Ocorreu um erro inesperado ao carregar os filmes.',
        'error'
    );

    if (!requestStatus.querySelector('button')) {
        const retryButton = document.createElement('button');

        retryButton.type = 'button';
        retryButton.textContent = 'Tentar novamente';
        retryButton.style.cssText =
            'display: block; margin: 12px auto 0; padding: 8px 14px; cursor: pointer;';

        retryButton.addEventListener('click', loadMovies);
        requestStatus.appendChild(retryButton);
    }
};

const loadMovies = async () => {
    showStatus('Carregando filmes...');
    requestStatus.querySelector('button')?.remove();

    try {
        const [popularResult, recentResult] = await Promise.allSettled([
            getMovies(),
            getRecentMovies()
        ]);

        movies = popularResult.status === 'fulfilled'
            ? popularResult.value
            : [];

        recentMovies = recentResult.status === 'fulfilled'
            ? recentResult.value
            : [];

        if (movies.length > 0) {
            featured = movies[0];

            if (featured.backdrop) {
                hero.style.backgroundImage =
                    `url('${featured.backdrop}')`;
            }

            document.querySelector('#heroTitle').textContent = featured.title;
            document.querySelector('#heroRating').textContent = featured.rating;
            document.querySelector('#heroYear').textContent =
                featured.year ?? 'Ano não informado';

            document.querySelector('#heroDescription').textContent =
                featured.description;

            updateHeroButton();
        }

        render();
        renderSavedMovies();

        const errors = [];

        if (popularResult.status === 'rejected') {
            errors.push(popularResult.reason);
        }

        if (recentResult.status === 'rejected') {
            errors.push(recentResult.reason);
        }

        if (errors.length === 2) {
            throw errors[0];
        }

        if (errors.length === 1) {
            showStatus(
                `Algumas áreas não puderam ser carregadas: ${errors[0].message}`,
                'error'
            );
        } else if (movies.length === 0 && recentMovies.length === 0) {
            showStatus('Nenhum filme foi retornado pela TMDB.', 'error');
        } else {
            hideStatus();
        }

    } catch (error) {
        showLoadError(error);
    }
};

loadMovies();
