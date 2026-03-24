'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { submitProject, getSkills } from '@/lib/firebase/firestore';
import { useRouter } from 'next/navigation';
import { Skill } from '@/types';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { UploadCloud, Link as LinkIcon, Send, Compass } from 'lucide-react';
import Link from 'next/link';

export default function ProjectBuilderPage() {
  const { userData } = useAuth();
  const router = useRouter();

  const [skills, setSkills] = useState<Skill[]>([]);
  const [skillId, setSkillId] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [projectLink, setProjectLink] = useState('');
  const [screenshotUrl, setScreenshotUrl] = useState('');
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    // Fetch skills to populate dropdown
    getSkills().then(setSkills).catch(err => console.error(err));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userData) return;
    setIsSubmitting(true);
    setError('');

    try {
      if (!skillId) throw new Error("Please select a skill track.");
      
      const newProject = {
        id: '', // Generated in firestore
        userId: userData.id,
        skillId,
        title,
        description,
        projectLink,
        screenshotUrl,
        status: 'submitted' as const,
        pointsEarned: 100 // Flat reward for MVP projects
      };

      await submitProject(newProject);
      router.push('/profile');
    } catch (err: any) {
      setError(err.message || 'Failed to submit project');
      setIsSubmitting(false);
    }
  };

  return (
    <ProtectedRoute>
      <div className="pb-24 pt-12">
        <div className="max-w-3xl mx-auto px-6">
          
          <div className="mb-10 text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-primary-100 to-secondary-100 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-sm border border-primary-200">
              <UploadCloud className="w-10 h-10 text-primary-600" />
            </div>
            <h1 className="text-4xl font-extrabold text-gray-900 mb-3 tracking-tight">Submit Your <span className="gradient-text">Project</span></h1>
            <p className="text-lg text-gray-500 max-w-lg mx-auto">Validate your skills and add to your proof-of-work portfolio.</p>
          </div>

          <div className="glass-card rounded-[2.5rem] p-8 md:p-10 shadow-xl shadow-gray-200/50 relative overflow-hidden bg-white">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary-50 rounded-full blur-[80px] pointer-events-none -translate-y-1/2 translate-x-1/2" />

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl mb-6 text-sm flex items-center gap-2 font-medium">
                <span>{error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
              {/* Skill Track Selection */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Skill Track <span className="text-red-500">*</span></label>
                <select 
                  value={skillId}
                  onChange={e => setSkillId(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 text-gray-900 focus:ring-2 focus:ring-primary-300 focus:border-primary-300 transition-all appearance-none outline-none font-medium shadow-sm"
                  required
                >
                  <option value="" disabled>Select the skill this project belongs to...</option>
                  {skills.map(s => (
                    <option key={s.id} value={s.id}>{s.name}</option>
                  ))}
                </select>
              </div>

              {/* Title */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Project Title <span className="text-red-500">*</span></label>
                <input 
                  type="text"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  placeholder="e.g., Cinematic Travel Vlog"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 text-gray-900 focus:ring-2 focus:ring-primary-300 focus:border-primary-300 outline-none transition-all placeholder:text-gray-400 font-medium shadow-sm"
                  required
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Description <span className="text-red-500">*</span></label>
                <textarea 
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  placeholder="Describe your role, what you learned, and the tools you used."
                  rows={4}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 text-gray-900 focus:ring-2 focus:ring-primary-300 focus:border-primary-300 outline-none transition-all placeholder:text-gray-400 resize-none font-medium shadow-sm"
                  required
                />
              </div>

              {/* Links */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Project Link <span className="text-red-500">*</span></label>
                  <div className="relative shadow-sm rounded-xl">
                    <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input 
                      type="url"
                      value={projectLink}
                      onChange={e => setProjectLink(e.target.value)}
                      placeholder="https://..."
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-12 pr-4 py-3.5 text-gray-900 focus:ring-2 focus:ring-primary-300 focus:border-primary-300 outline-none transition-all placeholder:text-gray-400 font-medium"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Screenshot URL (Optional)</label>
                  <div className="relative shadow-sm rounded-xl">
                    <Compass className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                    <input 
                      type="url"
                      value={screenshotUrl}
                      onChange={e => setScreenshotUrl(e.target.value)}
                      placeholder="https://..."
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-12 pr-4 py-3.5 text-gray-900 focus:ring-2 focus:ring-primary-300 focus:border-primary-300 outline-none transition-all placeholder:text-gray-400 font-medium"
                    />
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-8 mt-8 border-t border-gray-100 flex flex-col-reverse md:flex-row justify-end gap-3 md:gap-4">
                <Link 
                  href="/profile"
                  className="px-6 py-3.5 rounded-xl border border-gray-200 text-gray-700 font-bold hover:bg-gray-50 hover:border-gray-300 transition-all text-center"
                >
                  Cancel
                </Link>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="gradient-bg hover:opacity-90 text-white px-8 py-3.5 rounded-xl font-bold transition-all flex items-center justify-center gap-2 group w-full md:w-auto shadow-md shadow-primary-500/20"
                >
                  {isSubmitting ? (
                    <div className="h-5 w-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      Submit Project
                      <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
