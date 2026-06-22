// components/Sidebar.tsx
import Link from 'next/link';
import { Home, List, Sparkles, User, LogOut } from 'lucide-react';

export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-slate-950 border-r border-slate-800 text-slate-200 flex flex-col p-4">
      <div className="text-xl font-bold tracking-wider text-purple-500 mb-8 px-2 flex items-center gap-2">
        <span>🎬 ANIMEKAI</span>
      </div>
      <nav className="flex-1 space-y-2">
        <Link href="/" className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-slate-900 text-sm font-medium transition-all group">
          <Home className="w-5 h-5 text-slate-400 group-hover:text-purple-400" /> Discover
        </Link>
        <Link href="/watchlist" className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-slate-900 text-sm font-medium transition-all group">
          <List className="w-5 h-5 text-slate-400 group-hover:text-purple-400" /> My Watchlist
        </Link>
        <Link href="/recommendations" className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-slate-900 text-sm font-medium transition-all group">
          <Sparkles className="w-5 h-5 text-slate-400 group-hover:text-purple-400" /> Smart Feed
        </Link>
      </nav>
      <div className="pt-4 border-t border-slate-800">
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-red-950/30 text-red-400 text-sm font-medium transition-all">
          <LogOut className="w-5 h-5" /> Logout
        </button>
      </div>
    </aside>
  );
}