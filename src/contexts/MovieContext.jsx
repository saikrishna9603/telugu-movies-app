import { createContext, useState, useContext, useEffect } from "react";

const MovieContext = createContext();

export const useMovieContext = () => useContext(MovieContext);

export const MovieProvider = ({ children }) => {
  const [favourites, setFavourites] = useState(() => {
    const stored = localStorage.getItem("favourites");
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem("favourites", JSON.stringify(favourites));
  }, [favourites]);

  const addToFavourites = (movie) => {
    setFavourites((prev) => [...prev, movie]);
  };

  const removeFromFavourites = (id) => {
    setFavourites((prev) =>
      prev.filter((movie) => movie.id !== id)
    );
  };

  return (
    <MovieContext.Provider
      value={{ favourites, addToFavourites, removeFromFavourites }}
    >
      {children}
    </MovieContext.Provider>
  );
};
