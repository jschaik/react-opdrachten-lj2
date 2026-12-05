import { useState } from 'react';
import Movie from './Movie';
import data from '../data.js'

const MovieList = () => {
  const [movies, setMovies] = useState(data);
  return (
    <section className='movieList'>
      {movies.map((movie, index) => (
        <Movie key={index} title={movie.title} author={movie.author}/>
      ))}
    </section>


//ga naar je BookList en maak een data.js
//Plaats je array met boeken daarin
//Importeer het in BookList.jsx
//Zet data terug in je useState
  );
};

export default MovieList;
