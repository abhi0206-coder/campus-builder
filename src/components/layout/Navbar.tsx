'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { Map, Home, Layers, Trophy, Users, User, MessageSquare } from 'lucide-react';

export default function Navbar() {
  const { user } = useAuth();
  const pathname = usePathname();

  // Hide on auth pages or landing page (landing page has its own transparent nav)
  if (!user || pathname === '/' || pathname === '/login' || pathname === '/signup') {
    return null;
  }

  const navLinks = [
    { name: 'Dashboard', href: '/dashboard', icon: Home },
    { name: 'Roadmaps', href: '/skills', icon: Layers },
    { name: 'Leaderboard', href: '/leaderboard', icon: Trophy },
    { name: 'Mentors', href: '/mentors', icon: Users },
    { name: 'Community', href: '/community', icon: MessageSquare },
    { name: 'Profile', href: '/profile', icon: User },
  ];

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/50 backdrop-blur-xl border-b border-white/10 h-16 flex items-center hidden md:flex">
        <div className="max-w-7xl mx-auto px-6 w-full flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center">
              <Map className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg tracking-tight text-white hidden lg:block">Campus Builder</span>
          </Link>

          <div className="flex items-center gap-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = pathname.startsWith(link.href) && (link.href !== '/' || pathname === '/');
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    isActive 
                      ? 'bg-white/10 text-white' 
                      : 'text-gray-400 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-primary-400' : ''}`} />
                  {link.name}
                </Link>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Mobile Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-xl border-t border-white/10 pb-env-bottom md:hidden">
        <div className="flex items-center justify-around h-16 px-2">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = pathname.startsWith(link.href);
            return (
              <Link
                key={link.name}
                href={link.href}
                className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${
                  isActive ? 'text-primary-400' : 'text-gray-500 hover:text-gray-300'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[10px] font-medium">{link.name}</span>
              </Link>
            );
          })}
        </div>
      </nav>
      {/* Spacer for mobile bottom nav */}
      <div className="h-16 md:hidden"></div>
      {/* Spacer for desktop top nav */}
      <div className="h-16 hidden md:block"></div>
    </>
  );
}
