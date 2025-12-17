const API_KEY = "140b23b49f849fbb9d50883ae5c1f350";
const BASE_URL = "https://api.themoviedb.org/3";

/* Telugu movies */
export const getTeluguMovies = async () => {
  const response = await fetch(
    `${BASE_URL}/discover/movie?api_key=${API_KEY}&with_original_language=te&region=IN&sort_by=popularity.desc`
  );
  const data = await response.json();
  return data.results; // array
};

export const searchTeluguMovies = async (query) => {
  const response = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(
      query
    )}&region=IN`
  );
  const data = await response.json();
  return data.results.filter(
    (movie) => movie.original_language === "te"
  );
};
