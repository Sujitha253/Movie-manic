import { useEffect, useState } from 'react';
import axios from 'axios';
import _ from 'lodash';
import './MovieList.css';
import MovieCard from './MovieCard';

const MovieList = ({ type, title, emoji }) => {
  const [movies, setMovies] = useState([]);
  const [minRating, setMinRating] = useState(0);
  const [filterMovies, setFilterMovies] = useState([]);
  const [sort, setSort] = useState({
    by: 'default',
    order: 'asc',
  });
  useEffect(() => {
    fetchMovies();
  }, [type]);
  useEffect(() => {
    if (sort.by !== 'default') {
      const sortedMovies = _.orderBy(filterMovies, [sort.by], [sort.order]);
      setFilterMovies(sortedMovies);
    }
  }, [sort]);
  const fetchMovies = async () => {
    try {
      const response = await axios.get(
        `https://api.themoviedb.org/3/movie/${type}?api_key=98637c7de412f9ec9e338a11a178842d`
      );

      console.log(response.data);
      setMovies(response.data.results);
      setFilterMovies(response.data.results);
    } catch (error) {
      console.log(error);
    }
  };
  const handleFilter = (rate) => {
    if (rate == minRating) {
      setMinRating(0);
      setFilterMovies(movies);
    } else {
      setMinRating(rate);
      const filtered = movies.filter((movie) => movie.vote_average >= rate);

      setFilterMovies(filtered);
    }
  };
  const handleSort = (e) => {
    const { name, value } = e.target;
    setSort((prev) => ({ ...prev, [name]: value }));
  };
  return (
    <section className="movie_list" id={type}>
      <header className="movie_list_header">
        <h2 className="movie_list_heading">
          {title}
          <img src={emoji} alt={`${emoji} icon`} className="navbar_emoji" />
        </h2>
        <div className="movie_list_fs">
          <ul className="movie_filter">
            <li
              className={
                minRating == 8
                  ? 'movie_filter_item active'
                  : 'movie_filter_item'
              }
              onClick={() => handleFilter(8)}
            >
              8+ Star
            </li>
            <li
              className={
                minRating == 7
                  ? 'movie_filter_item active'
                  : 'movie_filter_item'
              }
              onClick={() => handleFilter(7)}
            >
              7+ Star
            </li>
            <li
              className={
                minRating == 6
                  ? 'movie_filter_item active'
                  : 'movie_filter_item'
              }
              onClick={() => handleFilter(6)}
            >
              6+ Star
            </li>
          </ul>
          <select
            name="by"
            id=""
            className="movie_sorting"
            onChange={handleSort}
            value={sort.by}
          >
            <option value="default">SortBy</option>
            <option value="release_date">Date</option>
            <option value="vote_average">Rating</option>
          </select>
          <select
            name="order"
            id=""
            className="movie_sorting"
            onChange={handleSort}
            value={sort.order}
          >
            <option value="asc">Assending</option>
            <option value="desc">Descending</option>
          </select>
        </div>
      </header>
      <div className="movie_cards">
        {filterMovies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
};
export default MovieList;
