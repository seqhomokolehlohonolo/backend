import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Header.css";

function Header({ toggleSidebar, user, setUser }) {
  const [search, setSearch] = useState("");

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <header className="app-header">
      {/* Left: Hamburger + Logo */}
      <div className="header-left">
        <button className="hamburger-btn" onClick={toggleSidebar}>☰</button>
        <Link to="/" className="logo">🎬 MovieReview</Link>
      </div>

      {/* Center: Search Bar */}
      <div className="header-center">
        <input
          type="text"
          className="search-input"
          placeholder="Search movies..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Right: Navigation + User Options */}
      <div className="header-right">
        <nav className="header-nav">
          <Link to="/movies/trending">Trending</Link>
          <Link to="/movies/top-rated">Top Rated</Link>
          <Link to="/movies/new">New Releases</Link>
        </nav>

        <div className="user-options">
          {user ? (
            <>
              <span className="user-name">Hi, {user.name}</span>
            </>
          ) : (
            <>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
