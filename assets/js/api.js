const API_KEY = '3783954f30d10d5982685e669321e88b';
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

const genres = {
    28: 'action',
    12: 'adventure',
    878: 'scifi',
    18: 'drama',
    35: 'comedy'
};

const fetchMovies = async (endpoint) => {
    let response;

    try {
        response = await fetch(
            `${BASE_URL}${endpoint}?api_key=${API_KEY}&language=pt-BR&page=1`
        );
    } catch {
        throw new Error('Não foi possível conectar à TMDB. Verifique sua internet e tente novamente.');
    }

    if (!response.ok) {
        if (response.status === 401) {
            throw new Error('A TMDB não autorizou o acesso. Verifique se sua chave da API está correta.');
        }

        if (response.status === 404) {
            throw new Error('O endereço solicitado na TMDB não foi encontrado.');
        }

        if (response.status === 429) {
            throw new Error('Muitas solicitações à TMDB. Aguarde um pouco e tente novamente.');
        }

        throw new Error(`Erro ao consultar a TMDB (HTTP ${response.status}). Tente novamente.`);
    }

    let data;

    try {
        data = await response.json();
    } catch {
        throw new Error('A TMDB retornou uma resposta inválida. Tente novamente.');
    }

    if (!Array.isArray(data.results)) {
        throw new Error('A resposta da TMDB não contém uma lista válida de filmes.');
    }

    return data.results.map(movie => {
        const genreNames = (movie.genre_ids || [])
            .map(id => genres[id])
            .filter(Boolean);

        return {
            id: movie.id,
            title: movie.title || 'Título não disponível',
            year: movie.release_date
                ? Number(movie.release_date.slice(0, 4))
                : null,
            rating: Number(movie.vote_average).toFixed(1) || 0,
            genre: genreNames.join(', ') || 'Gênero não informado',
            category: genreNames[0] || 'other',
            poster: movie.poster_path
                ? `${IMAGE_BASE_URL}${movie.poster_path}`
                : null,
            backdrop: movie.backdrop_path
                ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
                : null,
            description: movie.overview || 'Sinopse não disponível.',
            popularity: Number(movie.popularity) || 0
        };
    });
};

export const getMovies = () => fetchMovies('/movie/popular');
export const getRecentMovies = () => fetchMovies('/movie/now_playing');