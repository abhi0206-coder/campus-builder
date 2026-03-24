'use client';

import { useEffect, useState } from 'react';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { useAuth } from '@/hooks/useAuth';
import { getGlobalLeaderboard, getSkills } from '@/lib/firebase/firestore';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '@/lib/firebase/config';
import { LeaderboardEntry, Project, Skill } from '@/types';
import Link from 'next/link';
import { Trophy, CheckCircle, UploadCloud, FileCheck, Search, Star } from 'lucide-react';

export default function ProfilePage() {
  const { userData, loading } = useAuth();
  const [projects, setProjects] = useState<Project[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [rank, setRank] = useState<number | null>(null);
  const [fetchLoading, setFetchLoading] = useState(true);

  useEffect(() => {
    const fetchProfileData = async () => {
      if (!userData) return;
      try {
        const [board, allSkills] = await Promise.all([
          getGlobalLeaderboard(),
          getSkills()
        ]);
        
        const q = query(collection(db, 'projects'), where('userId', '==', userData.id));
        const projectSnap = await getDocs(q);
        const userProjects = projectSnap.docs.map(doc => doc.data() as Project);
        
        const userRank = board.find((r: LeaderboardEntry) => r.userId === userData.id)?.rank || null;
        
        setProjects(userProjects);
        setSkills(allSkills);
        setRank(userRank);
      } catch (error) {
        console.error('Error fetching profile data', error);
      } finally {
        setFetchLoading(false);
      }
    };
    if (!loading) fetchProfileData();
  }, [userData, loading]);

  if (loading || fetchLoading) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center">
        <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!userData) return null;

  return (
    <ProtectedRoute>
      <div className="pb-24">
        
        {/* Profile Header Block */}
        <div className="relative pt-12 pb-16 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-primary-50 to-transparent pointer-events-none" />
          <div className="absolute top-0 right-[10%] w-[500px] h-[500px] bg-primary-100/50 blur-[120px] rounded-full pointer-events-none" />
          
          <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center gap-8 md:items-end relative z-10 mt-10">
            <div className="w-36 h-36 rounded-full bg-gradient-to-br from-primary-200 to-secondary-200 p-1 shrink-0 shadow-xl shadow-primary-200/50">
              <div className="w-full h-full bg-white border border-white rounded-full flex items-center justify-center overflow-hidden">
                {userData.photo ? (
                  <img src={userData.photo} alt={userData.name} className="w-full h-full object-cover" />
                ) : (
                  <span className="text-5xl font-extrabold text-primary-600">{userData.name?.[0] || 'U'}</span>
                )}
              </div>
            </div>
            
             <div className="text-center md:text-left flex-1">
               <h1 className="text-4xl sm:text-5xl font-extrabold mb-3 text-gray-900 tracking-tight">{userData.name}</h1>
               <p className="text-gray-500 capitalize text-lg font-medium">{userData.college || 'Lifelong Learner'}</p>
             </div>

             <div className="flex gap-4">
               <div className="glass-card px-8 py-4 rounded-3xl text-center bg-white">
                 <p className="text-gray-400 text-[10px] sm:text-xs uppercase tracking-widest font-bold mb-1">Global Rank</p>
                 <p className="text-2xl sm:text-3xl font-extrabold text-primary-600">#{rank || '-'}</p>
               </div>
               <div className="glass-card px-8 py-4 rounded-3xl text-center bg-white">
                 <p className="text-gray-400 text-[10px] sm:text-xs uppercase tracking-widest font-bold mb-1">Total Points</p>
                 <p className="text-2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-primary-600 to-secondary-600">{userData.points}</p>
               </div>
             </div>
          </div>
        </div>

        {/* Portfolio Section */}
        <div className="max-w-6xl mx-auto px-6 pt-10">
          
          <div className="flex justify-between items-end mb-8 border-b border-gray-100 pb-4">
            <div>
              <h2 className="text-2xl font-bold flex items-center gap-3 text-gray-900">
                <Star className="w-6 h-6 text-yellow-500" />
                Proof of Work Portfolio
              </h2>
              <p className="text-gray-500 text-sm mt-1">Verified projects built during roadmaps.</p>
            </div>
            <Link 
              href="/projects/new"
              className="px-5 py-2.5 bg-gray-900 text-white text-sm font-bold rounded-xl hover:bg-black transition-colors flex items-center gap-2 shadow-md shadow-gray-200"
            >
              <UploadCloud className="w-4 h-4" />
              <span className="hidden sm:inline">Add Project</span>
            </Link>
          </div>

          {projects.length > 0 ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map(project => {
                const projSkill = skills.find(s => s.id === project.skillId);
                return (
                  <div key={project.id} className="glass-card rounded-[2.5rem] overflow-hidden group flex flex-col cursor-pointer bg-white relative hover:-translate-y-1 transition-transform border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-primary-100/50">
                    <div className="h-48 bg-gray-100 relative overflow-hidden">
                      {project.screenshotUrl ? (
                         <img src={project.screenshotUrl} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                      ) : (
                         <div className="w-full h-full flex flex-col items-center justify-center text-gray-400">
                           <FileCheck className="w-10 h-10 mb-2 opacity-30" />
                           <span className="text-xs uppercase font-bold tracking-widest text-gray-400">No Screenshot</span>
                         </div>
                      )}
                      
                      <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full text-xs font-bold border border-gray-100 text-gray-700 shadow-sm">
                        {projSkill?.name || 'Skill Project'}
                      </div>
                    </div>
                    
                    <div className="p-6 flex flex-col flex-1">
                      <h3 className="text-xl font-bold mb-2 text-gray-900 group-hover:text-primary-600 transition-colors">{project.title}</h3>
                      <p className="text-gray-500 text-sm mb-6 line-clamp-3 leading-relaxed">{project.description}</p>
                      
                      <div className="mt-auto pt-4 border-t border-gray-100 flex justify-between items-center">
                         <div className="flex items-center gap-1.5 px-3 py-1 bg-green-50 border border-green-200 text-green-700 rounded-lg text-xs font-bold">
                           <CheckCircle className="w-3.5 h-3.5" />
                           {project.status === 'reviewed' ? 'Reviewed' : 'Verified'}
                         </div>
                         <a 
                          href={project.projectLink} 
                          target="_blank" 
                          rel="noreferrer"
                          className="text-primary-600 hover:text-primary-700 hover:underline text-sm font-bold flex items-center gap-1"
                         >
                           View Live
                         </a>
                      </div>
                      
                      {project.mentorFeedback && (
                        <div className="mt-4 p-4 bg-primary-50 border border-primary-100 rounded-xl text-sm text-gray-700 italic flex gap-3 items-start shadow-sm">
                          <Star className="w-4 h-4 text-primary-400 shrink-0 mt-0.5" />
                          <span>"{project.mentorFeedback}" <span className="text-primary-400/80 font-bold block mt-1 text-xs uppercase tracking-widest not-italic">Mentor Feedback</span></span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="bg-white border-dashed border-2 border-gray-200 rounded-3xl p-12 text-center">
              <div className="w-20 h-20 bg-gray-50 rounded-2xl flex items-center justify-center mx-auto mb-6">
                 <Search className="w-10 h-10 text-gray-400" />
              </div>
              <h3 className="text-xl font-bold mb-2 text-gray-900">No projects yet.</h3>
              <p className="text-gray-500 max-w-sm mx-auto mb-8 text-sm">
                Your portfolio is empty. Complete tasks in your roadmap and submit your first project to stand out.
              </p>
              <Link 
                href="/projects/new"
                className="btn-primary"
              >
                Submit a Project
              </Link>
            </div>
          )}

        </div>
      </div>
    </ProtectedRoute>
  );
}
