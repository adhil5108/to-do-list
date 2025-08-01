import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

function Navbar() {
  return (
    <nav className="navbar navbar-dark bg-dark px-4 py-2">
      <span className="navbar-brand mb-0 h1">📝 To-Do List</span>

      <button className="btn btn-outline-light">
        Home
      </button>
    </nav>
  );
}

export default Navbar;


