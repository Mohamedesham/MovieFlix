// SSG

export const revalidate = false;

export default function About() {
  return (
    <div className="container py-5 text-white">
      <div className="row align-items-center">
        {/* Left Side - Image */}
        <div className="col-md-5 mb-4 mb-md-0">
          <img
            src="https://image.tmdb.org/t/p/w500/wwemzKWzjKYJFfCeiB57q3r4Bcm.png"
            alt="Movies Logo"
            className="img-fluid rounded shadow"
          />
        </div>

        {/* Right Side - Text */}
        <div className="col-md-7">
          <h1 className="mb-3">🎥 About MovieZone</h1>
          <p className="lead">
            Welcome to <strong>MovieZone</strong> — your go-to hub for exploring popular,
            trending, and top-rated films! Whether you're searching for classics or
            the latest blockbusters, MovieZone delivers everything in one place.
          </p>
          <p>
            Our website is built using <strong>Next.js</strong> for blazing-fast performance,
            with pages pre-rendered at build time using <strong>Static Site Generation (SSG)</strong>.
            You’ll enjoy quick loading times and smooth browsing on any device.
          </p>
          <p>
            Dive into our catalog, explore movie details, or download your favorites!
            This site uses data from <strong>The Movie Database (TMDB)</strong> API to keep
            everything up to date.
          </p>
          <a href="/" className="btn btn-primary mt-3">
            Back to Home
          </a>
        </div>
      </div>
    </div>
  );
}
