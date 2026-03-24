'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Plus, ExternalLink, Image as ImageIcon } from 'lucide-react';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { Button } from '@/components/ui/Button';

interface LocalProject {
  id: string;
  title: string;
  skill: string;
  description: string;
  link: string;
  image: string | null;
  date: string;
}

export default function ProjectsPage() {
  const [projects, setProjects] = useState<LocalProject[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Read from localStorage
    const saved = localStorage.getItem('campus_projects');
    if (saved) {
      setProjects(JSON.parse(saved));
    }
    setIsLoading(false);
  }, []);

  return (
    <ProtectedRoute>
      <div className="pb-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h1 className="text-3xl md:text-5xl font-extrabold text-[#0F172A] tracking-tight mb-2">My Projects</h1>
            <p className="text-lg text-[#475569] font-medium">Showcase your verified proof-of-work to mentors.</p>
          </div>
          <Link href="/projects/upload">
            <Button size="md" className="shadow-md flex items-center gap-2">
              <Plus className="w-5 h-5" />
              Upload Project
            </Button>
          </Link>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center h-64">
            <div className="w-10 h-10 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        ) : projects.length === 0 ? (
          <div className="bg-white border border-gray-200 rounded-3xl p-16 text-center shadow-sm flex flex-col items-center">
            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-6">
              <ImageIcon className="w-10 h-10 text-gray-400" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">No projects yet</h2>
            <p className="text-gray-500 mb-8 max-w-md mx-auto">Upload your first project to start building your portfolio and gaining XP.</p>
            <Link href="/projects/upload">
              <Button size="md">
                Upload First Project
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((proj) => (
              <div key={proj.id} className="bg-white border border-gray-200 rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group flex flex-col">
                <div className="aspect-video bg-gray-100 relative overflow-hidden border-b border-gray-100">
                  {proj.image ? (
                    <img src={proj.image} alt={proj.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <ImageIcon className="w-8 h-8 text-gray-300" />
                    </div>
                  )}
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-lg text-xs font-bold text-gray-800 shadow-sm">
                    {proj.skill}
                  </div>
                </div>
                
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-1">{proj.title}</h3>
                  <p className="text-gray-600 text-sm mb-6 line-clamp-2 leading-relaxed flex-1">
                    {proj.description}
                  </p>
                  
                  <a 
                    href={proj.link} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full bg-gray-50 hover:bg-gray-100 text-gray-900 font-bold py-3 rounded-xl transition-colors text-sm border border-gray-200"
                  >
                    View Project
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </ProtectedRoute>
  );
}
