import React, { createContext, useState } from "react";

export const MovieContext = createContext();

export function MovieProvider({ children }) {
  const [movies, setMovies] = useState([
    { id: 1, title: "Avengers", genre: "Action", rating: 8 },
    { id: 2, title: "Inception", genre: "Sci-Fi", rating: 9 },
  ]);

  function addMovie(movie) {
    setMovies([...movies, { ...movie, id: Date.now() }]);
  }

  function updateMovie(updated) {
    setMovies(movies.map(m => (m.id === updated.id ? updated : m)));
  }

  return (
    <MovieContext.Provider value={{ movies, addMovie, updateMovie }}>
      {children}
    </MovieContext.Provider>
  );
}
