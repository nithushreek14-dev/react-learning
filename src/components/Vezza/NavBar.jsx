import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "./NavBar.css";

const Navbar = () => {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/search?q=${search}`);
      setSearch("");
    }
  };


  

  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="logo">Vezza</div>

      {/* Navigation Links */}
      <div className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact">Contact</NavLink>
        <NavLink to="/signup">Sign Up</NavLink>
      </div>

      {/* Search bar */}
      <form onSubmit={handleSearch} className="search-box">
        <input
          type="text"
          placeholder="What are you looking for?"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button type="submit" className="search-icon">🔍</button>
      </form>
    </nav>
  );
};



export default Navbar;