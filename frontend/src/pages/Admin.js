import React, { useState } from 'react';
import axios from 'axios';

function Admin() {
  const [token, setToken] = useState(localStorage.getItem('adminToken') || '');
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [isLoggedIn, setIsLoggedIn] = useState(!!token);
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const response = await axios.post('http://localhost:5000/api/auth/login', loginForm);
      const newToken = response.data.token;
      setToken(newToken);
      localStorage.setItem('adminToken', newToken);
      setIsLoggedIn(true);
      setLoginForm({ username: '', password: '' });
    } catch (err) {
      setError('Invalid credentials');
    }
  };

  const handleLogout = () => {
    setToken('');
    localStorage.removeItem('adminToken');
    setIsLoggedIn(false);
  };

  if (!isLoggedIn) {
    return (
      <div className="max-w-md mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold mb-8">Admin Login</h1>
        
        {error && (
          <div className="bg-red-600 p-4 rounded-lg mb-6">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="bg-gray-800 p-8 rounded-lg">
          <div className="mb-6">
            <label className="block mb-2">Username</label>
            <input
              type="text"
              value={loginForm.username}
              onChange={(e) => setLoginForm({ ...loginForm, username: e.target.value })}
              className="w-full bg-gray-700 px-4 py-2 rounded text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="mb-6">
            <label className="block mb-2">Password</label>
            <input
              type="password"
              value={loginForm.password}
              onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
              className="w-full bg-gray-700 px-4 py-2 rounded text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-500 px-8 py-3 rounded-lg hover:bg-blue-600 transition font-bold"
          >
            Login
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">Admin Panel</h1>
        <button
          onClick={handleLogout}
          className="bg-red-600 px-6 py-2 rounded-lg hover:bg-red-700 transition"
        >
          Logout
        </button>
      </div>

      <div className="bg-gray-800 p-8 rounded-lg">
        <p className="text-gray-400">Admin panel features coming soon...</p>
        <p className="text-gray-400 mt-4">You can manage projects and skills here.</p>
      </div>
    </div>
  );
}

export default Admin;
