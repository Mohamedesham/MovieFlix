"use client";

import Link from "next/link";
console.log("MoviesList is running on the client!");

export default function MoviesList({ movies, apiImage }) {
  async function addToFavorites(movie) {
    try {
      const res = await fetch("/api/favorites", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: movie.id, title: movie.title, poster_path: movie.poster_path }),
      });

      const data = await res.json();
      console.log(data.message);
      alert(`✅ ${movie.title} added to favorites!`);
    } catch (error) {
      console.error("Error adding movie:", error);
      alert("❌ Something went wrong while adding the movie!");
    }
  }


  return (
    <div className="container mt-5">
      <h1 className="mb-4 text-center text-white">🎬 Popular Movies</h1>

      <div className="row">
        {movies.map((movie) => (
          <div className="col-md-3 mb-4" key={movie.id}>
            <div className="card h-100 shadow-sm">
              <img
                src={`${apiImage}${movie.poster_path}`}
                className="card-img-top"
                alt={movie.title}
              />
              <div className="card-body text-center">
                <h5 className="card-title">{movie.title}</h5>

                <button
                  className="btn btn-outline-danger mt-2"
                  onClick={() => addToFavorites(movie)}
                >
                  ❤️ Add to Favorites
                </button>
                <Link
                  href={`/details/${movie.id}`}
                  className="btn btn-primary mt-2 ms-2"
                >
                  View Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
