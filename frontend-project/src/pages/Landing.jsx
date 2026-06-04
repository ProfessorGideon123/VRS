import React from 'react';
import { Link } from 'react-router-dom';

const Landing = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-900 via-primary-800 to-primary-700 flex flex-col">
      <div className="flex-1 flex items-center justify-center px-4">
        <div className="text-center max-w-2xl">
          <div className="w-20 h-20 bg-white/10 backdrop-blur rounded-2xl flex items-center justify-center mx-auto mb-8">
            <span className="text-white font-bold text-3xl">DE</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            DAB Enterprise Ltd
          </h1>
          <p className="text-primary-200 text-lg mb-8">
            Business Web Solution — Sales Record Management System
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link to="/login" className="px-6 py-3 bg-white text-primary-700 rounded-lg font-semibold hover:bg-primary-50 transition-colors">
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Landing;
