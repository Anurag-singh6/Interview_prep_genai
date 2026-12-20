import { Link } from "react-router";
import "../style/not-found.scss";

const NotFound = () => {
  return (
    <main className="not-found">
      <div className="not-found__glow" aria-hidden="true" />

      <section className="not-found__content" aria-labelledby="not-found-title">
        <div className="not-found__art" aria-hidden="true">
          <span className="not-found__orbit not-found__orbit--one" />
          <span className="not-found__orbit not-found__orbit--two" />
          <span className="not-found__planet">
            <svg viewBox="0 0 96 96" fill="none">
              <path d="M22 35.5 48 21l26 14.5v29L48 79 22 64.5v-29Z" />
              <path d="m22.5 36 25.5 15 25.5-15M48 51v27.5M35 28.5l26 15" />
              <circle cx="39" cy="46" r="2" />
              <circle cx="57" cy="46" r="2" />
              <path d="M39 59c5 4 13 4 18 0" />
            </svg>
          </span>
          <span className="not-found__spark not-found__spark--one">✦</span>
          <span className="not-found__spark not-found__spark--two">✧</span>
          <span className="not-found__spark not-found__spark--three">·</span>
        </div>

        <p className="not-found__eyebrow">ERROR 404</p>
        <h1 id="not-found-title">Looks like you’re off the map.</h1>
        <p className="not-found__description">
          The page you’re looking for doesn’t exist or may have moved. Let’s get
          you back on track.
        </p>

        <Link className="not-found__home-link" to="/">
          <span aria-hidden="true">←</span>
          Back to home
        </Link>
      </section>
    </main>
  );
};

export default NotFound;