// CSR  
"use client";

import { useEffect, useState } from "react";

export default function Download() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchMovies() {
      const api = process.env.NEXT_PUBLIC_MOVIE_API;
      const apiKey = process.env.MOVIE_API_KEY;

      try {
        const res = await fetch(
          `${api}/discover/movie?sort_by=vote_average.desc&api_key=${apiKey}`
        );
        const data = await res.json();

        setMovies(data.results || []);
      } catch (error) {
        console.error("Error fetching movies:", error);
        setMovies([]); // prevent map crash
      } finally {
        setLoading(false);
      }
    }

    fetchMovies();
  }, []);

  if (loading) return <h2 className="text-center mt-5 text-info">Loading...</h2>;

  return (
    <div className="container mt-5">
      <h1 className="text-center text-white mb-4">⬇️ Download Movies</h1>

      <div className="row">
        {Array.isArray(movies) &&
          movies.map((movie) => (
            <div className="col-md-3 mb-4" key={movie.id}>
              <div className="card h-100 shadow-sm">
                <img
                  src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                  className="card-img-top"
                  alt={movie.title}
                />
                <div className="card-body text-center">
                  <h5 className="card-title">{movie.title}</h5>
                  <a
                    href={`https://www.themoviedb.org/movie/${movie.id}`}
                    target="_blank"
                    className="btn btn-primary"
                  >
                    Download
                  </a>
                </div>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}
