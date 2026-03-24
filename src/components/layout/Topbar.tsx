'use client';

import { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Bell, Search } from 'lucide-react';

export default function Topbar() {
  const { userData } = useAuth();
  const [imageError, setImageError] = useState(false);

  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 lg:px-8 sticky top-0 z-30 shadow-sm">
      <div className="flex-1 max-w-md">
        <div className="relative group">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-primary-600 transition-colors" />
          <input
            type="text"
            placeholder="Search skills, mentors, or students..."
            className="w-full bg-gray-50 border border-gray-200 rounded-xl py-2.5 pl-10 pr-4 text-sm font-medium focus:ring-2 focus:ring-primary-200 focus:border-primary-300 focus:bg-white transition-all outline-none text-gray-800 placeholder:text-gray-400"
          />
        </div>
      </div>

      <div className="flex items-center gap-4 ml-6">
        <button className="relative p-2 text-gray-400 hover:text-primary-600 transition-colors rounded-xl hover:bg-primary-50">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
        </button>

        <div className="flex items-center gap-3 pl-4 border-l border-gray-200 cursor-pointer group">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-bold text-gray-900 leading-tight">{userData?.name || 'Loading...'}</p>
            <p className="text-xs font-semibold text-primary-600">{userData?.points || 0} XP</p>
          </div>
          <div className="w-9 h-9 rounded-xl gradient-bg flex items-center justify-center overflow-hidden shadow-sm group-hover:shadow-md group-hover:scale-105 transition-all">
            {userData?.photo && !imageError ? (
              <img 
                src={userData.photo} 
                alt={userData?.name} 
                className="w-full h-full object-cover" 
                onError={() => setImageError(true)}
              />
            ) : (
              <span className="font-bold text-white text-sm">{userData?.name?.[0]?.toUpperCase() || 'U'}</span>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
