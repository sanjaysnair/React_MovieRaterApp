import React, {useEffect} from 'react';
import './App.css';
import MovieList from './components/movie-list';
import { MovieDetails } from './components/movie-details';
import MovieForm from './components/movie-form';
import API from './services/api-service';
import { useCookies } from "react-cookie";
import { useNavigate } from "react-router-dom";
import { FaSignOutAlt } from "react-icons/fa";


function App() {
  const [selectedMovie, setSelectedMovie] = React.useState(null);
  const [editedMovie, setEditedMovie] = React.useState(null);
  const [updatedMovie, setUpdatedMovie] = React.useState(null);
  const [newMovie, setNewMovie] = React.useState(null);
  const [token, setToken] = useCookies(['authToken']);
  const navigate = useNavigate();

  useEffect(() => {
      if (token.authToken) {
          navigate("/");
      } else {
          navigate("/auth");
      }
  }, [token]);

  const handleMovieSelect = (movie, isEdit) => {
    if (isEdit) {
      setEditedMovie(movie);
      setSelectedMovie(null);
    } else {
      setSelectedMovie(movie);
      setEditedMovie(null);
    }
  }
  const createNewMovie = () => {
    const emptyMovie = {
      id: null,
      title: '',
      description: '',
      rating: 0,
    };
    setEditedMovie(emptyMovie);
    setSelectedMovie(null);
    
  }
  const deleteMovie = (movieId) => {
    API.deleteMovie(movieId);
    setSelectedMovie(null);
    setEditedMovie(null);
    setUpdatedMovie(null);
    setNewMovie(null);
  }
  return (
    <div className="App">
      <header className="App-header">
        <h1>Movie Rater</h1>
        <button className="absolute ml-4 bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline" onClick={() => setToken('authToken', null)}>
          <FaSignOutAlt />
        </button>

        <div className='grid grid-cols-2'>
          <div>
            <MovieList 
              onMovieSelect={handleMovieSelect} 
              onMovieEdit={handleMovieSelect} 
              onMovieDelete={deleteMovie}
              updatedMovie={updatedMovie}
              newMovie={newMovie}
              deleteMovie={deleteMovie}
               />
            <button 
              className="mt-4 bg-green-500 hover:bg-green-700 text-black font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline" 
              onClick={() => createNewMovie()}>
              Add New Movie
            </button>
          </div>
          {selectedMovie && 
          <MovieDetails movie={selectedMovie} updateMovieDetails={setSelectedMovie} />}
          {editedMovie && 
            <MovieForm 
              movie={editedMovie} 
              updateMovie={setUpdatedMovie} 
              addNewMovie={setNewMovie} />}
        </div>
        <div className='mt-8'>
          
        </div>
      </header>
    </div>
  );
}

export default App;
