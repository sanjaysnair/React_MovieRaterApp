import React, {useState, useEffect} from "react";
import { FaStar } from 'react-icons/fa';
import API from '../services/api-service';
import { useCookies } from "react-cookie";

export const MovieDetails = (props) => {
    const [details, setDetails] = useState(null);
    const [error, setError] = useState(null);
    const [highlighted, setHighlighted] = useState(-1);
    const [token, setToken] = useCookies(['authToken']);

    useEffect(() => {
        if (!props.movie) return;

        const getMovie = async () => {
            const data = await API.fetchMovie(props.movie.id, token.authToken);
            if (data) {
                setDetails(data);
            } else {
                setError('Failed to fetch movies');
            }
        };
        getMovie();
    }, [props.movie, props.updateMovieDetails]);

    if (!props.movie) {
        return <div className="p-4">Select a movie to see details</div>;
    }

    if (error) {
        return <div className="p-4 text-red-500">{error}</div>;
    }

    if (!details) {
        return <div className="p-4">Loading...</div>;
    }

    const updateRating = async () => {
        const rateMovie = async () => {
            const data = await API.rateMovie(props.movie.id, highlighted, 1, token.authToken);
            if (data) {
                getNewMovie();
            } else {
                setError('Failed to fetch movies');
            }
        };
        rateMovie();
    };

    const getNewMovie = async () => {
        const getMovie = async () => {
            const data = await API.fetchMovie(props.movie.id, token.authToken);
            if (data) {
                props.updateMovieDetails(data);
            } else {
                setError('Failed to fetch movies');
            }
        };
        getMovie();
    };


    return (
        <div className="p-4 text-left">
            <div className="flex mb-4">
                <div className="font-serif text-4xl">{details.title}</div>
                <div className="flex">
                    {details.rating && [...Array(5)].map((star, index) => {
                        const ratingValue = index + 1;
                        return (
                            <FaStar 
                                key={index}
                                className={ratingValue <= details.rating && 'text-yellow-400' }
                            />
                        );
                    })}
                </div>
            </div>

            <p className="flex mb-4">
                <span className="text-xl">Rate the movie</span>:&nbsp;&nbsp;
                <span className="flex items-center gap-2">
                    {[...Array(5)].map((star, index) => {
                        const ratingValue = index + 1;
                        return (
                            <FaStar 
                                key={index}
                                className={ratingValue <= highlighted ? 'text-yellow-400' : 'text-gray-400'}
                                onMouseEnter={() => setHighlighted(ratingValue)}
                                onMouseLeave={() => setHighlighted(-1)}
                                onClick={() => updateRating(ratingValue)}
                            />
                        );
                    })}
                </span>
            </p>

            <p className="text-left mb-4">
                <span className="text-lg font-serif">{details.description}</span>
            </p>
            <p className="text-left text-lg mb-4"><strong>Release Date:</strong> {details.release_date}</p>
        </div>
    );
}