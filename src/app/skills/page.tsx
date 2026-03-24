'use client';

import { useEffect, useState } from 'react';
import { getSkills, getMentors } from '@/lib/firebase/firestore';
import { Skill, Mentor } from '@/types';
import Link from 'next/link';
import { Layers, ArrowRight, User as UserIcon, BookOpen } from 'lucide-react';
import ProtectedRoute from '@/components/auth/ProtectedRoute';

export default function SkillsPage() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [mentors, setMentors] = useState<Record<string, Mentor>>({});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchSkillsAndMentors = async () => {
      try {
        const fetchedSkills = await getSkills();
        const fetchedMentorsList = await getMentors();
        
        const mentorMap: Record<string, Mentor> = {};
        fetchedMentorsList.forEach(m => {
          mentorMap[m.id] = m;
        });

        setSkills(fetchedSkills);
        setMentors(mentorMap);
      } catch (error) {
        console.error('Error fetching skills:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchSkillsAndMentors();
  }, []);

  return (
    <ProtectedRoute>
      <div className="pb-24">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">Skill <span className="gradient-text">Roadmaps</span></h1>
            <p className="text-xl text-gray-500 max-w-2xl">
              Choose your path, follow the steps designed by experts, and build your proof of work.
            </p>
          </div>

          {isLoading ? (
            <div className="flex items-center justify-center h-64">
              <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {skills.map((skill) => {
                const mentor = mentors[skill.mentorId];
                return (
                  <div key={skill.id} className="group glass-card flex flex-col h-full p-8 relative overflow-hidden cursor-pointer">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary-100 rounded-full blur-[50px] -z-10 group-hover:scale-150 transition-transform duration-700" />
                    
                    <div className="w-16 h-16 rounded-2xl bg-primary-50 flex items-center justify-center mb-6 border border-primary-100 shadow-sm relative z-10">
                      <Layers className="w-8 h-8 text-primary-600 group-hover:scale-110 transition-transform duration-300" />
                    </div>
                    
                    <h2 className="text-2xl font-extrabold text-gray-900 mb-3 relative z-10 group-hover:text-primary-600 transition-colors">{skill.name}</h2>
                    <p className="text-gray-600 mb-8 flex-grow leading-relaxed relative z-10">
                      {skill.description}
                    </p>
                    
                    <div className="mt-auto space-y-6 relative z-10">
                      <div className="flex items-center justify-between border-t border-gray-100 pt-5">
                        <div className="flex items-center gap-2 text-sm font-bold text-gray-500">
                          <BookOpen className="w-4 h-4 text-primary-400" />
                          <span>{skill.roadmapStages.length} Stages</span>
                        </div>
                        {mentor && (
                          <div className="flex items-center gap-2 text-sm font-bold text-gray-500">
                            <UserIcon className="w-4 h-4 text-secondary-400" />
                            <span>By {mentor.name}</span>
                          </div>
                        )}
                      </div>
                      
                      <Link 
                        href={`/skills/${skill.id}`}
                        className="w-full bg-white border border-gray-200 hover:border-primary-300 hover:bg-primary-50 text-gray-700 hover:text-primary-700 font-bold py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 shadow-sm"
                      >
                        View Curriculum
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>
                );
              })}
              
              {skills.length === 0 && (
                <div className="col-span-full py-12 text-center text-gray-500">
                  <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4">
                    <Layers className="w-8 h-8" />
                  </div>
                  <p className="text-lg">No skills found. Run the seed script to populate data.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </ProtectedRoute>
  );
}
