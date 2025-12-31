import MoviesList from "../components/MoviesList";

export default async function Home() {
  const api = process.env.NEXT_PUBLIC_MOVIE_API;
  const apiImage = process.env.NEXT_PUBLIC_IMAGE_API;
  const apiKey = process.env.MOVIE_API_KEY;

  const res = await fetch(
    `${api}/discover/movie?sort_by=popularity.desc&api_key=${apiKey}`,
    { cache: "no-store" }
  );

  const data = await res.json();

  return <MoviesList movies={data.results} apiImage={apiImage} />;
}
