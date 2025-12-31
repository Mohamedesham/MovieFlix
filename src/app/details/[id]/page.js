export default async function MovieDetails({ params }) {
  const { id } = await params;
  const api = process.env.NEXT_PUBLIC_MOVIE_API;
  const apiKey = process.env.MOVIE_API_KEY;

  const res = await fetch(`${api}/movie/${id}?api_key=${apiKey}`, {
    cache: "no-store",
  });

  const data = await res.json();

  // Simple error handling
  if (!data || !data.title) {
    return (
      <div className="bg-dark text-white p-4">
        <p>No movie data found.</p>
      </div>
    );
  }

  return (
    <div className="bg-dark text-white min-vh-100 p-4">
      <div className="container">
        <div className="row g-4">
          {/* Poster column */}
          <div className="col-12 col-lg-3">
            {data.poster_path ? (
              <img
                src={`https://image.tmdb.org/t/p/w500${data.poster_path}`}
                alt={data.title}
                className="img-fluid rounded shadow border border-secondary"
              />
            ) : (
              <p className="text-secondary fst-italic">No image available</p>
            )}
          </div>

          {/* Details column */}
          <div className="col-12 col-lg-9 d-flex flex-column">
            <h1 className="display-4 fw-bold">{data.title}</h1>

            <div className="d-flex flex-wrap gap-3 mb-3 small">
              <span className="fw-semibold">⭐ {data.vote_average || "N/A"}</span>
              <span className="text-muted">Votes: {data.vote_count || "N/A"}</span>
              <span className="text-muted">Release: {data.release_date || "Unknown"}</span>
              <span className="text-muted">
                Duration: {data.runtime ? `${Math.floor(data.runtime / 60)}h ${data.runtime % 60}m` : "N/A"}
              </span>
            </div>

            <p className="lead">{data.overview || "No overview available"}</p>

            <div className="row text-muted bg-secondary bg-opacity-10 rounded p-3 my-3">
              <div className="col-6 text-white">
                <strong>Release:</strong> {data.release_date || "Unknown"}
              </div>
              <div className="col-6 text-white">
                <strong>Rating:</strong> ⭐ {data.vote_average || "N/A"}
              </div>
              <div className="col-6 text-white">
                <strong>Votes:</strong> {data.vote_count || "N/A"}
              </div>
              <div className="col-6 text-white">
                <strong>Duration:</strong> {data.runtime ? `${Math.floor(data.runtime / 60)}h ${data.runtime % 60}m` : "N/A"}
              </div>
            </div>

            {data.genres && (
              <div className="mb-4">
                {data.genres.map((genre) => (
                  <span key={genre.id} className="badge bg-light text-dark me-2 mb-2">
                    {genre.name}
                  </span>
                ))}
              </div>
            )}

            <div className="d-flex gap-3">
              <button className="btn btn-light fw-semibold">⭐ Rate</button>
              <button className="btn btn-secondary fw-semibold">+ Add to Watchlist</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
