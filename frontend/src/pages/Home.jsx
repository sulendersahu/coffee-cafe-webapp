import React from 'react';
import { Link } from 'react-router-dom';

const HeroSVG = ()=> (
  <div className="w-full md:w-1/2">
    <svg viewBox="0 0 120 80" className="w-full h-48 md:h-64">
      <defs>
        <linearGradient id="g" x1="0" x2="1">
          <stop offset="0%" stopColor="#fef3c7"/><stop offset="100%" stopColor="#ffe4c7"/>
        </linearGradient>
      </defs>
      <rect rx="10" width="100%" height="100%" fill="url(#g)"></rect>
      <g transform="translate(8,14)">
        <ellipse cx="40" cy="40" rx="18" ry="10" fill="#fff4e6" />
        <rect x="28" y="8" width="28" height="32" rx="6" fill="#6b2e1f" />
        <g className="animate-bounce">
          <circle cx="56" cy="8" r="3" fill="#ffd484"/>
        </g>
      </g>
    </svg>
  </div>
);

export default function Home(){
  return (
    <div className="grid md:grid-cols-2 gap-6 items-center">
      <div>
        <h1 className="text-4xl md:text-5xl font-extrabold brand">Welcome to Coffee Cafe</h1>
        <p className="mt-4 text-gray-600">Order your favorite coffee online. Quick pickup or delivery. Fresh beans, warm smiles.</p>
        <div className="mt-6 flex gap-3">
          <Link to="/menu" className="px-5 py-3 bg-amber-400 text-white rounded shadow">Order Now</Link>
          <Link to="/menu" className="px-5 py-3 border rounded">See Menu</Link>
        </div>
        <div className="mt-8 grid grid-cols-3 gap-2">
          <div className="p-3 glass rounded text-center">
            <div className="text-sm font-semibold">Fast Pickup</div>
          </div>
          <div className="p-3 glass rounded text-center">
            <div className="text-sm font-semibold">Fresh Beans</div>
          </div>
          <div className="p-3 glass rounded text-center">
            <div className="text-sm font-semibold">Secure Pay</div>
          </div>
        </div>
      </div>
      <div className="flex justify-center"><HeroSVG/></div>
    </div>
  )
}
