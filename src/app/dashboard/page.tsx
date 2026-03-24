'use client';

import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { useAuth } from '@/hooks/useAuth';
import { getSkills, getGlobalLeaderboard, getMentors } from '@/lib/firebase/firestore';
import { Skill, LeaderboardEntry, Mentor } from '@/types';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Map, Trophy, Target, Activity, ArrowRight, Sparkles, CheckCircle, Video, Star } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Dashboard() {
  const { userData, loading: authLoading } = useAuth();
  const [skills, setSkills] = useState<Skill[]>([]);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [mentors, setMentors] = useState<Record<string, Mentor>>({});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [fetchedSkills, fetchedLeaderboard, fetchedMentors] = await Promise.all([
          getSkills(),
          getGlobalLeaderboard(),
          getMentors()
        ]);
        
        setSkills(fetchedSkills);
        setLeaderboard(fetchedLeaderboard);
        
        const mentorMap: Record<string, Mentor> = {};
        fetchedMentors.forEach(m => {
          mentorMap[m.id] = m;
        });
        setMentors(mentorMap);
        
      } catch (error) {
        console.error('Failed to fetch dashboard data', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  const userRank = leaderboard.find(entry => entry.userId === userData?.id)?.rank || '-';
  const points = userData?.points || 0;

  if (authLoading || isLoading) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <ProtectedRoute>
      <div className="space-y-8 pb-12">
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Left Column */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Welcome Card — solid card per instructions */}
            <motion.section 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-8 sm:p-10 relative overflow-hidden"
            >
              <div className="relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary-50 text-primary-700 text-xs font-bold uppercase tracking-widest mb-6 border border-primary-100">
                  <Sparkles className="w-3.5 h-3.5" />
                  Your Skill Command Center
                </div>
                <h1 className="text-4xl sm:text-5xl font-extrabold mb-4 text-gray-900 tracking-tight">
                  Welcome back, <br className="hidden sm:block" />
                  <span className="gradient-text">{userData?.name}</span>
                </h1>
                <p className="text-gray-600 text-lg max-w-xl mb-8 leading-relaxed font-medium">
                  You are making great progress! Continue your journey to master high-income skills.
                </p>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100">
                    <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-1">Total XP</p>
                    <p className="text-2xl font-black text-gray-900">{points}</p>
                  </div>
                  <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100">
                    <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-1">Tasks Done</p>
                    <p className="text-2xl font-black text-gray-900">{userData?.completedTasks?.length || 0}</p>
                  </div>
                  <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100">
                    <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mb-1">Projects</p>
                    <p className="text-2xl font-black text-gray-900">{userData?.completedProjects?.length || 0}</p>
                  </div>
                  <div className="bg-primary-50 rounded-2xl p-4 border border-primary-100">
                    <p className="text-primary-700 text-xs font-bold uppercase tracking-widest mb-1">Global Rank</p>
                    <p className="text-2xl font-black text-primary-600">#{userRank}</p>
                  </div>
                </div>
              </div>
            </motion.section>

            {/* Active Roadmaps */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <div className="flex justify-between items-end mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-3 mb-1">
                    <Target className="w-6 h-6 text-primary-500" />
                    Active Learning Tracks
                  </h2>
                  <p className="text-gray-500 text-sm">Pick up where you left off</p>
                </div>
                <Link href="/skills" className="text-sm font-bold text-primary-600 hover:text-primary-700 transition-colors flex items-center gap-1 bg-primary-50 px-4 py-2 rounded-full">
                  Explore <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              
              {userData?.skillsInProgress && userData.skillsInProgress.length > 0 ? (
                <div className="grid sm:grid-cols-2 gap-5">
                  {userData.skillsInProgress.map(skillId => {
                    const skill = skills.find(s => s.id === skillId);
                    if (!skill) return null;
                    return (
                      <Link href={`/skills/${skill.id}/roadmap`} key={skill.id} className="group glass-card p-6 block">
                        <div className="flex items-center justify-between mb-4">
                          <div className="w-12 h-12 rounded-xl bg-primary-50 flex items-center justify-center text-primary-600 group-hover:scale-110 transition-transform">
                            <Map className="w-6 h-6" />
                          </div>
                          <span className="text-xs font-bold px-3 py-1 bg-green-50 text-green-700 rounded-full border border-green-100 flex items-center gap-1">
                            <CheckCircle className="w-3 h-3" /> In Progress
                          </span>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">{skill.name}</h3>
                        
                        <div className="mt-6 flex flex-col gap-2">
                          <div className="flex justify-between text-xs font-bold text-gray-500 uppercase tracking-wider">
                            <span>Level 3</span>
                            <span>Level 10</span>
                          </div>
                          <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden">
                            <div className="gradient-bg h-full rounded-full w-[30%]"></div>
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              ) : (
                <div className="glass-card border-dashed border-2 border-gray-200 p-12 text-center">
                  <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mx-auto mb-6 text-gray-400">
                    <Map className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Start your first roadmap</h3>
                  <p className="text-gray-500 mb-6 max-w-sm mx-auto text-sm">Begin building real skills by choosing a structured path tailored by mentors.</p>
                  <Link href="/skills" className="inline-flex items-center gap-2 gradient-bg hover:opacity-90 px-6 py-3 rounded-xl font-bold transition-all shadow-md shadow-primary-500/20">
                    Browse Skills
                  </Link>
                </div>
              )}
            </motion.section>

            {/* Mentor Highlight */}
            <motion.section
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-3 mb-6">
                <Star className="w-6 h-6 text-yellow-400" />
                Featured Mentor
              </h2>
              {Object.values(mentors)[0] ? (
                <div className="glass-card p-6 sm:p-8 flex flex-col sm:flex-row gap-8 items-center sm:items-start group relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-primary-50 rounded-full blur-[40px] -z-10 group-hover:scale-150 transition-transform duration-700" />
                  
                  <div className="w-32 h-32 rounded-2xl overflow-hidden shrink-0 shadow-lg border border-gray-100 relative">
                    <img src={Object.values(mentors)[0].photo} alt="Mentor" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Video className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <div className="flex-1 text-center sm:text-left">
                    <h3 className="text-2xl font-bold text-gray-900 mb-1">{Object.values(mentors)[0].name}</h3>
                    <p className="text-primary-600 font-medium mb-4">{Object.values(mentors)[0].skill} Expert</p>
                    <p className="text-gray-600 text-sm leading-relaxed mb-6">{Object.values(mentors)[0].bio}</p>
                    <Link href={`/mentors`} className="inline-block px-5 py-2.5 rounded-xl border border-gray-200 text-sm font-bold text-gray-700 hover:bg-gray-50 hover:border-gray-300 transition-all">
                      View Profile
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="glass-card p-8 text-center text-gray-500">No mentors found.</div>
              )}
            </motion.section>

          </div>

          {/* Right Sidebar Area */}
          <div className="space-y-8">
            
            {/* Leaderboard Snapshot */}
            <motion.section 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="glass-card p-6"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-yellow-500" />
                  Top Students
                </h2>
                <Link href="/leaderboard" className="text-xs font-bold text-primary-600 hover:underline">View All</Link>
              </div>
              
              <div className="space-y-3">
                {leaderboard.slice(0, 5).map((entry, idx) => {
                  const isCurrentUser = entry.userId === userData?.id;
                  return (
                    <div key={entry.userId} className={`flex items-center justify-between p-3 rounded-2xl transition-all ${isCurrentUser ? 'bg-primary-50 border border-primary-100' : 'hover:bg-gray-50'}`}>
                      <div className="flex items-center gap-3">
                        <span className={`w-6 text-center text-sm font-black ${idx === 0 ? 'text-yellow-500' : idx === 1 ? 'text-gray-400' : idx === 2 ? 'text-amber-600' : 'text-gray-500'}`}>
                          {idx + 1}
                        </span>
                        <div className="w-8 h-8 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center text-xs font-bold text-gray-700">
                          {isCurrentUser ? 'You' : 'U'}
                        </div>
                        <span className={`text-sm font-bold ${isCurrentUser ? 'text-primary-700' : 'text-gray-700'}`}>
                          {isCurrentUser ? 'You' : `Student ${entry.userId.slice(0,4)}`}
                        </span>
                      </div>
                      <span className="font-extrabold text-gray-900 text-sm">{entry.points} <span className="text-gray-400 font-medium">XP</span></span>
                    </div>
                  );
                })}
                {leaderboard.length === 0 && (
                  <p className="text-center text-gray-500 text-xs py-4">Leaderboard is empty</p>
                )}
              </div>
            </motion.section>

            {/* Activity Feed */}
            <motion.section 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="glass-card p-6"
            >
              <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                <Activity className="w-5 h-5 text-gray-400" />
                Live Feed
              </h2>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="w-1.5 bg-green-500 rounded-full shrink-0 my-1"></div>
                  <div>
                     <p className="text-sm font-medium text-gray-700"><span className="font-bold text-gray-900">Rohit</span> completed Level 5 in Graphic Design</p>
                     <p className="text-xs text-gray-500 mt-1 font-medium">2 hours ago</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-1.5 bg-primary-500 rounded-full shrink-0 my-1"></div>
                  <div>
                     <p className="text-sm font-medium text-gray-700"><span className="font-bold text-gray-900">Ananya</span> uploaded a Video Editing project</p>
                     <p className="text-xs text-gray-500 mt-1 font-medium">5 hours ago</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-1.5 bg-yellow-500 rounded-full shrink-0 my-1"></div>
                  <div>
                     <p className="text-sm font-medium text-gray-700"><span className="font-bold text-gray-900">Rahul</span> unlocked a new roadmap stage</p>
                     <p className="text-xs text-gray-500 mt-1 font-medium">1 day ago</p>
                  </div>
                </div>
              </div>
            </motion.section>

          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
