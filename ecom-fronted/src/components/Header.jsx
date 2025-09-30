import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';

export default function Header() {
  const count = useSelector(state =>
    state.cart.items.reduce((s, i) => s + i.quantity, 0)
  );

  return (
    <header className="flex justify-between items-center px-6 py-4 border-b border-gray-300 bg-white shadow-sm">
      <Link to="/">
        <h2 className="text-2xl font-bold text-blue-600 hover:text-blue-700 transition duration-300">
          E-Com
        </h2>
      </Link>
      <div>
        <Link
          to="/cart"
          className="relative text-gray-700 font-medium hover:text-blue-600 transition duration-300"
        >
          Cart
          {count > 0 && (
            <span className="absolute -top-2 -right-4 bg-red-500 text-white text-xs font-bold rounded-full px-2 py-1">
              {count}
            </span>
          )}
        </Link>
      </div>
    </header>
  );
}
