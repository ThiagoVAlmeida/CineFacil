// // Base ilustrativa para o front-end. Os dados serão substituídos pela API na próxima etapa.
// export const movies = [
//     { id: 1, title: 'Duna: Parte Dois', year: 2024, rating: 8.5, genre: 'Ficção científica', category: 'scifi', poster: 'https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohPD7Z6hH6zJ9v2rA.jpg', backdrop: 'https://image.tmdb.org/t/p/original/1pdfLvkbY9ohPD7Z6hH6zJ9v2rA.jpg', description: 'Paul Atreides se une aos Fremen em uma jornada de vingança e destino, enquanto luta para impedir um futuro terrível.' },
//     { id: 2, title: 'Oppenheimer', year: 2023, rating: 8.3, genre: 'Drama', category: 'drama', poster: 'https://image.tmdb.org/t/p/w500/ptpr0kGAckfQkJeJIm8U5KNj7e.jpg', description: 'A história do físico J. Robert Oppenheimer e seu papel no desenvolvimento da bomba atômica.' },
//     { id: 3, title: 'Interestelar', year: 2014, rating: 8.7, genre: 'Ficção científica', category: 'scifi', poster: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg', description: 'Uma equipe de exploradores viaja através de um buraco de minhoca em busca de um novo lar para a humanidade.' },
//     { id: 4, title: 'Batman', year: 2022, rating: 7.8, genre: 'Ação', category: 'action', poster: 'https://image.tmdb.org/t/p/w500/74xTEB4H2K3mK4QY5n5n8p8J5p.jpg', description: 'Batman investiga a corrupção em Gotham e enfrenta um assassino que deixa pistas enigmáticas.' },
//     { id: 5, title: 'Tudo em Todo o Lugar', year: 2022, rating: 7.8, genre: 'Ficção científica', category: 'scifi', poster: 'https://image.tmdb.org/t/p/w500/w3LxiVYdWWRvEVdn5RYq6jIqkb1.jpg', description: 'Uma mulher descobre que pode acessar versões de si mesma em universos paralelos.' },
//     { id: 6, title: 'Top Gun: Maverick', year: 2022, rating: 8.2, genre: 'Ação', category: 'action', poster: 'https://image.tmdb.org/t/p/w500/62HCnUTziyWcpDaBO2i1DX17ljH.jpg', description: 'Maverick retorna para treinar uma nova geração de pilotos para uma missão extraordinária.' },
//     { id: 7, title: 'Barbie', year: 2023, rating: 7.0, genre: 'Comédia', category: 'comedy', poster: 'https://image.tmdb.org/t/p/w500/iuFNMS8U5cb6xfzi51Dbkovj7vM.jpg', description: 'Barbie embarca em uma jornada de autodescoberta fora do mundo perfeito em que vive.' },
//     { id: 8, title: 'Homem-Aranha: Através do Aranhaverso', year: 2023, rating: 8.5, genre: 'Ação', category: 'action', poster: 'https://image.tmdb.org/t/p/w500/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg', description: 'Miles Morales atravessa dimensões e encontra uma equipe de aranhas que protege o multiverso.' },
//     { id: 9, title: 'Vingadores: Ultimato', year: 2019, rating: 8.4, genre: 'Ação', category: 'action', poster: 'https://image.tmdb.org/t/p/w500/q6725aR8Zs4j2GMX5V9o0n0Y3Y.jpg', description: 'Os heróis restantes tentam reverter as consequências de uma catástrofe universal.' },
//     { id: 10, title: 'Clube da Luta', year: 1999, rating: 8.4, genre: 'Drama', category: 'drama', poster: 'https://image.tmdb.org/t/p/w500/bptfVGEQuv6vDTIMVCHjJ9Dz8PX.jpg', description: 'Um homem insatisfeito com a rotina encontra uma saída inesperada para sua inquietação.' },
//     { id: 11, title: 'Super Mario Bros.', year: 2023, rating: 7.7, genre: 'Comédia', category: 'comedy', poster: 'https://image.tmdb.org/t/p/w500/qNBAX BIQlnOThrVvA6mA2B5m.jpg'.replaceAll(' ', ''), description: 'Mario e Luigi são transportados para um mundo fantástico e enfrentam uma aventura.' },
//     { id: 12, title: 'Guardiões da Galáxia Vol. 3', year: 2023, rating: 7.9, genre: 'Ação', category: 'action', poster: 'https://image.tmdb.org/t/p/w500/7J0t4h2K3mK4QY5n5n8p8J5p.jpg', description: 'Os Guardiões embarcam em uma missão para proteger um de seus integrantes.' }
// ];

const API_KEY = '';

const BASE_URL = 'https://api.themoviedb.org/3';

const genres = {
    28: 'action',
    12: 'adventure',
    878: 'scifi',
    18: 'drama',
    35: 'comedy'
};

const fetchMovies = async (endpoint) => {
    const response = await fetch(
        `${BASE_URL}${endpoint}?api_key=${API_KEY}&language=pt-BR&page=1`
    );

    if (!response.ok) {
        throw new Error('Não foi possível carregar os filmes.');
    }

    const data = await response.json();

    const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

    return data.results.map(movie => {
        const genreNames = movie.genre_ids
            .map(id => genres[id])
            .filter(Boolean);

        return {
            id: movie.id,
            title: movie.title,
            year: movie.release_date
                ? Number(movie.release_date.slice(0, 4))
                : null,
            rating: movie.vote_average,
            genre: genreNames.join(', ') || 'Gênero não informado',
            category: genreNames[0] || 'other',
            poster: movie.poster_path
                ? `${IMAGE_BASE_URL}${movie.poster_path}`
                : null,
            backdrop: movie.backdrop_path
                ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
                : null,
            description: movie.overview || 'Sinopse não disponível.',
            popularity: movie.popularity
        };
    });
};

export const getMovies = async () => {
    return await fetchMovies('/movie/popular');
};

export const getRecentMovies = async () => {
    return await fetchMovies('/movie/now_playing');
};