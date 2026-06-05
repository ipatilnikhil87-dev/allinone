import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-6xl font-bold mb-4">Welcome to My Portfolio</h1>
        <p className="text-xl text-gray-400 mb-8">Full-stack Developer | Creative Problem Solver</p>
        <div className="flex gap-4 justify-center">
          <Link to="/projects" className="bg-blue-500 px-8 py-3 rounded-lg hover:bg-blue-600 transition">
            View My Work
          </Link>
          <Link to="/contact" className="bg-gray-700 px-8 py-3 rounded-lg hover:bg-gray-600 transition">
            Get in Touch
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;
