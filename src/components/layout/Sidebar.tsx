'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Layers, Map, Trophy, Users, MessageSquare, User, LogOut } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { auth } from '@/lib/firebase/config';
import { signOut } from 'firebase/auth';

export default function Sidebar() {
  const pathname = usePathname();
  const { userData } = useAuth();

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const navLinks = [
    { name: 'Home', href: '/dashboard', icon: Home },
    { name: 'Skills', href: '/skills', icon: Layers },
    // { name: 'Roadmap', href: '/roadmap', icon: Map }, // Simplified to Skills page managing roadmaps
    { name: 'Projects', href: '/projects', icon: Map }, // Will map to a projects page or profile
    { name: 'Leaderboard', href: '/leaderboard', icon: Trophy },
    { name: 'Mentors', href: '/mentors', icon: Users },
    { name: 'Community', href: '/community', icon: MessageSquare },
    { name: 'Profile', href: '/profile', icon: User },
  ];

  return (
    <aside className="w-64 h-screen bg-white border-r border-gray-200 fixed left-0 top-0 flex flex-col z-40">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-600 to-secondary-600 flex items-center justify-center shadow-lg shadow-primary-500/30">
          <Layers className="w-6 h-6 text-white" />
        </div>
        <span className="font-extrabold text-xl text-gray-900 tracking-tight">Campus<span className="text-primary-600">Builder</span></span>
      </div>

      <div className="flex-1 overflow-y-auto py-4 px-4 space-y-1 scrollbar-hide">
        {navLinks.map((link) => {
          const Icon = link.icon;
          const isActive = pathname.startsWith(link.href);
          return (
            <Link
              key={link.name}
              href={link.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-2xl font-medium transition-all duration-200 group ${
                isActive 
                  ? 'bg-primary-50 text-primary-600 shadow-sm shadow-primary-100' 
                  : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <Icon className={`w-5 h-5 transition-transform group-hover:scale-110 ${isActive ? 'text-primary-600' : 'text-gray-500 group-hover:text-primary-500'}`} />
              {link.name}
            </Link>
          );
        })}
      </div>

      <div className="p-4 border-t border-gray-100">
        <button 
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 w-full rounded-2xl font-medium text-gray-500 hover:bg-red-50 hover:text-red-600 transition-all duration-200 group"
        >
          <LogOut className="w-5 h-5 text-gray-400 group-hover:text-red-500 transition-transform group-hover:-translate-x-1" />
          Log out
        </button>
      </div>
    </aside>
  );
}
