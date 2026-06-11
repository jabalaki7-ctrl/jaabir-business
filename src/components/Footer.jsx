import React from "react";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 pt-12 pb-6 border-t border-slate-900 mt-auto">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-xl font-bold text-white mb-4">JabirTech</h3>
          <p className="text-sm">Providing high-quality innovative software and digital design solutions.</p>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Useful Links</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-blue-400 transition">Home</Link></li>
            <li><Link to="/services" className="hover:text-blue-400 transition">Services</Link></li>
            <li><Link to="/about" className="hover:text-blue-400 transition">About</Link></li>
            <li><Link to="/contact" className="hover:text-blue-400 transition">Contact</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Connect With Us</h3>
          <div className="flex flex-col space-y-2 text-sm">
            <a href="#" className="hover:text-blue-500 flex items-center gap-2 transition">🌐 Facebook</a>
            <a href="#" className="hover:text-blue-400 flex items-center gap-2 transition">🔗 LinkedIn</a>
            <a href="#" className="hover:text-cyan-400 flex items-center gap-2 transition">🐦 Twitter</a>
          </div>
        </div>
      </div>
      <div className="text-center text-xs text-slate-600 mt-10 pt-6 border-t border-slate-900">
        © 2026 JabirTech. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;