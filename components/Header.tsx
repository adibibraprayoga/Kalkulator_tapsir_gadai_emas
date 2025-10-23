
import React from 'react';

const GoldIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="w-10 h-10 text-yellow-500"
  >
    <path
      fillRule="evenodd"
      d="M4.5 3.75a3 3 0 00-3 3v10.5a3 3 0 003 3h15a3 3 0 003-3V6.75a3 3 0 00-3-3h-15zm4.125 3a.75.75 0 000 1.5h6.75a.75.75 0 000-1.5h-6.75zm0 3.75a.75.75 0 000 1.5h6.75a.75.75 0 000-1.5h-6.75zm0 3.75a.75.75 0 000 1.5h6.75a.75.75 0 000-1.5h-6.75z"
      clipRule="evenodd"
    />
  </svg>
);


const Header: React.FC = () => {
  return (
    <header className="text-center">
      <div className="flex items-center justify-center gap-3">
        <GoldIcon />
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
          Kalkulator Gadai Emas
        </h1>
      </div>
      <p className="mt-2 text-md text-emerald-600 dark:text-emerald-400 font-semibold">
        Pegadaian Syariah
      </p>
    </header>
  );
};

export default Header;
