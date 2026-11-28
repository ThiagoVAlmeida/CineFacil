export const getSavedMovies = () => {
    const savedMovies = localStorage.getItem('savedMovies');
    const dado = JSON.parse(savedMovies);
    return dado || [];
};

export const saveMovie = (movie) => {
    const savedMovies = getSavedMovies();
    const alreadySaved = savedMovies.find(m => m.id === movie.id);

    if (!alreadySaved) {
        savedMovies.push(movie);
    }

    localStorage.setItem('savedMovies', JSON.stringify(savedMovies));

    return savedMovies;
};

export const removeMovie = (id) => {
    const savedMovies = getSavedMovies();
    const removedMovie = savedMovies.filter(m => m.id !== id);

    localStorage.setItem('savedMovies', JSON.stringify(removedMovie));

    return removedMovie;
};