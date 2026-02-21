
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="px-4 py-3 flex items-center justify-between bg-white/80 backdrop-blur-md sticky top-0 z-50">
      <h1 className="logo-font text-3xl text-indigo-600 font-bold select-none cursor-pointer">
        facepercy
      </h1>
      <div className="flex items-center space-x-5 text-gray-700">
        <button className="hover:text-indigo-600 transition">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </button>
        <button className="hover:text-indigo-600 transition">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </button>
      </div>
    </header>
  );
};

export default Header;
