import { Search } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-100 py-12">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
        <div className="flex items-center gap-2 mb-4 md:mb-0">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <Search className="text-white w-5 h-5" />
          </div>
          <span className="font-bold text-slate-900">HR-Pulse</span>
        </div>
        <div className="text-slate-500 text-sm">
          © {new Date().getFullYear()} HR-Pulse. Construit avec Next.js & Azure.
        </div>
        <div className="flex gap-6 mt-4 md:mt-0">
          <a href="#" className="text-sm text-slate-600 hover:text-blue-600 transition">Contact</a>
          <a href="#" className="text-sm text-slate-600 hover:text-blue-600 transition">Mentions légales</a>
        </div>
      </div>
    </footer>
  );
}