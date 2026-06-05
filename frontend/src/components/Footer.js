import React from 'react';

function Footer() {
  return (
    <footer className="bg-gray-800 text-center py-6 mt-12">
      <div className="max-w-6xl mx-auto">
        <p>&copy; 2024 My Portfolio. All rights reserved.</p>
        <div className="flex justify-center gap-4 mt-4">
          <a href="#" className="hover:text-blue-500 transition">
            GitHub
          </a>
          <a href="#" className="hover:text-blue-500 transition">
            LinkedIn
          </a>
          <a href="#" className="hover:text-blue-500 transition">
            Twitter
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
