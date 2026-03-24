'use client';

import Link from 'next/link';
import { ArrowRight, Trophy, Map, Star, PlayCircle } from 'lucide-react';
import { motion, Variants } from 'framer-motion';

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

import { Hero } from '@/components/home/Hero';
import { Button } from '@/components/ui/Button';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background overflow-hidden selection:bg-primary-200">
      
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-white border-b border-gray-200 h-20 flex items-center justify-between shadow-sm">
        <div className="max-w-7xl mx-auto px-6 w-full flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center shadow-md">
              <Map className="w-5 h-5 text-white" />
            </div>
            <span className="font-extrabold text-2xl tracking-tight text-gray-900">Campus Builder</span>
          </Link>
          <div className="flex items-center gap-6">
            <Link href="/login" className="text-gray-600 hover:text-gray-900 transition-colors font-bold text-sm">
              Log in
            </Link>
            <Link href="/signup">
              <Button size="sm" className="shadow-md">
                Start Building
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      <div className="relative z-10">
        {/* Separated Hero Section */}
        <Hero />

        {/* Features / How It Works */}
        <section className="py-32 relative bg-background">
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-20"
            >
              <h2 className="text-4xl md:text-6xl font-black text-gray-900 mb-6">Designed for Growth</h2>
              <p className="text-gray-500 text-xl font-medium">Your engineered journey from beginner to hired professional.</p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: <Map className="w-8 h-8 text-primary-600" />,
                  title: "1. Choose a Skill",
                  desc: "Select a highly curated, tracked skill roadmap created directly by industry experts and mentors."
                },
                {
                  icon: <PlayCircle className="w-8 h-8 text-secondary-600" />,
                  title: "2. Follow Roadmap",
                  desc: "Complete structured, bite-sized tasks, watch tutorials, and build your foundation step by step."
                },
                {
                  icon: <Trophy className="w-8 h-8 text-yellow-500" />,
                  title: "3. Build Projects",
                  desc: "Submit real-world projects to validate your skills, climb the global leaderboard, and forge a portfolio."
                }
              ].map((step, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className="glass-card p-10 group"
                >
                  <div className="w-16 h-16 rounded-2xl bg-primary-50 border border-primary-100 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:-rotate-3 transition-all duration-300 shadow-sm">
                    {step.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{step.title}</h3>
                  <p className="text-gray-500 leading-relaxed text-lg">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Skills Preview */}
        <section id="skills" className="py-32 px-6 relative bg-white border-y border-gray-200 shadow-sm">
          <div className="max-w-7xl mx-auto">
            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6"
            >
              <div>
                <h2 className="text-4xl md:text-6xl font-black text-gray-900 mb-4">High-Income Skills</h2>
                <p className="text-gray-500 text-xl font-medium">Stop guessing. Follow paths guided by pros.</p>
              </div>
              <Link 
                href="/signup" 
                className="btn-secondary"
              >
                View all roadmaps
              </Link>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {['Video Editing', 'Graphic Designing', 'Full Stack Dev', 'Soft Skills'].map((skill, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  whileHover={{ y: -5 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass-card p-8 group cursor-pointer"
                >
                  <div className="w-14 h-14 rounded-2xl bg-gray-50 border border-gray-200 flex items-center justify-center mb-6 group-hover:bg-primary-50 group-hover:border-primary-200 transition-colors">
                    <Star className="w-7 h-7 text-primary-500 group-hover:text-primary-600 transition-colors" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{skill}</h3>
                  <p className="text-gray-500 text-sm mb-8 leading-relaxed font-medium">Detailed staged roadmap featuring comprehensive tasks and capstone projects.</p>
                  <div className="flex items-center gap-2 text-sm font-bold text-primary-600 uppercase tracking-widest">
                    <span>View Details</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-40 px-6 relative overflow-hidden bg-background">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-5xl mx-auto text-center"
          >
            <h2 className="text-5xl lg:text-7xl font-black text-gray-900 mb-8 leading-[1.1]">Ready to build your <br/><span className="gradient-text">proof of work?</span></h2>
            <Link 
              href="/signup" 
              className="inline-flex btn-primary px-12 py-6 text-2xl shadow-xl"
            >
              Create Free Account
            </Link>
          </motion.div>
        </section>
      </div>
    </div>
  );
}
