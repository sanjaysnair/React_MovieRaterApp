const apiBaseUrl = 'http://127.0.0.1:8000';

export default class API {

    static async login(username, password) {
        try {
            const response = await fetch(`${apiBaseUrl}/auth/`,
            {
                method: 'post',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    username: username,
                    password: password
                }),
            }
            );
            const data = await response.json();
            if (response.ok) {
                return data;
            } else {
                setError('Failed to login user');
            }
        } catch (err) {
            //setError('An error occurred while logging in user');
        }
    }

    static async register(username, password) {
        try {
            const response = await fetch(`${apiBaseUrl}/api/users/`,
            {
                method: 'post',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    username: username,
                    password: password
                }),
            }
            );
            const data = await response.json();
            console.log('Registration response data:', data);
            if (response.ok) {
                return data;
            } else {
                setError('Failed to login user');
            }
        } catch (err) {
            //setError('An error occurred while logging in user');
        }
    }

    static async fetchMovies(authToken) {
        try {
            const response = await fetch(`${apiBaseUrl}/api/movies/`,
            {
                method: 'get',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Token ${authToken}`,
                },
            }
            );
            const data = await response.json();
            if (response.ok) {
                console.log('All Movies:', data);
                return data;
            } else {
                setError('Failed to fetch movies');
            }
        } catch (err) {
            setError('An error occurred while fetching movies');
        }
    }

    static async fetchMovie(movieId, authToken) {
        try {
            const response = await fetch(`${apiBaseUrl}/api/movies/${movieId}/`,
            {
                method: 'get',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Token ${authToken}`,
                },
            }
            );
            const data = await response.json();
            if (response.ok) {
                console.log('Movie Details:', data);
                return data;
            } else {
                setError('Failed to fetch movie details');
            }
        } catch (err) {
            setError('An error occurred while fetching movie details');
        }
    }

    static async createMovie(movie, authToken) {
        try {
            const response = await fetch(`${apiBaseUrl}/api/movies/`,
            {
                method: 'post',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Token ${authToken}`,
                },
                body: JSON.stringify({
                    title: movie.title,
                    description: movie.description
                }),
            }
            );
            const data = await response.json();
            if (response.ok) {
                console.log('New Movie:', data);
                return data;
            } else {
                setError('Failed to create movie');
            }
        } catch (err) {
            setError('An error occurred while creating movie');
        }
    }

    static async updateMovieDetails(movieId, updatedMovie, authToken) {
        try {
            const response = await fetch(`${apiBaseUrl}/api/movies/${movieId}/`,
            {
                method: 'put',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Token ${authToken}`,
                },
                body: JSON.stringify({
                    title: updatedMovie.title,
                    description: updatedMovie.description
                }),
            }
            );
            const data = await response.json();
            if (response.ok) {
                console.log('Updated movie:', data);
                return data;
            } else {
                setError('Failed to update movie details');
            }
        } catch (err) {
            setError('An error occurred while updating movie details');
        }
    }

    static async deleteMovie(movieId, authToken) {
        try {
            const response = await fetch(`${apiBaseUrl}/api/movies/${movieId}/`,
            {
                method: 'delete',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Token ${authToken}`,
                },
            }
            );
            const data = await response.json();
            if (response.ok) {
                console.log('Deleted movie:', data);
                return data;
            } else {
                setError('Failed to delete movie');
            }
        } catch (err) {
            //setError('An error occurred while deleting movie');
        }
    }

    static async rateMovie(movieId, rating, userId, authToken) {
        try {
            const response = await fetch(`${apiBaseUrl}/api/movies/${movieId}/rate_movie/`,
            {
                method: 'post',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Token ${authToken}`,
                },
                body: JSON.stringify({
                    movie: movieId,
                    stars: rating,
                    user: userId
                }),
            }
            );
            const data = await response.json();
            if (response.ok) {
                console.log('Updated movie:', data);
                return data;
            } else {
                setError('Failed to update movie details');
            }
        } catch (err) {
            //setError('An error occurred while updating movie details');
        }
    }
}