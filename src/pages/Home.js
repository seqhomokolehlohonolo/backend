import React, { useEffect, useState, useRef } from "react";
import API from "../api";
import MovieCard from "../components/MovieCard";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home({ user }) {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  const popularRef = useRef(null);
  const trendingRef = useRef(null);
  const topRatedRef = useRef(null);
  const newReleasesRef = useRef(null);

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const res = await API.get("/movies");
        console.log("🎬 Movies fetched:", res.data);

        if (Array.isArray(res.data)) {
          setMovies(res.data);
        } else if (res.data.movies && Array.isArray(res.data.movies)) {
          setMovies(res.data.movies);
        } else {
          console.warn("Unexpected response format:", res.data);
          setMovies([]);
        }
      } catch (err) {
        console.error("❌ Error fetching movies:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  const scrollRow = (ref, direction) => {
    if (ref.current) {
      const scrollAmount = 400;
      ref.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const trending = movies.filter((m) => m.rating >= 4);
  const topRated = movies.filter((m) => m.averageRating >= 4.5);
  const newReleases = movies.filter((m) => Number(m.year) >= 2023);

  const heroMovie = movies[0];

  return (
    <div className="home-container">
      {/* ✅ Top-right login/register buttons */}
      {!user && (
        <div className="top-auth-buttons">
          <Link to="/login" className="btn btn-login">
            Login
          </Link>
          <Link to="/register" className="btn btn-register">
            Register
          </Link>
        </div>
      )}

      {/* Hero Banner */}
      {heroMovie && (
        <div
          className="hero-banner"
          style={{
            backgroundImage: heroMovie.poster
              ? `url(${heroMovie.poster})`
              : `url("https://via.placeholder.com/1200x600?text=No+Poster")`,
          }}
        >
          <div className="hero-overlay">
            <h1 className="hero-title">{heroMovie.title}</h1>
            <p className="hero-description">
              {heroMovie.description || "No description available."}
            </p>
          </div>
        </div>
      )}

      {/* Popular Movies */}
      <div className="section">
        <h2>🎬 Popular Movies</h2>
        {loading ? (
          <p className="loading">Loading movies...</p>
        ) : (
          <div className="slider-wrapper">
            <button
              className="scroll-btn left"
              onClick={() => scrollRow(popularRef, "left")}
            >
              <ChevronLeft size={32} />
            </button>
            <div className="movie-row" ref={popularRef}>
              {movies.length > 0 ? (
                movies.map((movie) => (
                  <MovieCard key={movie.id || movie.title} movie={movie} />
                ))
              ) : (
                <p className="loading">No movies found.</p>
              )}
            </div>
            <button
              className="scroll-btn right"
              onClick={() => scrollRow(popularRef, "right")}
            >
              <ChevronRight size={32} />
            </button>
          </div>
        )}
      </div>

      {/* Trending */}
      <div className="section">
        <h2>🔥 Trending</h2>
        <div className="slider-wrapper">
          <button
            className="scroll-btn left"
            onClick={() => scrollRow(trendingRef, "left")}
          >
            <ChevronLeft size={32} />
          </button>
          <div className="movie-row" ref={trendingRef}>
            {trending.length > 0 ? (
              trending.map((movie) => (
                <MovieCard key={movie.id || movie.title} movie={movie} />
              ))
            ) : (
              <p className="loading">No trending movies yet.</p>
            )}
          </div>
          <button
            className="scroll-btn right"
            onClick={() => scrollRow(trendingRef, "right")}
          >
            <ChevronRight size={32} />
          </button>
        </div>
      </div>

      {/* Top Rated */}
      <div className="section">
        <h2>⭐ Top Rated</h2>
        <div className="slider-wrapper">
          <button
            className="scroll-btn left"
            onClick={() => scrollRow(topRatedRef, "left")}
          >
            <ChevronLeft size={32} />
          </button>
          <div className="movie-row" ref={topRatedRef}>
            {topRated.length > 0 ? (
              topRated.map((movie) => (
                <MovieCard key={movie.id || movie.title} movie={movie} />
              ))
            ) : (
              <p className="loading">No top-rated movies yet.</p>
            )}
          </div>
          <button
            className="scroll-btn right"
            onClick={() => scrollRow(topRatedRef, "right")}
          >
            <ChevronRight size={32} />
          </button>
        </div>
      </div>

      {/* New Releases */}
      <div className="section">
        <h2>🆕 New Releases</h2>
        <div className="slider-wrapper">
          <button
            className="scroll-btn left"
            onClick={() => scrollRow(newReleasesRef, "left")}
          >
            <ChevronLeft size={32} />
          </button>
          <div className="movie-row" ref={newReleasesRef}>
            {newReleases.length > 0 ? (
              newReleases.map((movie) => (
                <MovieCard key={movie.id || movie.title} movie={movie} />
              ))
            ) : (
              <p className="loading">No new releases yet.</p>
            )}
          </div>
          <button
            className="scroll-btn right"
            onClick={() => scrollRow(newReleasesRef, "right")}
          >
            <ChevronRight size={32} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default Home;
