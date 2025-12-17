import { useMovieContext } from "../contexts/MovieContext";

function MovieCard({ movie }) {
  const { favourites, addToFavourites, removeFromFavourites } =
    useMovieContext();

  const isFavourite = favourites.some(
    fav => fav.id === movie.id
  );

  const onFavoriteClick = () => {
    if (isFavourite) {
      removeFromFavourites(movie.id);
    } else {
      addToFavourites(movie);
    }
  };

  return (
    <div className="movie-card">
      <img
  src={
    movie.poster_path
      ? `https://image.tmdb.org/t/p/w342${movie.poster_path}`
      : "/no-poster.png"
  }
  alt={movie.title}
/>

      <button
        className={`favorite-btn ${isFavourite ? "active" : ""}`}
        onClick={onFavoriteClick}
      >
        {isFavourite ? "❤️" : "🤍"}
      </button>

      <h3>{movie.title}</h3>
    </div>
  );
}

export default MovieCard;
