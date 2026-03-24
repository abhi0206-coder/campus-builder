'use client';

import ProtectedRoute from '@/components/auth/ProtectedRoute';
import { Layers } from 'lucide-react';
import Link from 'next/link';

/**
 * Campus page — placeholder for the CampusScene 3D/interactive experience.
 * The CampusScene component files exist in src/components/campus/ and can be
 * wired in here once the scene is ready.
 */
export default function CampusPage() {
  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6 py-20">
        <div className="text-center max-w-xl">
          <div className="w-20 h-20 gradient-bg rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-xl">
            <Layers className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">
            Campus Builder
          </h1>
          <p className="text-lg text-gray-500 font-medium mb-10 leading-relaxed">
            Your interactive campus experience is being built. Come back soon to explore the
            full 3D campus map, collaboration spaces, and more.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/dashboard" className="btn-primary px-8 py-3 rounded-xl">
              Back to Dashboard
            </Link>
            <Link href="/skills" className="btn-secondary px-8 py-3 rounded-xl">
              Explore Skills
            </Link>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
