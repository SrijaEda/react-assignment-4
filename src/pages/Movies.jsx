import React, { useContext, useState } from "react";
import { MovieContext } from "../context/MovieContext";
import MovieForm from "../components/MovieForm";

export default function Movies() {
  const { movies, addMovie, updateMovie } = useContext(MovieContext);
  const [editingMovie, setEditingMovie] = useState(null);
  const [filter, setFilter] = useState("");
  const [page, setPage] = useState(1);

  const perPage = 3;

  function handleSubmit(movie) {
    if (editingMovie) {
      updateMovie(movie);
      setEditingMovie(null);
    } else {
      addMovie(movie);
    }
  }

  const filtered = movies.filter((m) =>
    m.title.toLowerCase().includes(filter.toLowerCase())
  );

  const pages = Math.ceil(filtered.length / perPage);
  const shown = filtered.slice((page - 1) * perPage, page * perPage);

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-3">Movies</h1>

      <MovieForm
        onSubmit={handleSubmit}
        editingMovie={editingMovie}
        onCancel={() => setEditingMovie(null)}
      />

      <input
        className="p-2 border mb-3 w-full"
        placeholder="Filter by title"
        value={filter}
        onChange={(e) => {
          setFilter(e.target.value);
          setPage(1);
        }}
      />

      <table className="w-full border">
        <thead>
          <tr>
            <th>Title</th>
            <th>Genre</th>
            <th>Rating</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {shown.map((movie) => (
            <tr key={movie.id} className="border-t">
              <td>{movie.title}</td>
              <td>{movie.genre}</td>
              <td>{movie.rating}</td>
              <td>
                <button
                  className="text-blue-600"
                  onClick={() => setEditingMovie(movie)}
                >
                  Edit
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="mt-2 flex gap-2">
        <button
          onClick={() => setPage((p) => Math.max(1, p - 1))}
          className="border px-2"
        >
          Prev
        </button>
        <span>
          {page} / {pages || 1}
        </span>
        <button
          onClick={() => setPage((p) => Math.min(pages, p + 1))}
          className="border px-2"
        >
          Next
        </button>
      </div>
    </div>
  );
}
