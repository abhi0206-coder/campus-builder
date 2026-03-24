'use client';

import { use, useEffect, useState } from 'react';
import { getSkillById, getMentorById } from '@/lib/firebase/firestore';
import { Skill, Mentor } from '@/types';
import Link from 'next/link';
import { Users, Award, Map, ArrowLeft, Play, ArrowRight, ShieldCheck } from 'lucide-react';
import ProtectedRoute from '@/components/auth/ProtectedRoute';

export default function SkillDetailPage({ params }: { params: Promise<{ id: string }> }) {
  // Read params using the new Next.js 15 `use()` hook for async params
  const { id } = use(params);

  const [skill, setSkill] = useState<Skill | null>(null);
  const [mentor, setMentor] = useState<Mentor | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const fetchedSkill = await getSkillById(id);
        if (fetchedSkill) {
          setSkill(fetchedSkill);
          const fetchedMentor = await getMentorById(fetchedSkill.mentorId);
          setMentor(fetchedMentor);
        }
      } catch (error) {
        console.error('Error fetching skill details:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, [id]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center">
        <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 text-gray-400 animate-pulse">Loading Roadmap...</p>
      </div>
    );
  }

  if (!skill) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">Skill not found</h2>
          <Link href="/skills" className="text-primary-400 hover:text-primary-300">Return to Skills</Link>
        </div>
      </div>
    );
  }

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background text-[#0F172A] selection:bg-primary-500/30">
        <div className="max-w-6xl mx-auto px-6 py-10">
          
          <Link href="/skills" className="inline-flex items-center gap-2 text-[#475569] hover:text-[#0F172A] transition-colors mb-10 font-medium">
            <ArrowLeft className="w-4 h-4" />
            Back to Skills
          </Link>

          {/* Heading */}
          <div className="mb-12">
            <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-[#0F172A]">{skill.name} Roadmap</h1>
            <p className="text-xl text-[#475569] max-w-3xl opacity-100">{skill.description}</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-10">
            {/* Left Column (Mentor Credibility Layer) */}
            <div className="lg:col-span-2 space-y-8">
              {mentor && (
                <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-3xl p-8 relative overflow-hidden shadow-sm opacity-100">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-primary-50 rounded-full blur-[80px] pointer-events-none" />
                  
                  <div className="flex items-center gap-2 text-primary-600 mb-6 font-bold uppercase tracking-wider text-sm">
                    <ShieldCheck className="w-5 h-5" />
                    Mentor Credibility Validated
                  </div>

                  <div className="flex flex-col md:flex-row gap-8 items-start mb-8 relative z-10">
                    <img 
                      src={mentor.photo} 
                      alt={mentor.name} 
                      className="w-32 h-32 rounded-2xl object-cover border-4 border-gray-100 shadow-md"
                    />
                    <div>
                      <h2 className="text-3xl font-extrabold mb-2 text-[#0F172A]">{mentor.name}</h2>
                      <p className="text-[#475569] text-lg mb-4 opacity-100 font-medium">{mentor.bio}</p>
                      <div className="flex flex-wrap items-center gap-4">
                        <div className="flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-xl text-sm font-bold border border-blue-100">
                          <Users className="w-4 h-4" />
                          <span>{mentor.studentsGuided}+ Students</span>
                        </div>
                        {mentor.achievements.slice(0, 2).map((achievement, i) => (
                          <div key={i} className="flex items-center gap-2 bg-yellow-50 text-yellow-700 px-4 py-2 rounded-xl text-sm font-bold border border-yellow-100">
                            <Award className="w-4 h-4" />
                            <span>{achievement}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Intro Video Embed */}
                  {mentor.introVideo && (
                    <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/10 bg-black shadow-2xl group">
                      <iframe 
                        className="w-full h-full"
                        src={mentor.introVideo} 
                        title="Mentor Introduction" 
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                        allowFullScreen
                      ></iframe>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Right Column (Action & Stats) */}
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-primary-600 to-secondary-600 border border-transparent rounded-3xl p-8 sticky top-8 shadow-xl opacity-100">
                <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center mb-6">
                  <Map className="w-8 h-8 text-[#FFFFFF]" />
                </div>
                <h3 className="text-2xl font-bold mb-2 text-[#FFFFFF]">Ready to start?</h3>
                <p className="mb-8 text-[rgba(255,255,255,0.9)] opacity-100 font-medium">Follow the exact roadmap steps to master {skill.name} and build your portfolio.</p>
                
                <div className="space-y-4 mb-8 text-[rgba(255,255,255,0.9)] font-medium">
                  <div className="flex items-center justify-between border-b border-white/20 pb-4">
                    <span>Stages</span>
                    <span className="font-bold text-[#FFFFFF]">{skill.roadmapStages.length}</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-white/20 pb-4">
                    <span>Total Tasks</span>
                    <span className="font-bold text-[#FFFFFF]">24+</span>
                  </div>
                  <div className="flex items-center justify-between pb-2">
                    <span>Projects Required</span>
                    <span className="font-bold text-[#FFFFFF]">3</span>
                  </div>
                </div>

                <Link 
                  href={`/skills/${skill.id}/roadmap`}
                  className="w-full bg-gradient-to-r from-primary-600 to-secondary-600 hover:from-primary-500 hover:to-secondary-500 text-white font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2 group shadow-lg shadow-primary-500/25"
                >
                  Start Roadmap Now
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
