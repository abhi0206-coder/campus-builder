'use client';

import { useEffect, useState } from 'react';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { getGlobalLeaderboard, getSkills } from '@/lib/firebase/firestore';
import { LeaderboardEntry, Skill } from '@/types';
import { Trophy, Medal, Crown, ShieldAlert } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

export default function LeaderboardPage() {
  const { userData } = useAuth();
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'global' | string>('global');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [fetchedLeaderboard, fetchedSkills] = await Promise.all([
          getGlobalLeaderboard(),
          getSkills()
        ]);
        setLeaderboard(fetchedLeaderboard);
        setSkills(fetchedSkills);
      } catch (error) {
        console.error('Failed to fetch leaderboard:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  // Very basic mock behavior for skill tabs - ideally you'd query per skill or filter.
  // We'll just filter global leaderboard by users who have the skill in `skillsInProgress`.
  // Since we only store `LeaderboardEntry[]` from users, we'll keep it simple for MVP.

  return (
    <ProtectedRoute>
      <div className="pb-24">
        
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="w-20 h-20 bg-gradient-to-br from-yellow-100 to-amber-200 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-sm border border-yellow-200">
              <Trophy className="w-10 h-10 text-yellow-600" />
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-gray-900 tracking-tight">Top <span className="gradient-text">Builders</span></h1>
            <p className="text-xl text-gray-500 max-w-2xl mx-auto">
              Compete with peers, complete tasks, and submit projects to climb the ranks.
            </p>
          </div>

          {/* Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-10 border-b border-gray-100 pb-6">
            <button
              onClick={() => setActiveTab('global')}
              className={`px-6 py-2.5 rounded-full font-bold transition-all text-sm ${
                activeTab === 'global' 
                ? 'bg-primary-50 text-primary-700 border border-primary-200 shadow-sm' 
                : 'bg-white text-gray-500 hover:bg-gray-50 border border-transparent'
              }`}
            >
              Global Rank
            </button>
            {skills.map(skill => (
              <button
                key={skill.id}
                onClick={() => setActiveTab(skill.id)}
                className={`px-6 py-2.5 rounded-full font-bold transition-all text-sm ${
                  activeTab === skill.id 
                  ? 'bg-secondary-50 text-secondary-700 border border-secondary-200 shadow-sm' 
                  : 'bg-white text-gray-500 hover:bg-gray-50 border border-transparent'
                }`}
              >
                {skill.name}
              </button>
            ))}
          </div>

          {/* Leaderboard Table / List */}
          <div className="glass-panel p-6 md:p-8 rounded-[2.5rem] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary-100/50 rounded-full blur-[80px] pointer-events-none -translate-y-1/2 translate-x-1/2" />
            
            <div className="hidden md:grid grid-cols-12 gap-4 px-8 py-3 bg-gray-50 rounded-2xl border border-gray-100 text-xs font-bold uppercase tracking-widest text-gray-500 mb-4 relative z-10">
              <div className="col-span-1 text-center">Rank</div>
              <div className="col-span-5">Student</div>
              <div className="col-span-3 text-center">Projects</div>
              <div className="col-span-3 text-right">Points</div>
            </div>

            <div className="space-y-4 relative z-10">
              {leaderboard.map((entry, index) => {
                const isCurrentUser = userData?.id === entry.userId;
                let RankIcon = null;
                if (index === 0) RankIcon = <Crown className="w-6 h-6 text-yellow-500 drop-shadow-sm" />;
                else if (index === 1) RankIcon = <Medal className="w-5 h-5 text-gray-400" />;
                else if (index === 2) RankIcon = <Medal className="w-5 h-5 text-amber-700" />;

                return (
                  <div 
                    key={entry.userId} 
                    className={`glass-card grid grid-cols-12 gap-4 px-6 md:px-8 py-4 md:py-5 items-center rounded-[1.5rem] transition-all bg-white hover:bg-gray-50/50 ${
                      isCurrentUser ? 'border-2 border-primary-200 shadow-md bg-primary-50/10' : 'border border-gray-100'
                    }`}
                  >
                    <div className="col-span-2 md:col-span-1 flex justify-center">
                      {RankIcon ? RankIcon : <span className="font-bold text-gray-400">#{index + 1}</span>}
                    </div>
                    
                    <div className="col-span-7 md:col-span-5 flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary-50 flex items-center justify-center shrink-0 border border-primary-100 text-primary-700">
                        {isCurrentUser && userData.photo ? (
                          <img src={userData.photo} alt="P" className="w-full h-full rounded-full object-cover" />
                        ) : (
                          <span className="font-extrabold text-sm">{isCurrentUser ? userData.name[0] : 'U'}</span>
                        )}
                      </div>
                      <div>
                        <p className={`font-extrabold ${isCurrentUser ? 'text-primary-600' : 'text-gray-900'}`}>
                          {isCurrentUser ? userData.name : `Student ${entry.userId.slice(0,4)}`}
                        </p>
                        {isCurrentUser && <span className="text-[10px] uppercase tracking-widest bg-primary-100 text-primary-700 px-2 py-0.5 rounded font-bold ml-2 hidden md:inline-block">You</span>}
                      </div>
                    </div>

                    <div className="hidden md:flex col-span-3 items-center justify-center">
                      <div className="bg-gray-50 px-4 py-1.5 rounded-lg text-sm font-bold border border-gray-200 text-gray-700">
                        {isCurrentUser ? userData.completedProjects.length : Math.floor(entry.points / 100)}
                      </div>
                    </div>

                    <div className="col-span-3 text-right">
                      <span className="font-black text-xl md:text-2xl text-transparent bg-clip-text bg-gradient-to-br from-primary-600 to-secondary-600">
                        {entry.points}
                      </span>
                      <span className="text-xs font-bold text-gray-400 ml-1">XP</span>
                    </div>
                  </div>
                );
              })}

              {leaderboard.length === 0 && (
                <div className="px-8 py-16 text-center text-gray-500">
                  <ShieldAlert className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>No active users on this leaderboard yet.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
