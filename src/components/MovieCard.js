import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./MovieCard.css";

function MovieCard({ movie, hoverPreview }) {
  const [hover, setHover] = useState(false);

  return (
    <div
      className={`card h-100 shadow-sm movie-card ${hoverPreview ? "hoverable" : ""}`}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      <Link to={`/movie/${movie.id}`}>
        <img
          src={movie.poster}
          alt={movie.title}
          className="card-img-top"
          style={{ height: "300px", objectFit: "cover" }}
        />
        {hover && hoverPreview && (
          <div className="hover-overlay">
            <h5>{movie.title}</h5>
            <p>⭐ {movie.averageRating?.toFixed(1) || "No rating yet"}</p>
            <p className="hover-description">{movie.description}</p>
          </div>
        )}
      </Link>
    </div>
  );
}

export default MovieCard;
