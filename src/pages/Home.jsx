import MovieCard from "../components/MovieCard";
import { useState, useEffect } from "react";
import "../css/Home.css";
import { getTeluguMovies, searchTeluguMovies } from "../services/api";

function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true); // start as true

  useEffect(() => {
  async function fetchMovies() {
    try {
      setLoading(true);
      const teluguMovies = await getTeluguMovies();

      const filteredMovies = teluguMovies.filter(
        movie => movie.poster_path
      );

      setMovies(filteredMovies);
    } catch (error) {
      console.error("Failed to fetch Telugu movies", error);
      setMovies([]);
    } finally {
      setLoading(false);
    }
  }

  fetchMovies();
}, []);


 const handleSearchSubmit = async (e) => {
  e.preventDefault();

  if (!searchTerm.trim()) return;

  try {
    setLoading(true);
    const results = await searchTeluguMovies(searchTerm);

    const filteredResults = results.filter(
      movie => movie.poster_path
    );

    setMovies(filteredResults);
  } catch (error) {
    console.error("Search failed", error);
  } finally {
    setLoading(false);
  }
};



  return (
    <div className="home">
      <form onSubmit={handleSearchSubmit} className="search-form">
        <input
          type="text"
          placeholder="Search Telugu movies..."
          className="search-input"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button type="submit" className="search-button">
          Search
        </button>
      </form>

      {loading ? (
        <div className="loading">Loading Telugu Movies...</div>
      ) : (
        <div className="movies-grid">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Home;
