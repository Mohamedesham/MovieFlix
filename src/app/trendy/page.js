// ISR 

export default async function Trendy() {
  const api = process.env.NEXT_PUBLIC_MOVIE_API;
  const apiImage = process.env.NEXT_PUBLIC_IMAGE_API;
  const apiKey = process.env.MOVIE_API_KEY;

  const res = await fetch(
    `${api}/discover/movie?sort_by=popularity.desc&api_key=${apiKey}`,
    { next: { revalidate: 600 } } // it will request after 10 minutes 
  );
  const data = await res.json();


  return (
    <div className="container mt-5">
      <h1 className="mb-4 text-center text-danger"> Trendy Movies 🔥</h1>

      <div className="row">
        {data.results.map((movie) => (
          <div className="col-md-3 mb-4" key={movie.id}>
            <div className="card h-100 shadow-sm">
              <img
                src={`${apiImage}${movie.poster_path}`}
                className="card-img-top"
                alt={movie.title}
              />
              <div className="card-body text-center">
                <h5 className="card-title">{movie.title}</h5>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
  return (
    <div>
      <h1 className="h1">Trendy Movies </h1>

    </div>
  )
}

