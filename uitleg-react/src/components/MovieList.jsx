import { useState } from 'react';
import Movie from './Movie';

const MovieList = () => {
  const [movies, setMovies] = useState([
    { title: 'The Shawshank Redemption', author: 'Frank Darabont' },
    { title: 'The Dark Knight', author: 'Christopher Nolan' },
    { title: 'Inception', author: 'Christopher Nolan' },
    { title: 'Pulp Fiction', author: 'Quentin Tarantino' },
  ]);
  return (
    <section className='movieList'>
      {movies.map((movie) => (
        <Movie title={movie.title} author={movie.author}/>
      ))}
    </section>
  );
};

export default MovieList;
