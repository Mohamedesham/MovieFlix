"use client";

import React, { useEffect, useState } from "react";

export default function Favourite() {
  const [movies, setMovies] = useState([]);
  const apiImage = "https://image.tmdb.org/t/p/w500";


  useEffect(() => {
    async function fetchFavourites() {
      try {
        const res = await fetch("/api/favorites");
        const data = await res.json();
        setMovies(data);
      } catch (err) {
        console.error("Error fetching favorites:", err);
      }
    }
    fetchFavourites();
  }, []);

  async function removeFromFavorites(id) {
    try {
      await fetch("/api/favorites", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });

      setMovies((prev) => prev.filter((m) => m.id !== id));
    } catch (err) {
      console.error("Error deleting favorite:", err);
    }
  }

  return (
    <div className="container mt-5 text-white">
      <h1>❤️ My Favorite Movies</h1>
      {movies.length > 0 ? (
        <ul className="list-unstyled mt-3">
          {movies.map((movie) => (
            <li
              key={movie.id}
              className="mb-3 d-flex align-items-center gap-3"
            >
              {movie.poster_path && (
                <img
                  src={`${apiImage}${movie.poster_path}`}
                  alt={movie.title}
                  style={{ width: "80px", borderRadius: "8px" }}
                />
              )}
              <span className="flex-grow-1">{movie.title}</span>
              <button
                className="btn btn-sm btn-danger"
                onClick={() => removeFromFavorites(movie.id)}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p>No favorites yet.</p>
      )}
    </div>
  );
}
