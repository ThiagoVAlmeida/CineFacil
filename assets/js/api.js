
const BASE_URL = 'https://cinefacil-backend-git-main-cine-facil.vercel.app/api';

const fetchMovies = async (endpoint) => {
    let response;

    try {
        response = await fetch(`${BASE_URL}${endpoint}`);
    } catch {
        throw new Error(
            'Não foi possível conectar ao servidor. Verifique sua internet e tente novamente.'
        );
    }

    if (!response.ok) {
        if (response.status === 404) {
            throw new Error('A rota solicitada não foi encontrada.');
        }

        if (response.status === 429) {
            throw new Error('Muitas solicitações. Aguarde um pouco e tente novamente.');
        }

        throw new Error(
            `Erro ao carregar os filmes (HTTP ${response.status}). Tente novamente.`
        );
    }

    let data;

    try {
        data = await response.json();
    } catch {
        throw new Error('O servidor retornou uma resposta inválida.');
    }

    if (!Array.isArray(data.results)) {
        throw new Error('A resposta não contém uma lista válida de filmes.');
    }

    return data.results;
};

export const getMovies = () => fetchMovies('/movies');
export const getRecentMovies = () => fetchMovies('/recent');
