'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Upload, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export default function ProjectUploadPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [imageBase64, setImageBase64] = useState<string | null>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageBase64(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const newProject = {
      id: Date.now().toString(),
      title: formData.get('title'),
      skill: formData.get('skill'),
      description: formData.get('description'),
      link: formData.get('link'),
      image: imageBase64,
      date: new Date().toISOString(),
    };

    // Minimal lightweight localStorage storage
    const existing = JSON.parse(localStorage.getItem('campus_projects') || '[]');
    localStorage.setItem('campus_projects', JSON.stringify([newProject, ...existing]));

    setTimeout(() => {
      router.push('/projects');
    }, 600);
  };

  return (
    <ProtectedRoute>
      <div className="min-h-[80vh] pb-24">
        <Link href="/projects" className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-900 transition-colors mb-8 font-medium">
          <ArrowLeft className="w-4 h-4" />
          Back to Projects
        </Link>

        <div className="max-w-2xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-extrabold text-[#0F172A] mb-2 tracking-tight">Upload Project</h1>
          <p className="text-[#475569] mb-10 font-medium">Add your latest proof-of-work to your portfolio.</p>

          <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-3xl p-8 shadow-sm space-y-6">
            <Input 
              label="Project Title" 
              name="title" 
              placeholder="e.g. E-Commerce Dashboard" 
              required 
            />
            
            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-gray-700 ml-1">Related Skill</label>
              <select 
                name="skill" 
                required
                className="w-full bg-white border border-gray-200 rounded-2xl px-6 py-4 text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 font-medium"
              >
                <option value="">Select a skill...</option>
                <option value="Frontend Development">Frontend Development</option>
                <option value="Backend AI">Backend AI</option>
                <option value="UI/UX Design">UI/UX Design</option>
                <option value="Full Stack Mastery">Full Stack Mastery</option>
              </select>
            </div>

            <Input 
              label="Live Link / GitHub" 
              name="link" 
              type="url"
              placeholder="https://..." 
              required 
            />

            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-gray-700 ml-1">Description</label>
              <textarea
                name="description"
                required
                rows={4}
                className="w-full bg-white border border-gray-200 rounded-2xl px-6 py-4 text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 font-medium resize-none"
                placeholder="Briefly describe what you built..."
              />
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-bold text-gray-700 ml-1">Project Screenshot</label>
              <div className="border-2 border-dashed border-gray-300 rounded-2xl p-8 flex flex-col items-center justify-center text-center hover:bg-gray-50 transition-colors relative overflow-hidden">
                <input 
                  type="file" 
                  accept="image/*" 
                  onChange={handleImageUpload}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" 
                  required={!imageBase64}
                />
                {imageBase64 ? (
                  <div className="absolute inset-0 w-full h-full">
                    <img src={imageBase64} alt="Preview" className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <span className="text-white font-bold bg-black/50 px-4 py-2 rounded-lg">Change Image</span>
                    </div>
                  </div>
                ) : (
                  <>
                    <Upload className="w-8 h-8 text-gray-400 mb-3" />
                    <p className="text-gray-600 font-medium">Click to upload or drag and drop</p>
                    <p className="text-gray-400 text-sm mt-1">PNG, JPG up to 5MB</p>
                  </>
                )}
              </div>
            </div>

            <div className="pt-6 border-t border-gray-100">
              <Button type="submit" size="lg" className="w-full shadow-lg" disabled={isSubmitting}>
                {isSubmitting ? 'Uploading...' : 'Publish Project'}
                {!isSubmitting && <CheckCircle2 className="w-5 h-5 ml-2" />}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </ProtectedRoute>
  );
}
