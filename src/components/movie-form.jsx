import React from 'react';
import API from '../services/api-service';
import { useCookies } from "react-cookie";

export default function MovieForm({ movie, updateMovie, addNewMovie }) {
    const [title, setTitle] = React.useState(movie.title);
    const [description, setDescription] = React.useState(movie.description);
    const [token, setToken] = useCookies(['authToken']);

    React.useEffect(() => {
        setTitle(movie.title);
        setDescription(movie.description);
    }, [movie]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const updatedMovie = {
            title,
            description,
        };
        if (movie.id === null) {
            const response = await API.createMovie(updatedMovie, token.authToken);
            if (response) {
                addNewMovie(response);
            }
        } else {
            const response = await API.updateMovieDetails(movie.id, updatedMovie, token.authToken);
            if (response) {
                updateMovie(response);
            }
        }
        return;
    }
    return (
        <div>
            <h2 className="text-left text-4xl font-serif mb-4">Add / Edit Movie:</h2>
            <form className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md">
                <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="title">
                        Title
                    </label>
                    <input
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        id="title"
                        type="text"
                        placeholder="Movie Title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="description">
                        Description
                    </label>
                    <textarea
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                        id="description"
                        placeholder="Movie Description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    ></textarea>
                </div>
                <div className="flex items-center justify-between">
                    <button
                        className="bg-blue-500 hover:bg-blue-700 text-black font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                        type="submit"
                        onClick={handleSubmit}
                    >
                        Save Movie
                    </button>
                </div>
            </form>
        </div>
    );
}