import React, { useState, useEffect } from "react";

export default function MovieForm({ onSubmit, editingMovie, onCancel }) {
  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState("");
  const [rating, setRating] = useState("");

  useEffect(() => {
    if (editingMovie) {
      setTitle(editingMovie.title);
      setGenre(editingMovie.genre);
      setRating(editingMovie.rating);
    }
  }, [editingMovie]);

function handleSubmit(e) {
  e.preventDefault();

  // ❌ Empty validation
  if (title.trim() === "" || genre.trim() === "" || rating.trim() === "") {
    window.alert("❌ Please fill all fields");
    return;
  }

  // Submit data
  onSubmit({
    id: editingMovie?.id,
    title,
    genre,
    rating,
  });

  // ✅ FORCE success popup AFTER React update
  setTimeout(() => {
    if (editingMovie) {
      window.alert("✅ Movie updated successfully");
    } else {
      window.alert("✅ Movie added successfully");
    }
  }, 0);

  // Reset form
  setTitle("");
  setGenre("");
  setRating("");
}


  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white dark:bg-gray-800 p-4 rounded shadow mb-4"
    >
      <h2 className="text-lg font-semibold mb-3">
        {editingMovie ? "Edit Movie" : "Add Movie"}
      </h2>

      <input
        className="w-full p-2 border mb-2"
        placeholder="Movie Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        className="w-full p-2 border mb-2"
        placeholder="Genre"
        value={genre}
        onChange={(e) => setGenre(e.target.value)}
      />

      <input
        className="w-full p-2 border mb-3"
        type="number"
        placeholder="Rating"
        value={rating}
        onChange={(e) => setRating(e.target.value)}
      />

      <div className="flex gap-2">
        <button className="bg-blue-500 text-white px-3 py-1 rounded">
          {editingMovie ? "Update" : "Add"}
        </button>

        {editingMovie && (
          <button
            type="button"
            onClick={onCancel}
            className="border px-3 py-1 rounded"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
