import React, { useState } from "react";
import { NavLink } from "react-router-dom";

function Navbar({ darkMode, toggleDarkMode }) {
  const [isOpen, setIsOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    isActive
      ? "text-blue-400 font-bold border-b-2 border-blue-400 pb-1"
      : "text-slate-300 hover:text-white transition duration-200";

  const mobileLinkClass = ({ isActive }) =>
    isActive
      ? "block bg-slate-800 text-blue-400 font-bold px-3 py-2 rounded"
      : "block text-slate-300 hover:bg-slate-700 hover:text-white px-3 py-2 rounded";

  return (
    <nav className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo - Waxaa loo saxay Tailwind v4 */}
          <div className="shrink-0">
            <span className="text-2xl font-extrabold bg-linear-to-r from-green-700 to-cyan-500 bg-clip-text text-transparent">
              JabirTech
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <NavLink to="/" className={linkClass}>Home</NavLink>
            <NavLink to="/services" className={linkClass}>Services</NavLink>
            <NavLink to="/about" className={linkClass}>About</NavLink>
            <NavLink to="/contact" className={linkClass}>Contact</NavLink>
            
            {/* Dark Mode Toggle */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-full bg-slate-800 text-yellow-400 hover:bg-slate-700 transition cursor-pointer"
            >
              {darkMode ? "☀️ Light" : "🌙 Dark"}
            </button>
          </div>

          {/* Mobile menu button & Dark Mode */}
          <div className="md:hidden flex items-center space-x-4">
            <button
              onClick={toggleDarkMode}
              className="p-1.5 rounded-full bg-slate-800 text-yellow-400 text-sm"
            >
              {darkMode ? "☀️" : "🌙"}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-400 hover:text-white focus:outline-none"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-slate-900 border-t border-slate-700 px-2 pt-2 pb-4 space-y-1">
          <NavLink to="/" onClick={() => setIsOpen(false)} className={mobileLinkClass}>Home</NavLink>
          <NavLink to="/services" onClick={() => setIsOpen(false)} className={mobileLinkClass}>Services</NavLink>
          <NavLink to="/about" onClick={() => setIsOpen(false)} className={mobileLinkClass}>About</NavLink>
          <NavLink to="/contact" onClick={() => setIsOpen(false)} className={mobileLinkClass}>Contact</NavLink>
        </div>
      )}
    </nav>
  );
}

export default Navbar;