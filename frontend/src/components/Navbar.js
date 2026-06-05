import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav className="bg-gray-800 shadow-lg sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-blue-500">
          Portfolio
        </Link>
        <div className="flex gap-6">
          <Link to="/" className="hover:text-blue-500 transition">
            Home
          </Link>
          <Link to="/about" className="hover:text-blue-500 transition">
            About
          </Link>
          <Link to="/projects" className="hover:text-blue-500 transition">
            Projects
          </Link>
          <Link to="/contact" className="hover:text-blue-500 transition">
            Contact
          </Link>
          <Link to="/admin" className="hover:text-blue-500 transition">
            Admin
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
