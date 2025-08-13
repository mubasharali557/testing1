
import React from 'react';
import { Link } from 'react-router-dom';

function Header() {
  return (
    <div>
      <nav className="flex justify-between items-center py-4 px-6 bg-yellow-400">
        {/* Logo */}
        <h1 className="text-2xl font-extrabold tracking-widest">Mubashar Shop</h1>

        {/* Nav Links */}
        <ul className="hidden md:flex gap-6 font-semibold text-sm">
          <li className="cursor-pointer hover:text-white">
            <Link to="/">Home</Link>
          </li>
          <li className="cursor-pointer hover:text-white">
            <Link to="/about">About</Link>
          </li>
          <li className="cursor-pointer hover:text-white">
            <Link to="/shop">Shop</Link>
          </li>
          <li className="cursor-pointer hover:text-white">
            <Link to="/contact">Contact</Link>
          </li>
        </ul>

        {/* Cart + Login */}
        <div className="flex items-center gap-4">
          {/* My Cart button */}
          <Link
            to="/cart"
            className="flex items-center gap-2 cursor-pointer hover:text-white"
          >
            <span className="text-1xl">My Cart</span>
            <span className="ml-1 inline-block text-xs bg-red-600 text-white rounded-full px-2">
              2
            </span>
          </Link>

          {/* Login Button */}
          <Link
            to="/login"
            className="text-1xl text-black hover:text-white font-semibold"
          >
            Login
          </Link>
        </div>
      </nav>
    </div>
  );
}

export default Header;
