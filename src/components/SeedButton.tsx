'use client';

import { useState } from 'react';
import { seedDatabase } from '@/lib/firebase/seed';

export default function SeedButton() {
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const handleSeed = async () => {
    setLoading(true);
    await seedDatabase();
    setLoading(false);
    setDone(true);
  };

  if (done) return <div className="fixed top-24 right-4 bg-green-500 text-white p-2 rounded z-50">Database Seeded successfully!</div>;

  return (
    <button 
      onClick={handleSeed}
      disabled={loading}
      className="fixed top-24 right-4 bg-red-600 hover:bg-red-500 text-white font-bold py-2 px-4 rounded z-50"
      id="dev-seed-button"
    >
      {loading ? 'Seeding...' : 'DEV: Seed Database'}
    </button>
  );
}
