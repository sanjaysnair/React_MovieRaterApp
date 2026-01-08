import React, { useState, useEffect } from 'react';
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import API from '../services/api-service';
import { useCookies } from "react-cookie";
import useFetch from '../services/useFetch';

const MovieList = (props) => {
  // use custom hook to fetch movies
  const {data, loading, err} = useFetch('/api/movies/');
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState(null);
  const [token, setToken] = useCookies(['authToken']);

  useEffect(() => {
    if (data) {
      setMovies(data);
    }
    if (err) {
      setError(err);
    }
  }, [data, err]);
  

  useEffect(() => {
    if (!props.updatedMovie) return;
    const newMovies = movies.map((movie) => 
      movie.id===props.updatedMovie.id ? {...props.updatedMovie} : movie);
    setMovies(newMovies);
  }, [props.updatedMovie]);

  useEffect(() => {
    if (!props.newMovie) return;
    setMovies((prevMovies) => [...prevMovies, props.newMovie]);
    // console.log('New movie added:', props.newMovie);
  }, [props.newMovie]);

  // useEffect(() => {
  //   if (!props.deleteMovie) return;
  //   setMovies((prevMovies) => [...prevMovies, props.newMovie]);
  // }, [props.deleteMovie]);

  // useEffect(() => {
  //   if (!props.deletedMovie) return;
  //   setMovies((prev) => prev.filter((m) => m.id !== props.deletedMovie.id));
  // }, [props.deletedMovie]);

  // useEffect(() => {
  //   const getMovies = async () => {
  //     const data = await API.fetchMovies(token.authToken);
  //     if (data) {
  //       setMovies(data);
  //     } else {
  //       setError('Failed to fetch movies');
  //     }
  //   };
  //   getMovies();
  // }, []);

  const removeMovieFromList = (movieId) => {
    const resp = API.deleteMovie(movieId, token.authToken);
    if (resp) {
      setMovies((prevMovies) => prevMovies.filter((movie) => movie.id !== movieId));
    }
  }

  if (loading) {
    return <div className="p-4">Loading...</div>;
  }
  
  if (error) {
    return <div className="p-4 text-red-500">{error}</div>;
  }

  return (
    <div className="p-4">
      <h2 className="text-left text-4xl font-serif mb-4">Movies:</h2>
      <div className='text-left'>
        {movies.map((movie) => (
          <div key={movie && movie.id} className="mb-2 grid grid-cols-[1fr_auto_auto] items-center">
            <span className="font-serif text-2xl cursor-pointer" onClick={() => props.onMovieSelect(movie, false)}> : {movie && movie.title}</span>
            <FaEdit className="text-4xl inline ml-4 cursor-pointer text-blue-500" onClick={() => props.onMovieEdit(movie, true)} />
            <MdDelete className="text-4xl inline ml-2 cursor-pointer text-red-500" onClick={() => removeMovieFromList(movie.id)} />
          </div>
        ))}
      </div>
    </div>
  );
}
export default MovieList;