'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Trophy } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export const Hero = () => {
  return (
    <section 
      className="pt-40 pb-20 lg:pt-48 lg:pb-32 px-6 border-b border-gray-200" 
      style={{ background: 'linear-gradient(135deg, #EEF2FF, #F5F3FF)' }}
    >
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ staggerChildren: 0.15 }}
        className="max-w-5xl mx-auto text-center"
      >
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 shadow-sm text-primary-600 text-sm font-bold tracking-wide mb-8"
        >
          <Trophy className="w-4 h-4" />
          <span>Join the Campus Builder community</span>
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl lg:text-8xl font-black mb-8 text-gray-900 leading-[1.1] tracking-tight"
        >
          Build Real Skills.<br />
          <span className="gradient-text">
            Master Your Future.
          </span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xl md:text-2xl text-gray-500 max-w-3xl mx-auto mb-12 leading-relaxed font-medium"
        >
          A premium, roadmap-driven platform helping ambitious students master high-income skills, build verified proof-of-work, and connect with mentors.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <Link href="/signup">
            <Button size="lg" className="w-full sm:w-auto shadow-xl group">
              Start Learning For Free
              <ArrowRight className="w-6 h-6 ml-3 group-hover:translate-x-2 transition-transform" />
            </Button>
          </Link>
          <Link href="/#skills">
            <Button variant="secondary" size="lg" className="w-full sm:w-auto shadow-sm">
              Explore Skills
            </Button>
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
};
