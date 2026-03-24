'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { signInWithEmail, signInWithGoogle } from '@/lib/firebase/auth';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { LogIn, Layers, CheckCircle2, Star, Send, MapPin, Mail, Phone, Users, Shield, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      router.push('/dashboard');
    }
  }, [user, router]);

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');
    try {
      await signInWithEmail(email, password);
      router.push('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Failed to login. Please check your credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    setError('');
    try {
      await signInWithGoogle();
      router.push('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Failed to login with Google');
    } finally {
      setIsLoading(false);
    }
  };

  if (user) return null;

  return (
    <div className="min-h-screen bg-background text-gray-900 selection:bg-primary-200">
      
      {/* 1. Hero + Login Section */}
      <section className="relative overflow-hidden pt-12 pb-24 lg:pt-24 lg:pb-32 px-6">
        <div className="absolute inset-0 bg-gradient-to-br from-[#EEF2FF] to-[#F5F3FF] -z-10" />
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary-200/40 rounded-full blur-[120px] -z-10 translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary-200/40 rounded-full blur-[100px] -z-10 -translate-x-1/3 translate-y-1/3" />

        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          
          {/* Left: Product Info */}
          <div className="flex-1 text-center lg:text-left z-10">
            <div className="inline-flex items-center gap-3 mb-8 bg-white/60 backdrop-blur-md px-5 py-2.5 rounded-full border border-gray-200 shadow-sm">
              <div className="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center shadow-md">
                <Layers className="w-4 h-4 text-white" />
              </div>
              <span className="font-extrabold text-lg tracking-tight text-gray-900">
                Campus<span className="text-primary-600">Builder</span>
              </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight leading-tight">
              Build Real Skills. <br className="hidden lg:block"/>
              <span className="gradient-text">Not Certificates.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-600 font-medium max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Log in to continue building your verified proof-of-work portfolio, completing roadmaps, and connecting with industry mentors.
            </p>
          </div>

          {/* Right: Login Card */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="w-full max-w-md z-10 shrink-0"
          >
            <div className="glass-card bg-white p-8">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-gray-900">Welcome Back</h2>
                <p className="text-gray-500 text-sm mt-1 font-medium">Please enter your details to sign in.</p>
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl mb-6 text-sm font-medium">
                  {error}
                </div>
              )}

              <form onSubmit={handleEmailLogin} className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5" htmlFor="email">
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-300 focus:border-primary-300 transition-all placeholder:text-gray-400 font-medium"
                    placeholder="student@university.edu"
                  />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1.5">
                    <label className="block text-sm font-semibold text-gray-700" htmlFor="password">
                      Password
                    </label>
                    <a href="#" className="text-xs font-bold text-primary-600 hover:text-primary-700 transition-colors">
                      Forgot password?
                    </a>
                  </div>
                  <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-300 focus:border-primary-300 transition-all placeholder:text-gray-400 font-medium"
                    placeholder="••••••••"
                  />
                </div>

                <div className="flex items-center">
                  <input
                    id="remember-me"
                    type="checkbox"
                    className="h-4 w-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500 bg-gray-50"
                  />
                  <label htmlFor="remember-me" className="ml-2 block text-sm font-medium text-gray-600">
                    Remember me
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="btn-primary w-full flex items-center justify-center gap-2 group !rounded-xl py-3.5 shadow-md shadow-primary-500/20"
                >
                  {isLoading ? (
                    <div className="h-5 w-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      Login securely
                      <LogIn className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>

              <div className="mt-6 flex items-center gap-4">
                <div className="flex-1 border-t border-gray-100" />
                <span className="text-xs text-gray-400 uppercase tracking-widest font-bold">or</span>
                <div className="flex-1 border-t border-gray-100" />
              </div>

              <button
                onClick={handleGoogleLogin}
                disabled={isLoading}
                className="mt-6 w-full bg-white text-gray-700 border border-gray-200 font-bold py-3.5 rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-all flex items-center justify-center gap-3 shadow-sm"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                </svg>
                Continue with Google
              </button>

              <p className="mt-8 text-center text-sm font-medium text-gray-500">
                New here?{' '}
                <Link href="/signup" className="text-primary-600 font-bold hover:text-primary-700 hover:underline transition-colors">
                  Create an account
                </Link>
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Features Section */}
      <section className="py-24 px-6 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">Everything you need to succeed</h2>
            <p className="text-lg text-gray-500 font-medium max-w-2xl mx-auto">
              We provide the structure, you do the work. Skip the tutorial hell and start building projects that matter.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="glass-card p-8 bg-white hover:border-primary-200 transition-colors group">
              <div className="w-14 h-14 bg-primary-50 text-primary-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Layers className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Structured Roadmaps</h3>
              <p className="text-gray-600 font-medium leading-relaxed">
                Follow phase-by-phase learning tracks curated by industry experts, ensuring you learn exactly what companies hire for.
              </p>
            </div>
            
            <div className="glass-card p-8 bg-white hover:border-secondary-200 transition-colors group">
              <div className="w-14 h-14 bg-secondary-50 text-secondary-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Zap className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Proof of Work</h3>
              <p className="text-gray-600 font-medium leading-relaxed">
                Complete assignments by building real projects. Upload screenshots and live links to construct a verifiable portfolio.
              </p>
            </div>

            <div className="glass-card p-8 bg-white hover:border-green-200 transition-colors group">
              <div className="w-14 h-14 bg-green-50 text-green-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Shield className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Mentor Validation</h3>
              <p className="text-gray-600 font-medium leading-relaxed">
                Get your projects reviewed by verified mentors. Earn points, stand out on the leaderboard, and gain credibility.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Subsections (How It Works & Testimonials) */}
      <section className="py-24 px-6 bg-background">
        <div className="max-w-7xl mx-auto">
          
          {/* How It Works */}
          <div className="mb-24">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-extrabold text-gray-900 mb-4 tracking-tight">How It Works</h2>
              <p className="text-gray-500 font-medium">Three simple steps to launch your tech career.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6 relative">
              <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gray-200 -z-10 -translate-y-1/2" />
              
              {[
                { step: "01", title: "Pick a Skill Track", desc: "Select a specialized roadmap tailored to your career goals." },
                { step: "02", title: "Complete Tasks", desc: "Learn by doing. Follow the curriculum and build micro-projects." },
                { step: "03", title: "Submit Portfolio", desc: "Upload your final proof-of-work for mentor review and points." }
              ].map((item, idx) => (
                <div key={idx} className="bg-white border border-gray-200 rounded-3xl p-8 relative shadow-sm text-center">
                  <div className="w-12 h-12 bg-gray-900 text-white font-black rounded-full flex items-center justify-center mx-auto mb-6 shadow-md border-4 border-white">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 font-medium text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Why People Love Us */}
          <div className="glass-card bg-gray-50 border-gray-200 p-10 lg:p-16 text-center">
            <h2 className="text-3xl font-extrabold text-gray-900 mb-10 tracking-tight">Why Students Love Us</h2>
            <div className="grid md:grid-cols-2 gap-8 text-left max-w-4xl mx-auto">
              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <div className="flex text-yellow-500 mb-3">
                  <Star className="w-5 h-5 fill-current"/><Star className="w-5 h-5 fill-current"/><Star className="w-5 h-5 fill-current"/><Star className="w-5 h-5 fill-current"/><Star className="w-5 h-5 fill-current"/>
                </div>
                <p className="text-gray-700 font-medium mb-4 italic">"I spent months watching tutorials but had nothing to show for it. CampusBuilder gave me the structured roadmap I needed to actually finish projects."</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center text-primary-700 font-bold">AJ</div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm">Alex Johnson</h4>
                    <p className="text-xs text-gray-500 font-medium">Frontend Developer</p>
                  </div>
                </div>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <div className="flex text-yellow-500 mb-3">
                  <Star className="w-5 h-5 fill-current"/><Star className="w-5 h-5 fill-current"/><Star className="w-5 h-5 fill-current"/><Star className="w-5 h-5 fill-current"/><Star className="w-5 h-5 fill-current"/>
                </div>
                <p className="text-gray-700 font-medium mb-4 italic">"Having my projects reviewed by actual mentors gave me the confidence to start applying for jobs. The leaderboard also kept me incredibly motivated!"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-secondary-100 rounded-full flex items-center justify-center text-secondary-700 font-bold">SM</div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm">Sarah Mitchell</h4>
                    <p className="text-xs text-gray-500 font-medium">UI/UX Designer</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 4. Contact Section */}
      <section className="py-24 px-6 bg-white border-y border-gray-100">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16">
          <div className="flex-1">
            <h2 className="text-3xl font-extrabold text-gray-900 mb-4 tracking-tight">Get in Touch</h2>
            <p className="text-gray-500 font-medium mb-10 max-w-md">
              Have questions about our roadmaps or want to become a mentor? Send us a message and we'll get back to you shortly.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gray-50 border border-gray-100 rounded-xl flex items-center justify-center text-gray-600 shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Email Us</h4>
                  <p className="text-gray-600 font-medium mt-1">support@campusbuilder.app</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gray-50 border border-gray-100 rounded-xl flex items-center justify-center text-gray-600 shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Location</h4>
                  <p className="text-gray-600 font-medium mt-1">Bangalore, India</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="flex-1">
            <div className="glass-card p-8 bg-white">
              <form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">First Name</label>
                    <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-300 font-medium placeholder:text-gray-400" placeholder="John" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">Last Name</label>
                    <input type="text" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-300 font-medium placeholder:text-gray-400" placeholder="Doe" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email Address</label>
                  <input type="email" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-300 font-medium placeholder:text-gray-400" placeholder="john@example.com" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Message</label>
                  <textarea rows={4} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-300 font-medium placeholder:text-gray-400 resize-none" placeholder="How can we help you?"></textarea>
                </div>
                <button type="button" className="btn-primary w-full py-3.5 flex items-center justify-center gap-2 mt-2">
                  Send Message
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Team Section */}
      <section className="py-24 px-6 bg-background">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-16">
            <h2 className="text-3xl font-extrabold text-gray-900 mb-4 tracking-tight">Meet Our Team</h2>
            <p className="text-gray-500 font-medium max-w-2xl mx-auto">
              We are a group of passionate educators and developers dedicated to bridging the gap between academic learning and industry demands.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { name: "Rahul S.", role: "Founder & CEO", init: "RS" },
              { name: "Priya M.", role: "Head of Content", init: "PM" },
              { name: "David K.", role: "Lead Engineer", init: "DK" },
              { name: "Anita V.", role: "Community Manager", init: "AV" }
            ].map((member, idx) => (
              <div key={idx} className="flex flex-col items-center group">
                <div className="w-32 h-32 rounded-full border-4 border-white shadow-xl bg-gradient-to-br from-primary-100 to-secondary-100 flex items-center justify-center mb-5 group-hover:-translate-y-2 transition-transform duration-300">
                  <span className="text-3xl font-extrabold text-white mix-blend-difference">{member.init}</span>
                </div>
                <h4 className="text-lg font-bold text-gray-900">{member.name}</h4>
                <p className="text-primary-600 font-bold text-sm mt-1">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
