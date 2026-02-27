"use client";
import { Search } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center">
            <Search className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">
            HR-Pulse
          </span>
        </div>
        <div className="hidden md:flex gap-8 text-slate-600 font-medium">
          <a href="#features" className="hover:text-blue-600 transition">Fonctionnalités</a>
          <a href="#how-it-works" className="hover:text-blue-600 transition">Solution</a>
          <a href="#benefits" className="hover:text-blue-600 transition">Avantages</a>
        </div>
        <a href="auth/login" className="bg-slate-900 text-white px-6 py-2.5 rounded-full font-semibold hover:bg-slate-800 transition">
Login        </a>
      </div>
    </nav>
  );
}