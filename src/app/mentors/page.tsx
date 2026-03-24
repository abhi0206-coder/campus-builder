'use client';

import { useEffect, useState } from 'react';
import { getMentors } from '@/lib/firebase/firestore';
import { Mentor } from '@/types';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { Award, Users, Search, UserCheck } from 'lucide-react';
import Link from 'next/link';

export default function MentorsPage() {
  const [mentors, setMentors] = useState<Mentor[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    getMentors()
      .then(setMentors)
      .catch(console.error)
      .finally(() => setIsLoading(false));
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center">
        <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <ProtectedRoute>
      <div className="pb-24">
        <div className="max-w-7xl mx-auto">
          
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-gray-900 tracking-tight">Learn from <span className="gradient-text">the Best</span></h1>
            <p className="text-xl text-gray-500 max-w-2xl">
              Our roadmaps are curated and guided by industry professionals who have built real careers.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {mentors.map((mentor) => (
              <div key={mentor.id} className="glass-card overflow-hidden group flex flex-col h-full relative cursor-pointer">
                {/* Top Section */}
                <div className="bg-gradient-to-b from-primary-50/50 to-white p-8 flex flex-col items-center text-center border-b border-gray-100 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-b from-primary-100/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  <div className="w-32 h-32 rounded-3xl p-1 bg-gradient-to-br from-primary-200 to-secondary-200 mb-6 shadow-xl shadow-primary-200/50 group-hover:scale-105 transition-transform duration-500 relative z-10">
                    <div className="w-full h-full rounded-2xl overflow-hidden bg-white border border-white">
                      <img src={mentor.photo} alt={mentor.name} className="w-full h-full object-cover" />
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-extrabold mb-2 text-gray-900 relative z-10 group-hover:text-primary-600 transition-colors">{mentor.name}</h3>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-50 text-green-700 border border-green-200 rounded-full text-xs font-bold uppercase tracking-widest relative z-10 shadow-sm">
                    <UserCheck className="w-3.5 h-3.5" />
                    Verified
                  </div>
                </div>

                {/* Details Section */}
                <div className="p-8 flex-1 flex flex-col bg-white">
                  <div className="mb-6">
                    <p className="text-xs font-bold uppercase tracking-widest text-primary-600 mb-1">Specialization</p>
                    <p className="text-gray-900 font-bold text-lg">{mentor.skill}</p>
                  </div>
                  
                  <p className="text-gray-600 text-sm mb-8 leading-relaxed line-clamp-3">
                    {mentor.bio}
                  </p>

                  <div className="space-y-4 mb-8">
                    <div className="flex items-center gap-3 text-sm flex-wrap">
                      <div className="flex items-center gap-1.5 font-bold text-secondary-700 bg-secondary-50 border border-secondary-100 px-3 py-1.5 rounded-lg">
                        <Users className="w-4 h-4" />
                        {mentor.studentsGuided}+ Students
                      </div>
                    </div>
                    
                    <div className="space-y-2.5">
                      {mentor.achievements.map((ach, idx) => (
                        <div key={idx} className="flex items-start gap-3 text-sm font-medium text-gray-600 border border-gray-100 px-3 py-2 rounded-xl bg-gray-50">
                          <Award className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" />
                          <span>{ach}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Link 
                    href="/skills"
                    className="mt-auto block w-full text-center bg-white border border-gray-200 hover:border-primary-300 hover:bg-primary-50 text-gray-800 font-bold py-3 rounded-xl transition-all shadow-sm"
                  >
                    View {mentor.skill} Roadmaps
                  </Link>
                </div>
              </div>
            ))}

            {mentors.length === 0 && (
              <div className="col-span-full py-20 text-center">
                <Search className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                <h2 className="text-2xl font-bold mb-2">No Mentors Found</h2>
                <p className="text-gray-500">Run the seed script to add mock mentors.</p>
              </div>
            )}
          </div>

        </div>
      </div>
    </ProtectedRoute>
  );
}
